import { useState } from 'react';

export default function ChamadosModule() {
  const [chamados, setChamados] = useState([{ id: 1, cliente: 'Ana', assunto: 'Inversor com erro', status: 'Aberto' }]);
  const [cliente, setCliente] = useState('');
  const [assunto, setAssunto] = useState('');

  const abrir = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cliente || !assunto) return;
    setChamados([...chamados, { id: Date.now(), cliente, assunto, status: 'Aberto' }]);
    setCliente(''); setAssunto('');
  };

  const fechar = (id: number) => {
    setChamados(chamados.map(c => c.id === id ? { ...c, status: c.status === 'Aberto' ? 'Encerrado' : 'Aberto' } : c));
  };

  return (
    <div>
      <h2>Módulo: Central de Chamados</h2>
      <form onSubmit={abrir} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <input placeholder="Cliente" value={cliente} onChange={e => setCliente(e.target.value)} style={{ padding: '0.5rem', flex: 1 }} />
        <input placeholder="Assunto" value={assunto} onChange={e => setAssunto(e.target.value)} style={{ padding: '0.5rem', flex: 2 }} />
        <button style={{ background: '#f59e0b', color: '#fff', border: 'none', padding: '0.5rem 1rem', cursor: 'pointer' }}>Abrir</button>
      </form>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {chamados.map(c => (
          <li key={c.id} style={{ background: '#fff', padding: '0.8rem', marginBottom: '0.5rem', borderRadius: '4px', display: 'flex', justifyContent: 'space-between' }}>
            <span><strong>{c.cliente}:</strong> {c.assunto}</span>
            <button onClick={() => fechar(c.id)} style={{ background: c.status === 'Encerrado' ? '#64748b' : '#ef4444', color: '#fff', border: 'none', padding: '0.3rem 0.8rem', cursor: 'pointer', borderRadius: '4px' }}>
              {c.status}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}