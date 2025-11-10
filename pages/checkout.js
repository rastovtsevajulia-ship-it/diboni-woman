import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';

export default function Checkout() {
  const [cart, setCart] = useState([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const router = useRouter();
  useEffect(()=> setCart(JSON.parse(localStorage.getItem('cart')||'[]')), []);
  const total = cart.reduce((s,it)=> s + it.price*it.qty, 0);

  const handlePay = async () => {
    if(cart.length===0) return alert('Корзина пуста');
    // Prepare items for server
    const items = cart.map(it => ({ title: it.title, price: it.price, qty: it.qty || 1 }));
    const res = await fetch('/api/create-checkout-session', {
      method:'POST',
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify({ items })
    });
    const data = await res.json();
    if(data.url){
      // Redirect to Stripe Checkout
      window.location.href = data.url;
    } else {
      alert('Ошибка оплаты');
    }
  };

  return (
    <main className='container'>
      <h1>Оформление заказа</h1>
      <div className='checkout-grid'>
        <div>
          <label>Имя</label>
          <input value={name} onChange={e=>setName(e.target.value)} placeholder='ФИО' />
          <label>Телефон</label>
          <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder='+7...' />
        </div>
        <div>
          <h3>Итог: {(total/100).toFixed(0)} ₽</h3>
          <button className='btn' onClick={handlePay}>Оплатить картой</button>
          <p style={{marginTop:8, color:'#666'}}>Оплата будет выполнена через безопасный сервис Stripe.</p>
        </div>
      </div>
    </main>
  );
}
