import Head from 'next/head';
import Link from 'next/link';
export default function Layout({ children }) {
  return (
    <>
      <Head>
        <title>DIBONI — женская коллекция</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <header className='site-header'>
        <div className='container header-inner'>
          <Link href='/'><a className='brand'><img src='/logo.svg' alt='DIBONI' style={{height:36}}/></a></Link>
          <nav>
            <Link href='/catalog'><a>Коллекция</a></Link>
            <Link href='/about'><a>О бренде</a></Link>
            <Link href='/cart'><a>Корзина</a></Link>
            <Link href='/admin'><a style={{marginLeft:12, fontSize:14}}>Админ</a></Link>
          </nav>
        </div>
      </header>
      <div style={{minHeight:'70vh'}}>{children}</div>
      <footer className='site-footer'>
        <div className='container'>
          <p>© DIBONI — все права защищены</p>
        </div>
      </footer>
    </>
  );
}
