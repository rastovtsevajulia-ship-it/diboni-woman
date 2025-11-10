import Link from 'next/link';
import products from '../data/products.json';

export default function Home() {
  const featured = products.slice(0, 4);
  return (
    <main className="container">
      <section className="hero">
        <h1>DIBONI — женская коллекция</h1>
        <p className="lead">Минимализм. Качество. Стиль.</p>
        <p className="tagline">Создано для тех, кто ценит продуманный крой и спокойную элегантность.</p>
        <Link href="/catalog"><a className="btn">Смотреть коллекцию</a></Link>
      </section>

      <section>
        <h2>Новинки</h2>
        <div className="grid">
          {featured.map(p => (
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
      </section>

      <section className="about-cta">
        <h3>О бренде DIBONI</h3>
        <p>Лаконичный дизайн, натуральные ткани и внимание к деталям. Коллекции — пиджаки, костюмы и пальто для современного гардероба.</p>
        <Link href="/about"><a className="btn outline">Узнать больше</a></Link>
      </section>

      <section style={{marginTop:24}}>
        <h3>Почему DIBONI?</h3>
        <ul>
          <li>Этичное производство</li>
          <li>Качественные материалы</li>
          <li>Вечная минималистичная эстетика</li>
        </ul>
      </section>
    </main>
  );
}
