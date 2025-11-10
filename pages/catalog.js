import { useState, useEffect } from 'react';
import Link from 'next/link';
export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('all');
  useEffect(() => {
    fetch('/api/products').then(r => r.json()).then(setProducts);
  }, []);
  const filtered = products.filter(p => category==='all' ? true : p.category===category);
  return (
    <main className="container">
      <h1>Каталог</h1>
      <div className="filters">
        <button onClick={() => setCategory('all')} className={category==='all' ? 'active' : ''}>Все</button>
        <button onClick={() => setCategory('пиджаки')} className={category==='пиджаки' ? 'active' : ''}>Пиджаки</button>
        <button onClick={() => setCategory('костюмы')} className={category==='костюмы' ? 'active' : ''}>Костюмы</button>
        <button onClick={() => setCategory('пальто')} className={category==='пальто' ? 'active' : ''}>Пальто</button>
      </div>
      <div className="grid">
        {filtered.map(p => (
          <Link key={p.id} href={`/product/${p.id}`}>
            <a className="card">
              <img src={p.image} alt={p.title} />
              <div className="card-body">
                <h3>{p.title}</h3>
                <p className="price">{(p.price/100).toFixed(0)} ₽</p>
              </div>
            </a>
          </Link>
        ))}
      </div>
    </main>
  );
}
