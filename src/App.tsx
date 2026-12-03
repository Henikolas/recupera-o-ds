import React, { useEffect, useState } from 'react';
import './App.css';

interface Excursao {
  id: number;
  destino: string;
  data_viagem: string;
  valor_passagem: number;
  vagas_livres: number;
}

interface Reserva {
  id: number;
  excursao_id: number;
  nome_passageiro: string;
  telefone: string;
  pago: number;
  destino?: string;
  valor_passagem?: number;
}

export default function App() {
  const [excursoes, setExcursoes] = useState<Excursao[]>([]);
  const [reservas, setReservas] = useState<Reserva[]>([]);
  
  // Estados do formulário de Excursão
  const [destino, setDestino] = useState('');
  const [dataViagem, setDataViagem] = useState('');
  const [valorPassagem, setValorPassagem] = useState('');
  const [vagasLivres, setVagasLivres] = useState('');

  // Estados do formulário de Reserva
  const [excursaoId, setExcursaoId] = useState('');
  const [nomePassageiro, setNomePassageiro] = useState('');
  const [telefone, setTelefone] = useState('');
  const [pago, setPago] = useState(false);

  const [mensagemSucesso, setMensagemSucesso] = useState('');
  const [mensagemErro, setMensagemErro] = useState('');

  const carregarDados = async () => {
    try {
      const resEx = await fetch('http://localhost:3000/excursoes');
      setExcursoes(await resEx.json());

      const resRes = await fetch('http://localhost:3000/reservas');
      setReservas(await resRes.json());
    } catch (e) {
      setMensagemErro('Erro ao comunicar com o servidor.');
    }
  };

  useEffect(() => {
    carregarDados();
  }, []);

  const handleCadastrarExcursao = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!destino || !dataViagem || !valorPassagem || !vagasLivres) {
      setMensagemErro('Preencha todos os campos obrigatórios da excursão.');
      return;
    }
    
    const response = await fetch('http://localhost:3000/excursoes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        destino,
        data_viagem: dataViagem,
        valor_passagem: Number(valorPassagem),
        vagas_livres: Number(vagasLivres)
      })
    });

    if (response.ok) {
      setMensagemSucesso('Excursão cadastrada com sucesso!');
      setMensagemErro('');
      setDestino(''); setDataViagem(''); setValorPassagem(''); setVagasLivres('');
      carregarDados();
    } else {
      setMensagemErro('Erro ao salvar excursão.');
    }
  };

  const handleCadastrarReserva = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!excursaoId || !nomePassageiro || !telefone) {
      setMensagemErro('Preencha todos os campos da reserva.');
      return;
    }

    const response = await fetch('http://localhost:3000/reservas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        excursao_id: Number(excursaoId),
        nome_passageiro: nomePassageiro,
        telefone,
        pago
      })
    });

    const data = await response.json();
    if (response.ok) {
      setMensagemSucesso(data.message || 'Reserva efetuada com sucesso!');
      setMensagemErro('');
      setNomePassageiro(''); setTelefone(''); setPago(false);
      carregarDados();
    } else {
      setMensagemErro(data.error || 'Erro ao efetuar reserva.');
    }
  };

  const excluirReserva = async (id: number) => {
    const response = await fetch(`http://localhost:3000/reservas/${id}`, { method: 'DELETE' });
    if (response.ok) {
      setMensagemSucesso('Reserva cancelada e vaga devolvida com sucesso!');
      carregarDados();
    }
  };

  // Cálculo do total arrecadado com passagens pagas
  const totalPagoGeral = reservas
    .filter(r => r.pago === 1)
    .reduce((acc, curr) => acc + (curr.valor_passagem || 0), 0);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', background: '#f4f7f6', minHeight: '100vh', color: '#333' }}>
      {/* Cabeçalho Verde Profundo - Alto Contraste */}
      <header style={{ background: '#1b4332', color: '#fff', padding: '20px', textAlign: 'center' }}>
        <h1>Sistema de Gestão de Excursões Rodoviárias</h1>
        <p>Painel de Controlo Administrativo</p>
      </header>

      <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        {mensagemSucesso && <div style={{ background: '#d8f3dc', color: '#081c15', padding: '10px', marginBottom: '15px', borderLeft: '5px solid #2d6a4f' }}>{mensagemSucesso}</div>}
        {mensagemErro && <div style={{ background: '#ffccd5', color: '#780000', padding: '10px', marginBottom: '15px', borderLeft: '5px solid #d90429' }}>{mensagemErro}</div>}

        {/* Secção de Cadastros */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
          
          {/* Formulário Excursões */}
          <section style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#1b4332', borderBottom: '2px solid #52b788', paddingBottom: '8px' }}>Registar Excursão</h2>
            <form onSubmit={handleCadastrarExcursao}>
              <div style={{ marginBottom: '10px' }}>
                <label>Destino:</label><br />
                <input type="text" value={destino} onChange={e => setDestino(e.target.value)} style={{ width: '100%', padding: '8px' }} />
              </div>
              <div style={{ marginBottom: '10px' }}>
                <label>Data da Viagem:</label><br />
                <input type="date" value={dataViagem} onChange={e => setDataViagem(e.target.value)} style={{ width: '100%', padding: '8px' }} />
              </div>
              <div style={{ marginBottom: '10px' }}>
                <label>Valor da Passagem (R$):</label><br />
                <input type="number" step="0.01" value={valorPassagem} onChange={e => setValorPassagem(e.target.value)} style={{ width: '100%', padding: '8px' }} />
              </div>
              <div style={{ marginBottom: '10px' }}>
                <label>Vagas Livres:</label><br />
                <input type="number" value={vagasLivres} onChange={e => setVagasLivres(e.target.value)} style={{ width: '100%', padding: '8px' }} />
              </div>
              <button type="submit" style={{ background: '#2d6a4f', color: '#fff', padding: '10px 15px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>Guardar Excursão</button>
            </form>
          </section>

          {/* Formulário Reservas */}
          <section style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#1b4332', borderBottom: '2px solid #52b788', paddingBottom: '8px' }}>Efetuar Reserva (Regra de Vagas)</h2>
            <form onSubmit={handleCadastrarReserva}>
              <div style={{ marginBottom: '10px' }}>
                <label>Selecionar Excursão / Destino:</label><br />
                <select value={excursaoId} onChange={e => setExcursaoId(e.target.value)} style={{ width: '100%', padding: '8px' }}>
                  <option value="">-- Escolha uma Excursão --</option>
                  {excursoes.map(ex => (
                    <option key={ex.id} value={ex.id}>
                      {ex.destino} ({ex.vagas_livres} vagas livres)
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ marginBottom: '10px' }}>
                <label>Nome do Passageiro:</label><br />
                <input type="text" value={nomePassageiro} onChange={e => setNomePassageiro(e.target.value)} style={{ width: '100%', padding: '8px' }} />
              </div>
              <div style={{ marginBottom: '10px' }}>
                <label>Telefone:</label><br />
                <input type="text" value={telefone} onChange={e => setTelefone(e.target.value)} style={{ width: '100%', padding: '8px' }} />
              </div>
              <div style={{ marginBottom: '10px' }}>
                <label>
                  <input type="checkbox" checked={pago} onChange={e => setPago(e.target.checked)} /> Passagem Paga
                </label>
              </div>
              <button type="submit" style={{ background: '#2d6a4f', color: '#fff', padding: '10px 15px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>Confirmar Reserva</button>
            </form>
          </section>

        </div>

        {/* Resumo e Indicadores Financeiros */}
        <section style={{ background: '#d8f3dc', padding: '15px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #52b788' }}>
          <h3 style={{ color: '#081c15', margin: '0 0 10px 0' }}>Indicadores e Resumo Financeiro</h3>
          <p style={{ fontSize: '18px', margin: 0 }}><strong>Total Arrecadado (Passagens Pagas):</strong> R$ {totalPagoGeral.toFixed(2)}</p>
        </section>

        {/* Listagens */}
        <section style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h2 style={{ color: '#1b4332', borderBottom: '2px solid #52b788', paddingBottom: '8px' }}>Passageiros por Destino</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ background: '#1b4332', color: '#fff', textAlign: 'left' }}>
                <th style={{ padding: '10px' }}>Destino</th>
                <th style={{ padding: '10px' }}>Passageiro</th>
                <th style={{ padding: '10px' }}>Telefone</th>
                <th style={{ padding: '10px' }}>Estado Pagamento</th>
                <th style={{ padding: '10px' }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {reservas.map(res => (
                <tr key={res.id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '10px' }}>{res.destino}</td>
                  <td style={{ padding: '10px' }}>{res.nome_passageiro}</td>
                  <td style={{ padding: '10px' }}>{res.telefone}</td>
                  <td style={{ padding: '10px' }}>{res.pago === 1 ? 'Pago 🟢' : 'Pendente 🔴'}</td>
                  <td style={{ padding: '10px' }}>
                    <button onClick={() => excluirReserva(res.id)} style={{ background: '#d90429', color: '#fff', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>Excluir / Devolver Vaga</button>
                  </td>
                </tr>
              ))}
              {reservas.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: '15px' }}>Nenhuma reserva registada.</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>

      </main>
    </div>
  );
}