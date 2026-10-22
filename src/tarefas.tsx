import { useState } from 'react';

export default function TarefasModule() {
  const [tarefas, setTarefas] = useState([{ id: 1, titulo: 'Vistoria Telhado', status: 'Pendente' }]);
  const [titulo, setTitulo] = useState('');

  const adicionar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titulo) return;
    setTarefas([...tarefas, { id: Date.now(), titulo, status: 'Pendente' }]);
    setTitulo('');
  };

  const alternar = (id: number) => {
    setTarefas(tarefas.map(t => t.id === id ? { ...t, status: t.status === 'Pendente' ? 'Concluída' : 'Pendente' } : t));
  };

  return (
    <div>
      <h2>Módulo: Tarefas e Demandas</h2>
      <form onSubmit={adicionar} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <input placeholder="Nova Tarefa" value={titulo} onChange={e => setTitulo(e.target.value)} style={{ padding: '0.5rem', flex: 1 }} />
        <button style={{ background: '#f59e0b', color: '#fff', border: 'none', padding: '0.5rem 1rem', cursor: 'pointer' }}>Adicionar</button>
      </form>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tarefas.map(t => (
          <li key={t.id} style={{ background: '#fff', padding: '0.8rem', marginBottom: '0.5rem', borderRadius: '4px', display: 'flex', justifyContent: 'space-between' }}>
            <span>{t.titulo}</span>
            <button onClick={() => alternar(t.id)} style={{ background: t.status === 'Concluída' ? '#10b981' : '#cbd5e1', border: 'none', padding: '0.3rem 0.8rem', cursor: 'pointer', borderRadius: '4px' }}>
              {t.status}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}