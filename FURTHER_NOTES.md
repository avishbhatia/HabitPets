Setup notes:
- Firebase:
  1. Create a project at https://console.firebase.google.com
  2. Enable Email/Password authentication.
  3. Create Firestore database (start in test mode for dev).
  4. Copy credentials into .env.local

- Stripe:
  1. Create a Stripe account and get test keys.
  2. Place STRIPE_SECRET_KEY in .env.local and uncomment server code in /pages/api/stripe/checkout.js

Deployment:
- Deploy to Vercel. Add environment variables in the project settings.
