<div align="center">
  <img src="client/src/assets/images/hero.jpg" alt="North editorial storefront" width="100%" />

  # NORTH

  **A considered storefront for everyday movement.**

  A full-stack fashion commerce experience built around quiet utility, strong product storytelling, and a fast path from discovery to checkout.

  <p>
    <a href="#getting-started">Get started</a>
    &nbsp;&middot;&nbsp;
    <a href="#architecture">Architecture</a>
    &nbsp;&middot;&nbsp;
    <a href="#deployment">Deployment</a>
  </p>

  <img src="https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Express-5-111111?style=flat-square&logo=express&logoColor=white" alt="Express 5" />
  <img src="https://img.shields.io/badge/Prisma-7-2D3748?style=flat-square&logo=prisma&logoColor=white" alt="Prisma 7" />
  <img src="https://img.shields.io/badge/PostgreSQL-Ready-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL" />
</div>

## The product

North is a complete commerce foundation for a modern apparel label. The client pairs editorial home sections with practical shopping tools, while the API owns catalog data, authentication, and order persistence.

### What is here

- Editorial home page with campaign, category, benefits, and new-arrivals sections
- Product discovery with category filters, search, sorting, and product detail pages
- Variant-aware purchasing with size, colour, stock, and quantity handling
- Persistent cart and wishlist experiences
- Email/password registration, login, protected account routes, and logout
- Checkout flow with shipping details and order creation
- Account area with order history and order details
- PostgreSQL catalog, users, orders, product images, and inventory variants
- Vercel-ready frontend with an `/api` proxy to the deployed backend

## Architecture

```text
North-ecommerce/
├── client/        React 19 + Vite storefront
│   ├── api/       Vercel serverless proxy
│   ├── public/    Product images and static assets
│   └── src/       Pages, components, hooks, services, and styles
└── server/        Express 5 + Prisma API
    ├── prisma/    Schema, migrations, seed, and image sync scripts
    └── src/       Routes, controllers, services, middleware, and config
```

The frontend talks to the API through `VITE_API_URL` locally. In production, Vercel rewrites `/api/*` to the backend defined by `RAILWAY_BACKEND_URL`.

## Getting started

### Requirements

- Node.js `>=22.12.0 <25`
- npm
- PostgreSQL 14+

### 1. Install dependencies

```bash
cd client
npm install

cd ../server
npm install
```

### 2. Configure the environment

Create the client environment file:

```bash
cd client
copy .env.example .env
```

Create the server environment file:

```bash
cd ../server
copy .env.example .env
```

Set `DATABASE_URL` to a PostgreSQL database and replace `JWT_SECRET` with a random value of at least 32 characters. Keep `.env` files private; they are ignored by Git.

### 3. Prepare the database

```bash
cd server
npm run prisma:generate
npm run db:migrate:deploy
npm run db:seed
```

### 4. Start the application

Run the API in one terminal:

```bash
cd server
npm run dev
```

Run the storefront in another:

```bash
cd client
npm run dev
```

Open `http://localhost:5173`. The API health check is available at `http://localhost:3000/api/health`.

## Environment variables

### Client

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_API_URL` | Local only | API base URL, normally `http://localhost:3000/api` |
| `RAILWAY_BACKEND_URL` | Deployment | Backend origin used by the Vercel API proxy |

### Server

| Variable | Required | Purpose |
| --- | --- | --- |
| `PORT` | No | API port, defaults to `3000` |
| `CLIENT_URL` | Yes | Frontend origin allowed by CORS |
| `NODE_ENV` | No | `development`, `test`, or `production` |
| `JWT_SECRET` | Yes | Signing key, minimum 32 characters |
| `DATABASE_URL` | Yes | PostgreSQL connection URL |

## Useful commands

### Client

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite with hot reload |
| `npm run build` | Type-check and create a production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

### Server

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the API with `tsx` watch mode |
| `npm run build` | Generate Prisma client and compile TypeScript |
| `npm run typecheck` | Generate Prisma client and type-check without emitting |
| `npm run db:migrate:deploy` | Apply committed migrations |
| `npm run db:seed` | Seed the catalog database |
| `npm run db:sync-images` | Synchronize product image data |
| `npm run db:studio` | Open Prisma Studio |

## API surface

| Area | Base path | Notes |
| --- | --- | --- |
| Health | `/api/health` | Service health check |
| Catalog | `/api/products` | Product listing and details |
| Categories | `/api/categories` | Product category data |
| Authentication | `/api/auth` | Register, login, session, and logout |
| Orders | `/api/orders` | Authenticated order creation and history |

## Deployment

### Frontend on Vercel

1. Create a Vercel project with `client` as the root directory.
2. Keep the framework set to Vite. `client/vercel.json` already defines the build and SPA fallback.
3. Add `RAILWAY_BACKEND_URL` as a Vercel environment variable without a trailing slash or `/api` path.
4. Deploy.

### API on Railway or another Node host

1. Create a PostgreSQL database and set `DATABASE_URL`.
2. Deploy `server` as the service root.
3. Set `CLIENT_URL` to the deployed frontend origin and configure `JWT_SECRET`.
4. Run `npm run db:migrate:deploy` during release or deploy setup.
5. Start with `npm run start` after `npm run build`.

## Project status

North is an active commerce build. The core storefront, catalog, authentication, and order flows are in place; payment processing and a production admin console are intentionally outside the current scope.

## License

No open-source license has been declared yet. Treat the code and visual assets as proprietary until a license is added.