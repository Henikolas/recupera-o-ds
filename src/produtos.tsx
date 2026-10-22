import { useState } from 'react';

export default function ProdutosModule() {
  const [itens, setItens] = useState([{ id: 1, nome: 'Kit Solar 3kWp', preco: 12500 }]);
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [busca, setBusca] = useState('');

  const adicionar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome || !preco) return;
    setItens([...itens, { id: Date.now(), nome, preco: Number(preco) }]);
    setNome(''); setPreco('');
  };

  const filtrados = itens.filter(i => i.nome.toLowerCase().includes(busca.toLowerCase()));

  return (
    <div>
      <h1>Módulo: Produtos e Catálogo</h1>
      <form onSubmit={adicionar} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <input placeholder="Nome do Kit" value={nome} onChange={e => setNome(e.target.value)} style={{ padding: '0.5rem', flex: 2 }} />
        <input type="number" placeholder="Preço (R$)" value={preco} onChange={e => setPreco(e.target.value)} style={{ padding: '0.5rem', flex: 1 }} />
        <button style={{ background: '#f59e0b', color: '#fff', border: 'none', padding: '0.5rem 1rem', cursor: 'pointer' }}>Adicionar</button>
      </form>
      <input placeholder="Pesquisar..." value={busca} onChange={e => setBusca(e.target.value)} style={{ padding: '0.5rem', width: '100%', marginBottom: '1rem' }} />
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filtrados.map(i => (
          <li key={i.id} style={{ background: '#fff', padding: '0.8rem', marginBottom: '0.5rem', borderRadius: '4px', display: 'flex', justifyContent: 'space-between' }}>
            <span>{i.nome}</span>
            <strong>R$ {i.preco.toLocaleString()}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}