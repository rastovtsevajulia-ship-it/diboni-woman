import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '');

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  try {
    const { items, successUrl, cancelUrl } = req.body;
    if (!items || !Array.isArray(items) || items.length === 0) return res.status(400).json({ message: 'Отсутствуют товары для оплаты' });
    const line_items = items.map(it => ({
      price_data: {
        currency: 'rub',
        product_data: { name: it.title },
        unit_amount: it.price
      },
      quantity: it.qty || 1
    }));
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items,
      mode: 'payment',
      success_url: successUrl || `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/?success=1`,
      cancel_url: cancelUrl || `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/cart`
    });
    res.status(200).json({ url: session.url });
  } catch (err) {
    console.error('Ошибка Stripe checkout', err);
    res.status(500).json({ message: 'Серверная ошибка при создании сессии оплаты', error: err.message });
  }
}
