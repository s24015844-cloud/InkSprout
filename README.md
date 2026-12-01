# InkSprout Bookshop Project

InkSprout is a full-stack MERN bookstore app for browsing books, adding items to cart/wishlist, placing orders, and managing store operations as an admin.

## Features

- User signup/login/logout with JWT cookies
- Password reset and profile update flows
- Book catalog with search, filters, pagination, and reviews
- Wishlist and cart management
- Secure checkout with Stripe payment integration
- Order history and order detail pages
- Admin dashboard for books, users, orders, and reviews
- MongoDB-powered data model with Express REST API

## Tech Stack

- Frontend: React + Vite + Redux Toolkit + Material UI / Tailwind-style UI
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Auth: JWT + cookies
- Payments: Stripe
- Emails: Nodemailer

## Project Structure

```bash
backend/         # Express API, models, routes, controllers
frontend/        # React app
package.json     # Root scripts for backend + app startup
```

## Quick Start

1. Install dependencies

```bash
npm install
cd frontend && npm install
cd ..
```

2. Create environment file

Create `backend/config/config.env` and add your credentials:

```env
SMTP_USER=<your_username>
SMTP_PASS=<your_password>
STRIPE_PUBLISHABLE_KEY=<your_stripe_publishable_key>
STRIPE_SECRET_KEY=<your_stripe_secret_key>
```

3. Start MongoDB locally

4. Run the app

```bash
npm run dev
```

This starts the backend API on `http://localhost:8000`.

To run the frontend as well:

```bash
npm run project
```

Or run the frontend separately:

```bash
cd frontend
npm run dev
```

## Admin / Seed Data

Seed sample books into MongoDB:

```bash
npm run seed
```

## Default App Flow

- Customers browse and filter books, add to cart, and complete checkout.
- Admin users can manage inventory, customer records, and order statuses.
- Book reviews and ratings are stored per user and book.

## Notes

- The application is structured as a monorepo with separate frontend/backend layers.
- Frontend routes are protected by login and role checks.
- Stripe keys are required for payment flow.

## License

ISC
