# Dealhaven Pro

Dealhaven is a full-stack shop with a Vite/React storefront, a Hono API, and Redis-backed carts, accounts, products, and orders. The repository builds the browser app and API separately; Vercel serves the storefront and forwards `/api/*` requests to the Node API.

## Local development

```bash
npm ci
npm run dev
```

The client runs at <http://localhost:5173> and the API at <http://localhost:8787>. Start a local Redis instance before using API features. Seed sample products with `npm run redis:seed --prefix server`.

## Deploy the API

Run the `server` workspace as a Node.js service on a host that supports long-running Node processes:

```bash
npm run build --prefix server
npm run start --prefix server
```

Configure these API service environment variables:

| Variable | Required | Purpose |
|---|---|---|
| `REDIS_URL` | Yes | Connection URL for a persistent Redis service |
| `CLIENT_ORIGIN` | Yes | The exact public storefront origin, for example `https://dealhaven.vercel.app` |
| `ADMIN_API_KEY` | Yes to use admin routes | Private key used by `/api/admin/*` |
| `PORT` | Set by most hosts | API listen port |
| `STRIPE_SECRET_KEY` | Optional | Enables Stripe card payments; cash on delivery remains available without it |

Seed Redis after the API service can connect to it: `npm run redis:seed --prefix server`.

## Deploy the storefront to Vercel

Import this repository into Vercel using the repository root. Set `DEALHAVEN_API_URL` for the Vercel environment to the API service's HTTPS origin, without an `/api` suffix. The checked-in `vercel.ts` uses that value to proxy `/api/*` through the storefront domain, which keeps browser requests and session cookies on one origin. Vercel builds `client/` and publishes `client/dist/`.

The app is not fully deployable until a Redis service and the Node API are configured. No production API URL, Redis credentials, Stripe key, or live deployment is included in this repository.
