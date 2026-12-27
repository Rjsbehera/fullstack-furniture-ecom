# Furniture E-Commerce Server

REST API for the furniture e-commerce application. It provides admin management,
customer authentication, product catalog, orders, payments, and file uploads.

## Technology Stack

- Node.js and CommonJS
- Express.js
- MongoDB and Mongoose
- JWT authentication
- bcrypt / bcryptjs password handling
- Multer file uploads
- Nodemailer
- Razorpay
- CORS and dotenv

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB running locally at `mongodb://127.0.0.1:27017`
- A Gmail account or SMTP credentials for password/order emails
- A Razorpay account for payment features

## Installation

```bash
cd server
npm install
```

## Environment Variables

Create `server/.env` and configure the following variables:

```env
DBNAME=furniture

ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change-this-password

TOKENKEY=a-long-random-jwt-secret
RESET_PASSWORD_URL=http://localhost:8000/web/auth/reset-password/
APPPASSWORD=your-gmail-app-password

CATEGORYPATH=uploads/category
SUBCATEGORYPATH=uploads/subcategory
SUBSUBCATEGORYPATH=uploads/subsubcategory
PRODUCTSPATH=uploads/product
SLIDERSPATH=uploads/slider

RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret

# Optional token used by checkToken middleware
TOKEN=your-api-access-token
```

Keep `.env` private. The server only loads variables from `server/.env` when
started from the `server` folder.

## Running the Server

```bash
cd server
npm start
```

The API listens on `http://localhost:8000`. `npm start` uses Nodemon for
automatic restarts.

Start MongoDB before starting the API. The default database name is `furniture`
when `DBNAME` is not set.

## API Base URLs

| Area | Base URL |
| --- | --- |
| Admin | `http://localhost:8000/admin` |
| Web | `http://localhost:8000/web` |
| Uploaded category images | `http://localhost:8000/uploads/category` |
| Uploaded subcategory images | `http://localhost:8000/uploads/subcategory` |
| Uploaded sub-subcategory images | `http://localhost:8000/uploads/subsubcategory` |
| Uploaded product images | `http://localhost:8000/uploads/product` |
| Uploaded slider images | `http://localhost:8000/uploads/slider` |
| Uploaded admin images | `http://localhost:8000/uploads/admin` |

## Main Routes

### Web Authentication

- `POST /web/auth/register`
- `POST /web/auth/login`
- `GET /web/auth/view`
- `POST /web/auth/forgot-password`
- `POST /web/auth/reset-password/:id`
- `POST /web/auth/change-password`
- `POST /web/auth/update-profile/:id`

### Orders and Payments

- `POST /web/order/place-order`
- `GET /web/order/get-orders`
- `GET /web/order/get-order/:id`
- `POST /web/order/update-order-status/:id`
- `POST /web/order/verify-payment`
- `POST /web/order/update-payment-status/:id`
- `POST /web/order/sent-mail`

### Admin Authentication

- `POST /admin/login/login`
- `POST /admin/auth/login`
- `PUT /admin/auth/change-password`
- `PUT /admin/auth/update-profile/:id`

### Admin Management

The following resources support create, view, details, delete, update, and
change-status operations under `/admin`:

- `/color`
- `/material`
- `/country`
- `/faq`
- `/category`
- `/subcategory`
- `/subsubcategory`

Each resource uses routes such as:

```text
POST   /admin/<resource>/create
GET    /admin/<resource>/view
GET    /admin/<resource>/details/:id
POST   /admin/<resource>/delete
PUT    /admin/<resource>/update/:id
POST   /admin/<resource>/change-status
```

Other admin routes:

- `/admin/slider/create`
- `/admin/slider/view`
- `DELETE /admin/slider/delete`
- `PUT /admin/slider/update`
- `/admin/products/create`
- `/admin/products/view`
- `/admin/products/details/:id`
- `/admin/products/delete`
- `PUT /admin/products/update/:id`
- `/admin/products/change-status`
- `GET /admin/products/parent`
- `GET /admin/products/sub-category/:parentId`
- `GET /admin/products/sub-sub-category/:subcatId`
- `GET /admin/products/materials`
- `GET /admin/products/colors`

## Project Structure

```text
server/
|-- index.js                 # Express startup and MongoDB connection
|-- package.json             # Dependencies and npm scripts
|-- .env                     # Local environment variables (not committed)
|-- app/
|   |-- config/              # Shared services such as Nodemailer
|   |-- controller/          # Admin and web request handlers
|   |-- middleware/          # Authentication/token middleware
|   |-- models/              # Mongoose schemas
|   `-- routes/              # Admin and web route modules
`-- uploads/                 # Uploaded images and generated files
```

## File Uploads

Uploaded files are stored in folders under `server/uploads/`:

- `category`
- `subcategory`
- `subsubcategory`
- `product`
- `slider`
- `admin`

The folders are excluded by the server `.gitignore`. Multer is used for
multipart image uploads.

## Security Notes

- Do not commit `.env` or real API keys.
- Use a strong, random `TOKENKEY`.
- Use a Gmail App Password for `APPPASSWORD`, not the normal account password.
- The JWT secret and payment credentials must be environment-specific.
- Set a restrictive CORS configuration before production deployment.
- Replace hard-coded configuration with production environment variables.
