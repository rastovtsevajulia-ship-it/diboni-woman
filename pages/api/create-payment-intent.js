// Простой endpoint Stripe PaymentIntent (не используется когда включен Checkout)
import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '');

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  try {
    const { amount } = req.body;
    if (!amount) return res.status(400).json({ message: 'Отсутствует сумма (в копейках)' });
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'rub'
    });
    res.status(200).json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    console.error('Ошибка Stripe:', err);
    res.status(500).json({ message: 'Ошибка при создании платежа', error: err.message });
  }
}
