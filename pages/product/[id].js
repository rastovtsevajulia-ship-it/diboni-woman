import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';

export default function ProductPage() {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState(null);
  const [size, setSize] = useState('');
  useEffect(() => {
    if(!id) return;
    fetch('/api/products').then(r => r.json()).then(list => {
      const p = list.find(x => x.id===id);
      setProduct(p);
    });
  }, [id]);

  if(!product) return <main className='container'><p>Загрузка...</p></main>;

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart')||'[]');
    cart.push({ id: product.id, title: product.title, price: product.price, size, qty: 1, image: product.image });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Добавлено в корзину');
  };

  return (
    <main className='container'>
      <div className='product-detail'>
        <img src={product.image} alt={product.title} className='product-image' />
        <div>
          <h1>{product.title}</h1>
          <p className='price'>{(product.price/100).toFixed(0)} ₽</p>
          <p>{product.description}</p>
          <div>
            <label>Размер: </label>
            <select value={size} onChange={e=>setSize(e.target.value)}>
              <option value=''>Выберите</option>
              {product.sizes.map(s=> <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <button className='btn' onClick={addToCart} style={{marginTop:12}}>Добавить в корзину</button>
        </div>
      </div>
    </main>
  );
}
