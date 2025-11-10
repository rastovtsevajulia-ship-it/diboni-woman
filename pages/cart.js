import { useEffect, useState } from 'react';
import Link from 'next/link';
export default function Cart() {
  const [cart, setCart] = useState([]);
  useEffect(()=> {
    setCart(JSON.parse(localStorage.getItem('cart')||'[]'));
  }, []);
  const removeIndex = (i)=> {
    const c = [...cart]; c.splice(i,1); setCart(c); localStorage.setItem('cart', JSON.stringify(c));
  };
  const total = cart.reduce((s,it)=> s + it.price*it.qty, 0);
  return (
    <main className='container'>
      <h1>Корзина</h1>
      {cart.length===0 ? <p>Корзина пуста. <Link href='/catalog'><a>Перейти в каталог</a></Link></p> : (
        <>
          <div className='cart-list'>
            {cart.map((it, i)=> (
              <div key={i} className='cart-item'>
                <img src={it.image} alt={it.title} />
                <div>
                  <h4>{it.title}</h4>
                  <p>Размер: {it.size || '-'}</p>
                  <p>Цена: {(it.price/100).toFixed(0)} ₽</p>
                  <p>Кол-во: {it.qty}</p>
                  <button onClick={()=>removeIndex(i)} className='link'>Удалить</button>
                </div>
              </div>
            ))}
          </div>
          <div className='checkout-box'>
            <h3>Итого: {(total/100).toFixed(0)} ₽</h3>
            <Link href={{ pathname: '/checkout' }}><a className='btn'>Оформить заказ</a></Link>
          </div>
        </>
      )}
    </main>
  );
}
