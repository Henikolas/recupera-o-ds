
import { useState } from "react";

type PainelKPIsProps = {
  receitas?: number;
  despesas?: number;
  saldo?: number;
  inspecoesConcluidas?: number;
  totalInspecoes?: number;
  instalacoesConcluidas?: number;
};

function moeda(valor: number): string {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function calcularPercentual(valor: number, meta: number): number {
  if (meta <= 0) return 0;
  return Math.min(100, Math.round((valor / meta) * 100));
}

export default function PainelKPIs({
  receitas = 0,
  despesas = 0,
  saldo = receitas - despesas,
  inspecoesConcluidas = 0,
  totalInspecoes = 0,
  instalacoesConcluidas = 0,
}: PainelKPIsProps) {
  const [metaInstalacoes, setMetaInstalacoes] = useState(10);
  const [metaReceitas, setMetaReceitas] = useState(10000);

  const progressoInstalacoes = calcularPercentual(
    instalacoesConcluidas,
    metaInstalacoes
  );

  const progressoInspecoes = calcularPercentual(
    inspecoesConcluidas,
    totalInspecoes
  );

  const progressoReceitas = calcularPercentual(receitas, metaReceitas);

  return (
    <main className="solar-module">
      <header className="module-header">
        <div>
          <span className="module-eyebrow">VISÃO GERAL DA OPERAÇÃO</span>
          <h1>Painel de Indicadores</h1>
          <p>Acompanhe o desempenho financeiro e as metas da integradora solar.</p>
        </div>
      </header>

      <section className="kpi-grid">
        <article className="solar-card kpi-card">
          <span>Receitas</span>
          <h2>{moeda(receitas)}</h2>
          <p>Valores cadastrados no financeiro</p>
        </article>

        <article className="solar-card kpi-card">
          <span>Despesas</span>
          <h2>{moeda(despesas)}</h2>
          <p>Custos e despesas registrados</p>
        </article>

        <article className="solar-card kpi-card">
          <span>Saldo líquido</span>
          <h2>{moeda(saldo)}</h2>
          <p>Receitas menos despesas</p>
        </article>

        <article className="solar-card kpi-card">
          <span>Inspeções concluídas</span>
          <h2>{inspecoesConcluidas}/{totalInspecoes}</h2>
          <p>Itens de verificação finalizados</p>
        </article>
      </section>

      <section className="solar-card">
        <h2>Metas da operação</h2>

        <div className="module-form">
          <label>
            Meta de instalações
            <input
              type="number"
              min="1"
              value={metaInstalacoes}
              onChange={(event) =>
                setMetaInstalacoes(Math.max(1, Number(event.target.value) || 1))
              }
            />
          </label>

          <label>
            Meta de receitas (R$)
            <input
              type="number"
              min="1"
              step="100"
              value={metaReceitas}
              onChange={(event) =>
                setMetaReceitas(Math.max(1, Number(event.target.value) || 1))
              }
            />
          </label>
        </div>

        <div className="kpi-goal">
          <div className="goal-heading">
            <span>Instalações realizadas</span>
            <strong>{progressoInstalacoes}%</strong>
          </div>

          <div
            className="progress-track"
            role="progressbar"
            aria-label="Meta de instalações"
            aria-valuenow={progressoInstalacoes}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="progress-fill"
              style={{ width: `${progressoInstalacoes}%` }}
            />
          </div>

          <p>
            {instalacoesConcluidas} de {metaInstalacoes} instalações
          </p>
        </div>

        <div className="kpi-goal">
          <div className="goal-heading">
            <span>Meta de receitas</span>
            <strong>{progressoReceitas}%</strong>
          </div>

          <div
            className="progress-track"
            role="progressbar"
            aria-label="Meta de receitas"
            aria-valuenow={progressoReceitas}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="progress-fill"
              style={{ width: `${progressoReceitas}%` }}
            />
          </div>

          <p>
            {moeda(receitas)} de {moeda(metaReceitas)}
          </p>
        </div>

        <div className="kpi-goal">
          <div className="goal-heading">
            <span>Checklist de qualidade</span>
            <strong>{progressoInspecoes}%</strong>
          </div>

          <div
            className="progress-track"
            role="progressbar"
            aria-label="Progresso do checklist"
            aria-valuenow={progressoInspecoes}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="progress-fill"
              style={{ width: `${progressoInspecoes}%` }}
            />
          </div>

          <p>
            {inspecoesConcluidas} de {totalInspecoes} itens concluídos
          </p>
        </div>
      </section>
    </main>
  );
}
