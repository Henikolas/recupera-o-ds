// @ts-ignore -- package declarations are not available in the current editor workspace.
import express, { Request, Response } from 'express';
// @ts-ignore -- package declarations are not available in the current editor workspace.
import * as sqlite3 from 'sqlite3';
// @ts-ignore -- package declarations are not available in the current editor workspace.
import cors from 'cors';

const sqlite = sqlite3.verbose();

const app = express();
app.use(express.json());
app.use(cors());

const db = new sqlite.Database('./banco_dados/turismo.sqlite', (err: Error | null) => {
    if (err) console.error('Erro ao abrir o canal com a base de dados', err.message);
    else console.log('Ligado à base de dados SQLite com sucesso.');
});

// Criar tabelas automaticamente se não existirem
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS excursoes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        destino TEXT NOT NULL,
        data_viagem TEXT NOT NULL,
        valor_passagem REAL NOT NULL,
        vagas_livres INTEGER NOT NULL
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS reservas_viagem (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        excursao_id INTEGER NOT NULL,
        nome_passageiro TEXT NOT NULL,
        telefone TEXT NOT NULL,
        pago BOOLEAN NOT NULL DEFAULT 0,
        FOREIGN KEY (excursao_id) REFERENCES excursoes(id) ON DELETE CASCADE
    )`);
});

// --- ROTAS DE EXCURSÕES ---
app.get('/excursoes', (_req: Request, res: Response) => {
    db.all("SELECT * FROM excursoes", [], (err: Error | null, rows: any[]) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.post('/excursoes', (req: Request, res: Response) => {
    const { destino, data_viagem, valor_passagem, vagas_livres } = req.body;
    const query = `INSERT INTO excursoes (destino, data_viagem, valor_passagem, vagas_livres) VALUES (?, ?, ?, ?)`;
    db.run(query, [destino, data_viagem, valor_passagem, vagas_livres], function(this: sqlite3.RunResult, err: Error | null) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID, destino, data_viagem, valor_passagem, vagas_livres });
    });
});

app.delete('/excursoes/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    db.run(`DELETE FROM excursoes WHERE id = ?`, id, function(err: Error | null) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ deletedID: id });
    });
});

// --- ROTAS DE RESERVAS (Com Regras de Negócio) ---
app.get('/reservas', (_req: Request, res: Response) => {
    const query = `
        SELECT r.*, e.destino, e.valor_passagem 
        FROM reservas_viagem r 
        JOIN excursoes e ON r.excursao_id = e.id
    `;
    db.all(query, [], (err: Error | null, rows: any[]) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.post('/reservas', (req: Request, res: Response) => {
    const { excursao_id, nome_passageiro, telefone, pago } = req.body;

    // Regra de Negócio 1: Verificar se há vagas livres
    db.get(`SELECT vagas_livres FROM excursoes WHERE id = ?`, [excursao_id], (err: Error | null, row: { vagas_livres: number } | undefined) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row || row.vagas_livres <= 0) {
            return res.status(400).json({ error: 'Impossível realizar reserva: Excursão esgotada (vagas livres igual a zero).' });
        }

        // Inserir reserva e diminuir 1 vaga (Regra de Negócio 2)
        db.serialize(() => {
            db.run(`INSERT INTO reservas_viagem (excursao_id, nome_passageiro, telefone, pago) VALUES (?, ?, ?, ?)`,
                [excursao_id, nome_passageiro, telefone, pago ? 1 : 0], function(this: sqlite3.RunResult, err: Error | null) {
                    if (err) return res.status(500).json({ error: err.message });
                    
                    db.run(`UPDATE excursoes SET vagas_livres = vagas_livres - 1 WHERE id = ?`, [excursao_id], (updateErr: Error | null) => {
                        if (updateErr) return res.status(500).json({ error: updateErr.message });
                        res.json({ id: this.lastID, message: 'Reserva efetuada com sucesso!' });
                    });
                });
        });
    });
});

app.delete('/reservas/:id', (req: Request, res: Response) => {
    const { id } = req.params;

    // Buscar excursao_id antes de apagar para devolver a vaga
    db.get(`SELECT excursao_id FROM reservas_viagem WHERE id = ?`, [id], (err: Error | null, reserva: { excursao_id: number } | undefined) => {
        if (err || !reserva) return res.status(404).json({ error: 'Reserva não encontrada.' });

        const excursao_id = reserva.excursao_id;

        db.serialize(() => {
            db.run(`DELETE FROM reservas_viagem WHERE id = ?`, [id], (delErr: Error | null) => {
                if (delErr) return res.status(500).json({ error: delErr.message });

                // Devolver 1 vaga livre (Regra de Negócio 2)
                db.run(`UPDATE excursoes SET vagas_livres = vagas_livres + 1 WHERE id = ?`, [excursao_id], (upErr: Error | null) => {
                    if (upErr) return res.status(500).json({ error: upErr.message });
                    res.json({ message: 'Reserva excluída e vaga devolvida com sucesso!' });
                });
            });
        });
    });
});

app.listen(3000, () => {
    console.log('Servidor a correr na porta 3000');
});