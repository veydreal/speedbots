# ⚡ Speed Bot's — Social Media Growth Service

A fully functional dark-themed social media growth service website built with Node.js, Express, and MongoDB.

---

## 📁 Project Structure

```
speedbots/
├── server.js                  # Main Express server
├── package.json
├── .env                       # Environment variables
│
├── config/
│   ├── services.js            # All service definitions & pricing
│   └── demoStore.js           # In-memory store (works without MongoDB)
│
├── models/
│   ├── User.js                # Mongoose User model
│   ├── Order.js               # Mongoose Order model
│   └── Service.js             # Mongoose Service model
│
├── routes/
│   ├── auth.js                # Login, Register, Logout
│   ├── orders.js              # Create & track orders
│   ├── services.js            # List services
│   ├── admin.js               # Admin endpoints (protected)
│   └── pages.js               # HTML page serving
│
├── middleware/
│   └── auth.js                # requireAuth, requireAdmin
│
└── public/
    ├── css/
    │   └── main.css           # Full dark UI stylesheet
    ├── js/
    │   └── main.js            # Global JS (nav, animations, auth)
    ├── index.html             # Home page
    ├── services.html          # Services listing
    ├── order.html             # Order form
    ├── login.html             # Login / Register
    ├── dashboard.html         # User dashboard
    ├── admin.html             # Admin panel
    ├── faq.html               # FAQ accordion
    ├── contact.html           # Contact form
    ├── terms.html             # Terms of Service
    └── 404.html               # 404 page
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v16+ ([nodejs.org](https://nodejs.org))
- **MongoDB** (optional — app runs in demo mode without it)

### 1. Install Dependencies

```bash
cd speedbots
npm install
```

### 2. Configure Environment

Edit `.env` with your settings:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/speedbots
SESSION_SECRET=your_secret_key_here
ADMIN_EMAIL=admin@speedbots.com
ADMIN_PASSWORD=admin123
```

### 3. Start the Server

**Development (with auto-restart):**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

### 4. Open in Browser

```
http://localhost:3000
```

---

## 🔐 Demo Credentials

| Role  | Email                   | Password  |
|-------|-------------------------|-----------|
| User  | demo@speedbots.com      | demo123   |
| Admin | admin@speedbots.com     | admin123  |

> **Note:** These are set in `config/demoStore.js`. Change them before going live!

---

## 📄 Pages

| URL            | Description                          |
|----------------|--------------------------------------|
| `/`            | Home page with hero, services, stats |
| `/services`    | Full services listing with filters   |
| `/order`       | Order form with real-time pricing    |
| `/login`       | Login / Register                     |
| `/dashboard`   | User order dashboard (auth required) |
| `/admin`       | Admin panel (admin role required)    |
| `/faq`         | FAQ accordion                        |
| `/contact`     | Contact form                         |
| `/terms`       | Terms of Service & Privacy Policy    |

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| POST   | `/api/auth/register`  | Create account       |
| POST   | `/api/auth/login`     | Login                |
| POST   | `/api/auth/logout`    | Logout               |
| GET    | `/api/auth/me`        | Get current user     |

### Orders
| Method | Endpoint                       | Description              |
|--------|--------------------------------|--------------------------|
| POST   | `/api/orders`                  | Place new order          |
| GET    | `/api/orders/my`               | Get user's orders        |
| GET    | `/api/orders/:id`              | Get order by ID          |
| POST   | `/api/orders/calculate-price`  | Calculate price          |

### Services
| Method | Endpoint                | Description              |
|--------|-------------------------|--------------------------|
| GET    | `/api/services`         | Get all services         |
| GET    | `/api/services/featured`| Get featured services    |
| GET    | `/api/services/:id`     | Get service by ID        |

### Admin (requires admin role)
| Method | Endpoint                  | Description              |
|--------|---------------------------|--------------------------|
| GET    | `/api/admin/stats`        | Dashboard stats          |
| GET    | `/api/admin/orders`       | All orders               |
| PATCH  | `/api/admin/orders/:id`   | Update order status      |
| GET    | `/api/admin/users`        | All users                |
| GET    | `/api/admin/services`     | All services             |

---

## ⚙️ How It Works

### Demo Mode (No MongoDB)
The app works fully without MongoDB using an **in-memory store** (`config/demoStore.js`). This includes:
- Pre-seeded demo user and orders
- Auto-processing simulation (orders go Pending → Processing → Completed)
- All CRUD operations in memory

> Data resets on server restart. Connect MongoDB to persist data.

### Order Processing Simulation
When an order is placed, it automatically simulates real processing:
1. **0s** — Status: `pending`
2. **5s** — Status: `processing` (10% progress)
3. **Every 8s** — Progress increases by 5–20%
4. **~60-90s** — Status: `completed` (100%)

### Pricing Formula
```
price = (quantity / 1000) * pricePerThousand
minimum = $0.99
```

---

## 🎨 Design Features

- **Dark futuristic UI** with neon purple/blue gradients
- **CSS Grid + Flexbox** responsive layout
- **Scroll-reveal animations** on all sections
- **Animated counters** on stats
- **FAQ accordion** with smooth transitions
- **Progress bars** for live order tracking
- **Toast notifications** for feedback
- **Mobile-responsive** hamburger menu
- **Page load animation** with brand loader
- **Ripple effects** on buttons

---

## 🛡️ Security Features

- Passwords hashed with **bcryptjs** (salt rounds: 10–12)
- **Session-based authentication** with express-session
- **Input validation** on all form submissions
- Route protection via **requireAuth / requireAdmin** middleware
- Passwords never returned in API responses

---

## 🔧 Connecting Real MongoDB

1. Install and start MongoDB locally, or use [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Set `MONGODB_URI` in `.env`:
   ```
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/speedbots
   ```
3. Restart the server — it will automatically use MongoDB instead of demo store

---

## 💳 Adding Real Payments

To integrate Stripe:

```bash
npm install stripe
```

Then in `routes/orders.js`, add before creating the order:

```javascript
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const paymentIntent = await stripe.paymentIntents.create({
  amount: Math.round(price * 100), // cents
  currency: 'usd',
});
// Return client_secret to frontend for Stripe Elements
```

---

## 📦 Production Deployment

```bash
# Set environment
NODE_ENV=production

# Use PM2 for process management
npm install -g pm2
pm2 start server.js --name speedbots
pm2 save
pm2 startup
```

Recommended: Add **Nginx** as a reverse proxy and use **Let's Encrypt** for SSL.

---

## 📝 License

Built for educational and commercial use. Customize freely.
