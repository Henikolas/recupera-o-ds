
import { useEffect, useState, type FormEvent } from "react";

type Lancamento = {
  id: number;
  descricao: string;
  tipo: "Receita" | "Despesa";
  categoria: string;
  valor: number;
};

type TotaisFinanceiros = {
  receitas: number;
  despesas: number;
  saldo: number;
};

type Props = {
  onTotalsChange?: (totais: TotaisFinanceiros) => void;
};

const moeda = (valor: number) =>
  valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

export default function ControleFinanceiro({
  onTotalsChange,
}: Props) {
  const [lancamentos, setLancamentos] = useState<Lancamento[]>([]);
  const [descricao, setDescricao] = useState("");
  const [tipo, setTipo] = useState<"Receita" | "Despesa">("Receita");
  const [categoria, setCategoria] = useState("Instalação");
  const [valor, setValor] = useState("");

  const receitas = lancamentos
    .filter((item) => item.tipo === "Receita")
    .reduce((total, item) => total + item.valor, 0);

  const despesas = lancamentos
    .filter((item) => item.tipo === "Despesa")
    .reduce((total, item) => total + item.valor, 0);

  const saldo = receitas - despesas;

  useEffect(() => {
    onTotalsChange?.({ receitas, despesas, saldo });
  }, [receitas, despesas, saldo, onTotalsChange]);

  function adicionarLancamento(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const valorNumerico = Number(valor.replace(",", "."));

    if (!descricao.trim() || !Number.isFinite(valorNumerico) || valorNumerico <= 0) {
      return;
    }

    setLancamentos((anteriores) => [
      ...anteriores,
      {
        id: Date.now(),
        descricao: descricao.trim(),
        tipo,
        categoria,
        valor: valorNumerico,
      },
    ]);

    setDescricao("");
    setValor("");
  }

  function excluirLancamento(id: number) {
    setLancamentos((anteriores) =>
      anteriores.filter((item) => item.id !== id)
    );
  }

  return (
    <main className="solar-module">
      <header className="module-header">
        <div>
          <span className="module-eyebrow">GESTÃO FINANCEIRA</span>
          <h1>Controle Financeiro</h1>
          <p>Receitas, despesas e fluxo de caixa da operação solar.</p>
        </div>
      </header>

      <section className="finance-summary">
        <article className="solar-card">
          <span>Total de receitas</span>
          <h2>{moeda(receitas)}</h2>
        </article>

        <article className="solar-card">
          <span>Total de despesas</span>
          <h2>{moeda(despesas)}</h2>
        </article>

        <article className="solar-card">
          <span>Saldo líquido</span>
          <h2>{moeda(saldo)}</h2>
        </article>
      </section>

      <section className="solar-card">
        <h2>Novo lançamento</h2>

        <form className="module-form" onSubmit={adicionarLancamento}>
          <label>
            Descrição
            <input
              value={descricao}
              onChange={(event) => setDescricao(event.target.value)}
              placeholder="Ex.: Venda de kit fotovoltaico"
              required
            />
          </label>

          <label>
            Tipo
            <select
              value={tipo}
              onChange={(event) =>
                setTipo(event.target.value as "Receita" | "Despesa")
              }
            >
              <option value="Receita">Receita</option>
              <option value="Despesa">Despesa</option>
            </select>
          </label>

          <label>
            Categoria
            <select
              value={categoria}
              onChange={(event) => setCategoria(event.target.value)}
            >
              <option>Instalação</option>
              <option>Equipamentos</option>
              <option>Manutenção</option>
              <option>Transporte</option>
              <option>Outros</option>
            </select>
          </label>

          <label>
            Valor (R$)
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={valor}
              onChange={(event) => setValor(event.target.value)}
              placeholder="0,00"
              required
            />
          </label>

          <button type="submit">Adicionar lançamento</button>
        </form>
      </section>

      <section className="solar-card">
        <h2>Últimos lançamentos</h2>

        {lancamentos.length === 0 ? (
          <p>Nenhum lançamento cadastrado. Adicione sua primeira receita ou despesa.</p>
        ) : (
          <div className="module-list">
            {lancamentos.map((item) => (
              <article className="module-list-item" key={item.id}>
                <div>
                  <strong>{item.descricao}</strong>
                  <p>{item.categoria} · {item.tipo}</p>
                </div>

                <strong>
                  {item.tipo === "Despesa" ? "−" : "+"}
                  {moeda(item.valor)}
                </strong>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => excluirLancamento(item.id)}
                  aria-label={`Excluir ${item.descricao}`}
                >
                  Excluir
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
