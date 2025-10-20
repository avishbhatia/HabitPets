/**
 * Minimal Stripe checkout session creation (server-side)
 * Replace STRIPE_SECRET_KEY in .env.local with your test key
 */
import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2024-11-15' });

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { petId } = req.body || {};
  // In a real app, lookup pet in DB and create a Stripe Checkout Session
  try {
    // This is a stub — we'll return a fake URL for local testing
    // If you want a real checkout session, uncomment below and ensure STRIPE_SECRET_KEY is set
    /*
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{ price_data: { currency: 'inr', product_data: { name: 'Premium Pet' }, unit_amount: 49900 }, quantity: 1 }],
      mode: 'payment',
      success_url: `${req.headers.origin}/shop?success=1`,
      cancel_url: `${req.headers.origin}/shop?canceled=1`,
    });
    return res.status(200).json({ url: session.url });
    */
    // Fake response:
    return res.status(200).json({ url: null, message: 'Stripe stub: create a real session by adding STRIPE_SECRET_KEY' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'server error' });
  }
}
