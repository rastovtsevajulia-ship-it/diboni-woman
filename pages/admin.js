import { useEffect, useState } from 'react';

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ id:'', title:'', description:'', price:0, image:'/images/placeholder.jpg', category:'пиджаки', sizes:'S,M,L', colors:'чёрный,белый' });

  useEffect(()=> {
    const p = JSON.parse(localStorage.getItem('diboni_products') || 'null');
    if(p) setProducts(p);
    else {
      fetch('/api/products').then(r=>r.json()).then(list => {
        setProducts(list);
        localStorage.setItem('diboni_products', JSON.stringify(list));
      });
    }
  }, []);

  const save = ()=> {
    if(!form.title) return alert('Введите название товара');
    if(!form.id) {
      form.id = (form.title || 'prod').toLowerCase().replace(/\s+/g,'-') + '-' + Date.now();
    }
    const prod = {
      id: form.id,
      title: form.title,
      description: form.description,
      price: Number(form.price),
      image: form.image,
      category: form.category,
      sizes: form.sizes.split(',').map(s=>s.trim()),
      colors: form.colors.split(',').map(c=>c.trim())
    };
    const idx = products.findIndex(p=>p.id===prod.id);
    let next;
    if(idx>=0){ next = [...products]; next[idx]=prod; } else { next = [prod, ...products]; }
    setProducts(next);
    localStorage.setItem('diboni_products', JSON.stringify(next));
    setForm({ id:'', title:'', description:'', price:0, image:'/images/placeholder.jpg', category:'пиджаки', sizes:'S,M,L', colors:'чёрный,белый' });
  };

  const edit = (p)=> {
    setForm({ 
      id: p.id, title: p.title, description: p.description, price: p.price, image: p.image, category: p.category,
      sizes: (p.sizes || []).join(','), colors: (p.colors || []).join(',')
    });
  };
  const remove = (id)=> {
    const next = products.filter(p=>p.id!==id);
    setProducts(next);
    localStorage.setItem('diboni_products', JSON.stringify(next));
  };

  const exportJSON = ()=> {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(products, null, 2));
    const a = document.createElement('a'); a.href = dataStr; a.download = 'diboni_products.json'; a.click();
  };
  const importJSON = (e)=> {
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = (ev)=> {
      try {
        const obj = JSON.parse(ev.target.result);
        setProducts(obj);
        localStorage.setItem('diboni_products', JSON.stringify(obj));
        alert('Импортировано ' + obj.length + ' товаров');
      } catch(err){ alert('Ошибка разбора файла'); }
    };
    reader.readAsText(file);
  };

  return (
    <main className='container'>
      <h1>Админ — управление товарами</h1>
      <div style={{display:'flex', gap:24}}>
        <div style={{flex:1}}>
          <h3>Добавить / редактировать</h3>
          <label>Название</label>
          <input value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
          <label>Описание</label>
          <input value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
          <label>Цена (в копейках)</label>
          <input value={form.price} onChange={e=>setForm({...form, price:e.target.value})} />
          <label>Изображение (путь в public/)</label>
          <input value={form.image} onChange={e=>setForm({...form, image:e.target.value})} />
          <label>Категория</label>
          <input value={form.category} onChange={e=>setForm({...form, category:e.target.value})} />
          <label>Размеры (через запятую)</label>
          <input value={form.sizes} onChange={e=>setForm({...form, sizes:e.target.value})} />
          <label>Цвета (через запятую)</label>
          <input value={form.colors} onChange={e=>setForm({...form, colors:e.target.value})} />
          <button className='btn' onClick={save} style={{marginTop:12}}>Сохранить</button>
          <div style={{marginTop:12}}>
            <button className='btn outline' onClick={exportJSON}>Экспортировать JSON</button>
            <div style={{marginTop:8}}>
              <input type='file' accept='application/json' onChange={importJSON} />
            </div>
          </div>
        </div>
        <div style={{flex:1}}>
          <h3>Товары ({products.length})</h3>
          <div style={{display:'grid', gap:8}}>
            {products.map(p=>(
              <div key={p.id} style={{border:'1px solid #eee', padding:8, borderRadius:6}}>
                <strong>{p.title}</strong>
                <div style={{marginTop:6}}>{p.category} — {(p.price/100).toFixed(0)} ₽</div>
                <div style={{marginTop:8}}>
                  <button className='link' onClick={()=>edit(p)}>Редактировать</button>
                  <button className='link' onClick={()=>remove(p.id)} style={{marginLeft:8}}>Удалить</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
