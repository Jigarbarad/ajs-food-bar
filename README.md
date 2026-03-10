# 🌭 AJ's Food Bar Van — Full Stack App

> Leicester's favourite street food van. Online ordering system with admin dashboard.

## Stack
- **Frontend**: React 18, React Router v6, Axios, react-hot-toast
- **Backend**: Node.js, Express, JWT Auth
- **Database**: MongoDB (Mongoose)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB running locally OR MongoDB Atlas URI

---

### 1. Clone & Install

```bash
# Backend
cd backend
cp .env.example .env       # Edit MONGO_URI + JWT_SECRET
npm install

# Frontend
cd ../frontend
cp .env.example .env       # Edit REACT_APP_API_URL if needed
npm install
```

### 2. Run

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev       # Starts on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm start         # Starts on http://localhost:3000
```

---

## 🔑 Default Admin Login

```
Email:    admin@ajsfoodbar.com
Password: admin123
```
> Change this immediately in production!

---

## 📁 Project Structure

```
ajs-food-bar/
├── backend/
│   ├── models/          # User, MenuItem, Order
│   ├── routes/          # auth, menu, orders
│   ├── middleware/       # JWT auth
│   ├── server.js
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/   # Navbar, Footer, MenuCard, ProtectedRoute
    │   ├── context/      # AuthContext, CartContext
    │   └── pages/        # Home, Menu, Cart, Checkout, Tracking, Auth, Admin
    └── public/
```

---

## ✨ Features

### Customer
- 🏠 Animated landing page with live open/closed status
- 🍔 Menu with category filters & add-to-cart
- 🛒 Cart with quantity controls
- 📦 Checkout (pickup or delivery)
- 📍 Order tracking page with live status steps
- 🔐 Login / Register
- 📋 My Orders history

### Admin (`/admin`)
- 📊 Dashboard with stats
- 📋 Orders management — update status in one click
- 🍔 Menu management — add, edit, delete, toggle availability

---

## 🌐 Deployment

### Backend (Railway / Render / Heroku)
```bash
# Set env vars:
MONGO_URI=mongodb+srv://...
JWT_SECRET=your_secret
CLIENT_URL=https://your-frontend.vercel.app
PORT=5000
```

### Frontend (Vercel / Netlify)
```bash
npm run build
# Set env var:
REACT_APP_API_URL=https://your-backend.railway.app/api
```

---

## 📞 Contact
**AJ's Food Bar Van** · De Montfort St, Leicester LE1 7LW · 07787 310384 · Opens 5:30 PM
