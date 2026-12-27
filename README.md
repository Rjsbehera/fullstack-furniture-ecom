# Furniture E-Commerce

A full-stack furniture shopping application made up of a customer storefront,
an administrator panel, and a REST API.

## Project folders

- [`client/furniture-admin-panel`](client/furniture-admin-panel/README.md) —
  React and Vite dashboard for managing products, categories, orders, and site
  content.
- [`client/furniture-web`](client/furniture-web/README.md) — Next.js storefront
  for browsing furniture, managing a cart and wishlist, and placing orders.
- [`server`](server/README.md) — Express and MongoDB API for authentication,
  catalog and order management, payments, and uploads.

## Run locally

Configure the environment variables described in each folder's README, and
start MongoDB. Install dependencies and run each app in a separate terminal:

```bash
cd server
npm install
npm start
```

```bash
cd client/furniture-admin-panel
npm install
npm run dev
```

```bash
cd client/furniture-web
npm install
npm run dev
```
