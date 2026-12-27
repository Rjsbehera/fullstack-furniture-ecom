# Furniture Web Store

Customer-facing Next.js storefront for the furniture e-commerce application.
It includes product browsing, shopping cart, wishlist, authentication,
checkout, order history, Razorpay payments, and customer account pages.

## Technology Stack

- Next.js 16 App Router
- React 19
- Context API
- Redux Toolkit and React Redux
- Tailwind CSS 4
- Axios
- Swiper
- iziToast and React Toastify
- Razorpay
- js-cookie
- ESLint

## Prerequisites

- Node.js 20.9 or newer
- npm
- The furniture API server running, normally at `http://localhost:8000`
- MongoDB running for the API server
- A Razorpay account for checkout payments

## Installation

```bash
cd client/furniture-web
npm install
```

Start the backend server first:

```bash
cd server
npm start
```

Then start the web application:

```bash
cd client/furniture-web
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Create `client/furniture-web/.env.local` with:

```env
NEXT_PUBLIC_APIBASEURL=http://localhost:8000/web
NEXT_PUBLIC_DYNAMIC_APIBASEURL=http://localhost:8000/admin
NEXT_PUBLIC_RAZORPAY_KEY_ID=your-razorpay-key-id
```

The variables are:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_APIBASEURL` | Base URL for web authentication and order endpoints |
| `NEXT_PUBLIC_DYNAMIC_APIBASEURL` | Base URL for public/admin data used by storefront components |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Public Razorpay checkout key |

Environment variables beginning with `NEXT_PUBLIC_` are exposed to browser
code. Never place a Razorpay secret or other private credential in these values.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production build |
| `npm run lint` | Run ESLint |

## Storefront Features

- Home page with slider, collections, products, services, testimonials, and newsletter
- Product listing and product detail pages
- Category and trend-based collection browsing
- Shopping cart
- Wishlist
- Customer registration and login
- Forgot-password and reset-password flows
- Customer dashboard and profile
- Checkout and order placement
- Razorpay payment verification
- Order history and order details
- Admin route layout for store administration
- Dynamic sitemap and robots configuration

## Public Routes

| Route | Purpose |
| --- | --- |
| `/` | Storefront home |
| `/about-us` | About page |
| `/contact-us` | Contact page |
| `/cart` | Shopping cart |
| `/whishlist` | Wishlist |
| `/checkOut` | Checkout |
| `/thankyou` | Order confirmation |
| `/product/[pid]` | Product details |
| `/tranding-collections` | Trending collections |
| `/tranding-collections/product-details` | Collection product details |
| `/mydashboard` | Customer dashboard |
| `/my-order` | Customer order history |
| `/order-details` | Order details |
| `/login` | Customer login |
| `/register` | Customer registration |
| `/login-register` | Combined login/registration page |
| `/forgot-password` | Password reset request |
| `/password/forgot-password` | Forgot-password route |
| `/password/reset-password` | Reset-password route |
| `/reset-password/[id]` | Token-based password reset |
| `/admin` | Admin entry route |
| `/admin/dashboard` | Admin dashboard |

## Project Structure

```text
client/furniture-web/
|-- src/
|   |-- app/
|   |   |-- (withheader)/       # Storefront pages with header and footer
|   |   |-- (withoutheader)/    # Authentication and standalone layouts
|   |   |-- (admingroup)/       # Admin entry and dashboard pages
|   |   |-- api services/       # API request helpers
|   |   |-- card/               # Shared card components
|   |   |-- globals.css         # Global styles
|   |   |-- robots.js           # Robots configuration
|   |   `-- sitemap.js          # Sitemap configuration
|   |-- assets/                 # Static source assets
|   |-- redux/                  # Redux store and slices
|   |-- main.jsx                # Legacy Vite entry file
|   `-- App.jsx                 # Legacy Vite route/configuration file
|-- next.config.mjs             # Next.js configuration
|-- postcss.config.mjs          # PostCSS configuration
|-- jsconfig.json               # JavaScript path aliases
|-- package.json                # Dependencies and npm scripts
|-- .env.local                  # Local environment variables
|-- eslint.config.js            # ESLint configuration
`-- vite.config.js              # Legacy Vite configuration
```

The active storefront is a Next.js App Router application. `index.html`,
`src/main.jsx`, `src/App.jsx`, and `vite.config.js` remain as legacy Vite-era
files and are not used by the `npm run dev`, `build`, or `start` Next.js scripts.

## API Integration

The application uses Axios and the `NEXT_PUBLIC_*` variables to call the Express
API. Typical endpoint groups are:

- `/web/auth/*` for customer authentication and profile operations
- `/web/order/*` for cart checkout and order operations
- `/admin/*` for catalog and storefront data
- `/uploads/*` for product, category, slider, and profile images

Ensure `NEXT_PUBLIC_APIBASEURL` and `NEXT_PUBLIC_DYNAMIC_APIBASEURL` have the
correct protocol and host for the active backend.

## Production Build

```bash
npm run build
npm run start
```

Deploy behind HTTPS and replace all local URLs with production API and frontend
domains. Configure the Razorpay key for the target environment.

## Development Notes

- Route folders wrapped in parentheses, such as `(withheader)`, are layout
  groups and are not added to the URL.
- Dynamic routes use Next.js App Router bracket notation, for example
  `product/[pid]` and `reset-password/[id]`.
- Redux state is provided through `StoreProvider`.
- UI images and API content may require the backend upload server to remain
  available.
