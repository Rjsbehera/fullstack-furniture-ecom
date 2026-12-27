# Furniture Admin Panel

React and Vite administration interface for the furniture e-commerce
application. The panel manages catalog data, website content, customers,
orders, enquiries, uploads, and administrator profile settings.

## Technology Stack

- React 19
- Vite 8
- React Router
- Axios
- Tailwind CSS 4
- iziToast
- React Icons
- React Dropzone
- React Quill
- React Color

## Prerequisites

- Node.js 20.19 or newer
- npm
- The furniture API server running, normally at `http://localhost:8000`
- MongoDB running for the API server

## Installation

```bash
cd client/furniture-admin-panel
npm install
```

Start the backend server first:

```bash
cd server
npm start
```

Then start the admin panel:

```bash
cd client/furniture-admin-panel
npm run dev
```

Vite normally opens the panel at `http://localhost:5173`.

## Environment Variables

Create or update `client/furniture-admin-panel/.env`:

```env
VITE_APIBASEPATH=http://localhost:8000/admin
VITE_WEB_APIBASEPATH=http://localhost:8000/web
```

| Variable | Purpose |
| --- | --- |
| `VITE_APIBASEPATH` | Base URL for administrator login and catalog/content management |
| `VITE_WEB_APIBASEPATH` | Base URL for customers, orders, and web-facing data |

Vite exposes variables prefixed with `VITE_` to browser code. Restart the
development server after changing environment variables.

Do not place private API secrets in this panel's environment file. Add real
credentials only to the backend `.env`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Features

- Administrator login
- Protected admin routes using `localStorage.adminId`
- Dashboard
- Customer account listing
- Contact and newsletter enquiries
- Color and material management
- Parent category, subcategory, and sub-subcategory management
- Product management with images and rich text content
- Slider management
- Country, FAQ, and testimonial management
- Why-Choose-Us content
- Order listing and management
- Terms and conditions
- Administrator profile and company profile

## Admin Routes

| Route | Purpose |
| --- | --- |
| `/` | Administrator login |
| `/dashboard` | Dashboard |
| `/user/viewuser` | Customer list |
| `/enquiry/contactenquiry` | Contact enquiries |
| `/enquiry/newslatter` | Newsletter enquiries |
| `/color/addcolor` | Add color |
| `/color/viewcolor` | View colors |
| `/color/edit/:id` | Edit color |
| `/material/addmaterial` | Add material |
| `/material/viewmaterial` | View materials |
| `/parentcatagory/addcatagory` | Add category |
| `/parentcatagory/viewcatagory` | View categories |
| `/subcatagory/addcatagory` | Add subcategory |
| `/subcatagory/viewcatagory` | View subcategories |
| `/subsubcatagory/addsubsubcatagory` | Add sub-subcategory |
| `/subsubcatagory/viewsubsubcatagory` | View sub-subcategories |
| `/products/addproducts` | Add product |
| `/products/viewproducts` | View products |
| `/products/edit/:id` | Edit product |
| `/sliders/addslider` | Add slider |
| `/sliders/viewslider` | View sliders |
| `/country/addcountry` | Add country |
| `/country/viewcountry` | View countries |
| `/testimonial/addtestimonial` | Add testimonial |
| `/testimonial/viewtestimonial` | View testimonials |
| `/faqs/addfaqs` | Add FAQ |
| `/faqs/viewfaqs` | View FAQs |
| `/orders/orders` | View and manage orders |
| `/whychooseus/addwhychooseus` | Add Why-Choose-Us content |
| `/whychooseus/viewwhychooseus` | View content |
| `/terms&conditions/terms&conditions` | Manage terms and conditions |
| `/profile/profile` | Administrator profile |
| `/companyprofile/companyprofile` | Company profile |

All routes except `/` are nested under the shared layout. The layout redirects
to `/` when `localStorage` does not contain `adminId`.

## Project Structure

```text
client/furniture-admin-panel/
|-- src/
|   |-- components/
|   |   |-- common/             # Layout, header, sidebar, footer, breadcrumbs
|   |   `-- pages/              # Login and feature pages
|   |-- assets/                 # Static source assets
|   |-- App.jsx                 # Application route definitions
|   |-- main.jsx                # React entry point
|   |-- index.css               # Global styles
|   `-- App.css                 # Component styles
|-- public/                     # Public static files
|-- dist/                       # Generated production build
|-- index.html                  # Vite HTML entry
|-- vite.config.js              # Vite and Tailwind plugin configuration
|-- eslint.config.js            # ESLint configuration
|-- package.json                # Dependencies and npm scripts
`-- .env                        # Local Vite environment variables
```

## API Integration

The application communicates with the Express server using Axios:

- `VITE_APIBASEPATH` is used for `/admin/*` management endpoints.
- `VITE_WEB_APIBASEPATH` is used for customer and order data.
- Backend `/uploads/*` paths are used for category, product, slider, and profile
  images.

Example endpoint groups:

- `/admin/login/*`
- `/admin/auth/*`
- `/admin/color/*`
- `/admin/material/*`
- `/admin/category/*`
- `/admin/subcategory/*`
- `/admin/subsubcategory/*`
- `/admin/products/*`
- `/admin/slider/*`
- `/admin/country/*`
- `/admin/faq/*`
- `/web/auth/*`
- `/web/order/*`

## Production Build

```bash
npm run build
npm run preview
```

Deploy the generated `dist/` directory to a static hosting service. Configure
`VITE_APIBASEPATH` and `VITE_WEB_APIBASEPATH` for the production API host before
building.

## Deployment Notes

- Configure SPA fallback routing so direct route visits serve `index.html`.
- Serve the frontend over HTTPS.
- Use production API URLs instead of `localhost`.
- Restrict backend CORS origins to the deployed admin and storefront domains.
- Replace client-side `localStorage` authentication checks with a production
  authorization mechanism on the API where needed.
