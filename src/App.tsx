import { useState } from 'react';
import ProdutosModule from './produtos';
import TarefasModule from './tarefas';
import ChamadosModule from './chamados';
export default function App() {
  const [tab, setTab] = useState<'produtos' | 'tarefas' | 'chamados'>('produtos');

  return (
    <div style={{ fontFamily: 'sans-serif', background: '#f4f6f8', minHeight: '100vh' }}>
      <header style={{ background: '#1e293b', color: '#fff', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0, fontSize: '1.2rem', color: '#ffffff' }}>Solaris Lamina</h2>
        <nav style={{ display: 'flex', gap: '0.5rem' }}>
          {(['produtos', 'tarefas', 'chamados'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ background: tab === t ? '#f59e0b' : 'transparent', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer', textTransform: 'capitalize' }}>
              {t}
            </button>
          ))}
        </nav>
      </header>
      <main style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
        {tab === 'produtos' && <ProdutosModule />}
        {tab === 'tarefas' && <TarefasModule />}
        {tab === 'chamados' && <ChamadosModule />}
      </main>
    </div>
  );
}