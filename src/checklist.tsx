
import { useEffect, useState, type FormEvent } from "react";

type ItemInspecao = {
  id: number;
  descricao: string;
  concluido: boolean;
  observacao: string;
};

type ProgressoInspecao = {
  concluidos: number;
  total: number;
  percentual: number;
};

type Props = {
  onProgressChange?: (progresso: ProgressoInspecao) => void;
};

const itensIniciais: ItemInspecao[] = [
  { id: 1, descricao: "Verificar estrutura de fixação", concluido: false, observacao: "" },
  { id: 2, descricao: "Conferir instalação dos painéis", concluido: false, observacao: "" },
  { id: 3, descricao: "Inspecionar cabos e conexões", concluido: false, observacao: "" },
  { id: 4, descricao: "Verificar inversor solar", concluido: false, observacao: "" },
  { id: 5, descricao: "Conferir sistema de proteção elétrica", concluido: false, observacao: "" },
  { id: 6, descricao: "Realizar testes finais", concluido: false, observacao: "" },
];

export default function ChecklistQualidade({
  onProgressChange,
}: Props) {
  const [itens, setItens] = useState<ItemInspecao[]>(itensIniciais);
  const [novoItem, setNovoItem] = useState("");

  const concluidos = itens.filter((item) => item.concluido).length;
  const percentual =
    itens.length === 0 ? 0 : Math.round((concluidos / itens.length) * 100);

  useEffect(() => {
    onProgressChange?.({
      concluidos,
      total: itens.length,
      percentual,
    });
  }, [concluidos, itens.length, percentual, onProgressChange]);

  function adicionarItem(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!novoItem.trim()) return;

    setItens((anteriores) => [
      ...anteriores,
      {
        id: Date.now(),
        descricao: novoItem.trim(),
        concluido: false,
        observacao: "",
      },
    ]);

    setNovoItem("");
  }

  function alternarItem(id: number) {
    setItens((anteriores) =>
      anteriores.map((item) =>
        item.id === id ? { ...item, concluido: !item.concluido } : item
      )
    );
  }

  function atualizarObservacao(id: number, observacao: string) {
    setItens((anteriores) =>
      anteriores.map((item) =>
        item.id === id ? { ...item, observacao } : item
      )
    );
  }

  function removerItem(id: number) {
    setItens((anteriores) =>
      anteriores.filter((item) => item.id !== id)
    );
  }

  return (
    <main className="solar-module">
      <header className="module-header">
        <div>
          <span className="module-eyebrow">CONTROLE DE QUALIDADE</span>
          <h1>Checklist de Inspeção</h1>
          <p>Acompanhe as verificações técnicas da instalação fotovoltaica.</p>
        </div>
      </header>

      <section className="solar-card">
        <div className="checklist-progress-header">
          <div>
            <span>Progresso da inspeção</span>
            <h2>{percentual}% concluído</h2>
            <p>{concluidos} de {itens.length} itens finalizados</p>
          </div>
        </div>

        <div
          className="progress-track"
          role="progressbar"
          aria-label="Progresso da inspeção"
          aria-valuenow={percentual}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="progress-fill"
            style={{ width: `${percentual}%` }}
          />
        </div>
      </section>

      <section className="solar-card">
        <h2>Itens de verificação</h2>

        {itens.length === 0 ? (
          <p>Nenhum item cadastrado. Adicione uma verificação abaixo.</p>
        ) : (
          <div className="module-list">
            {itens.map((item) => (
              <article className="inspection-item" key={item.id}>
                <label className="inspection-check">
                  <input
                    type="checkbox"
                    checked={item.concluido}
                    onChange={() => alternarItem(item.id)}
                  />
                  <span className={item.concluido ? "completed-text" : ""}>
                    {item.descricao}
                  </span>
                </label>

                <label>
                  Observações técnicas
                  <textarea
                    value={item.observacao}
                    onChange={(event) =>
                      atualizarObservacao(item.id, event.target.value)
                    }
                    placeholder="Registre problemas ou detalhes encontrados..."
                    rows={2}
                  />
                </label>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => removerItem(item.id)}
                >
                  Remover item
                </button>
              </article>
            ))}
          </div>
        )}

        <form className="module-form add-item-form" onSubmit={adicionarItem}>
          <label>
            Novo item de inspeção
            <input
              value={novoItem}
              onChange={(event) => setNovoItem(event.target.value)}
              placeholder="Ex.: Conferir aterramento"
              required
            />
          </label>

          <button type="submit">Adicionar item</button>
        </form>
      </section>
    </main>
  );
}
