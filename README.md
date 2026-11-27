# Dealhaven Pro

Dealhaven has a Vite and React storefront and a Hono API. Its database
stores products, accounts, carts, and orders. The Vercel configuration serves
the storefront and API on the same domain.

## Development

```bash
npm ci
npm run dev
```

Open <http://localhost:5173>. The development client proxies API calls to
<http://localhost:8787>. Use local Redis or set `DATABASE_URL` to a Neon database.

## Deploy to Vercel

Import the repository as a Vite project. Apply `server/postgres-schema.sql`
to a new Neon Postgres database and set `DATABASE_URL` as a Vercel secret.
The app also supports a Redis service supplied through `REDIS_URL` or `KV_URL`
when `DATABASE_URL` is unset.

Set a random `ADMIN_API_KEY` as a secret if you need the `/admin` page. For
a demo, set the same database environment variable in your shell and run
`npm run catalog:seed`. Seeding skips an existing catalog.

Cash on delivery works without a payment provider. To enable card payments,
configure `STRIPE_SECRET_KEY` and `VITE_STRIPE_PUBLISHABLE_KEY` from the same
Stripe account and environment.
