# LIBASÉ — Wear Your Culture

Premium Pakistani luxury fashion brand from Faisalabad. Streetwear, gym wear, oversized fits, tracksuits & polos crafted with heritage.

## Project Structure

```
Libase/
├── frontend/          # React + Vite + TailwindCSS
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/    # Navbar, Footer, Layout, CartDrawer, SearchModal
│   │   │   └── ui/        # ProductCard, SectionHeading, Toast
│   │   ├── pages/
│   │   │   ├── admin/     # Dashboard, ProductsManager, OrdersManager, etc.
│   │   │   ├── Home.jsx, Shop.jsx, Cart.jsx, Checkout.jsx, ...
│   │   │   └── ...
│   │   ├── store/         # Zustand stores (cart, wishlist, UI, admin auth)
│   │   ├── data/          # Static product data
│   │   ├── assets/        # Images & SVGs
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── public/
│   ├── index.html
│   ├── vite.config.js
│   ├── eslint.config.js
│   └── package.json
│
├── backend/           # Node.js + Express + MySQL
│   ├── config/
│   │   └── db.js          # MySQL/Sequelize connection
│   ├── models/
│   │   ├── index.js       # Model associations
│   │   ├── Product.js, Order.js, Coupon.js, Review.js, BargainOffer.js
│   │   └── ...
│   ├── routes/
│   │   ├── products.js, orders.js, coupons.js, reviews.js, bargain.js, admin.js
│   │   └── ...
│   ├── index.js           # Express server entry point
│   ├── .env               # MySQL credentials (update before running)
│   └── package.json
│
├── .gitignore
├── package.json           # Root scripts (run both frontend & backend)
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- MySQL Server (via MySQL Workbench or standalone)

### Database Setup

1. Open **MySQL Workbench** and connect to your MySQL server
2. Create the database:
   ```sql
   CREATE DATABASE libase;
   ```
3. Update `backend/.env` with your MySQL credentials:
   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_NAME=libase
   DB_USER=root
   DB_PASS=your_password_here
   ```
4. Tables are auto-created on first server start (via Sequelize sync)

### Installation

```bash
# Install all dependencies (frontend + backend)
npm run install:all

# Or install individually
cd frontend && npm install
cd ../backend && npm install
```

### Development

```bash
# Run both frontend & backend concurrently
npm run dev

# Run frontend only (Vite dev server on port 5173)
npm run dev:frontend

# Run backend only (Express server on port 5000)
npm run dev:backend
```

### Build

```bash
# Build frontend for production
npm run build
```

## Tech Stack

### Frontend
- **React 19** with React Compiler
- **Vite 8** for blazing-fast dev & build
- **TailwindCSS 4** for styling
- **Zustand** for state management
- **React Router DOM** for routing
- **Framer Motion** & **GSAP** for animations
- **Swiper** for carousels
- **Lucide React** for icons

### Backend
- **Express 5** REST API
- **MySQL** with **Sequelize** ORM
- **dotenv** for environment configuration
- **CORS** enabled for cross-origin requests
