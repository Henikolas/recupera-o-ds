
import { useState } from 'react';

import ProdutosModule from './produtos';
import TarefasModule from './tarefas';
import ChamadosModule from './chamados';

import ControleFinanceiro from './controle';
import ChecklistQualidade from './checklist';
import PainelKPIs from './painel';

type Tab =
  | 'produtos'
  | 'tarefas'
  | 'chamados'
  | 'financeiro'
  | 'checklist'
  | 'kpis';

const tabs: { id: Tab; label: string }[] = [
  { id: 'produtos', label: 'Produtos' },
  { id: 'tarefas', label: 'Tarefas' },
  { id: 'chamados', label: 'Chamados' },
  { id: 'financeiro', label: 'Financeiro' },
  { id: 'checklist', label: 'Inspeção' },
  { id: 'kpis', label: 'Indicadores' },
];

export default function App() {
  const [tab, setTab] = useState<Tab>('produtos');

  return (
    <div
      style={{
        fontFamily: 'sans-serif',
        background: '#f4f6f8',
        minHeight: '100vh',
      }}
    >
      <header
        style={{
          background: '#1e293b',
          color: '#fff',
          padding: '1rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: '1.2rem',
            color: '#ffffff',
          }}
        >
          Solaris Lamina
        </h2>

        <nav
          aria-label="Navegação principal"
          style={{
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap',
          }}
        >
          {tabs.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              aria-current={tab === item.id ? 'page' : undefined}
              style={{
                background:
                  tab === item.id ? '#f59e0b' : 'transparent',
                color: '#fff',
                border: 'none',
                padding: '0.6rem 0.8rem',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: tab === item.id ? 700 : 400,
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main
        style={{
          padding: '2rem',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        {tab === 'produtos' && <ProdutosModule />}

        {tab === 'tarefas' && <TarefasModule />}

        {tab === 'chamados' && <ChamadosModule />}

        {tab === 'financeiro' && <ControleFinanceiro />}

        {tab === 'checklist' && <ChecklistQualidade />}

        {tab === 'kpis' && <PainelKPIs />}
      </main>
    </div>
  );
}
