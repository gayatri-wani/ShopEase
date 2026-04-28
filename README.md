# 🛍 ShopEase — Full-Stack E-Commerce Platform

## 📌 Project Overview

ShopEase is a complete full-stack e-commerce application built from scratch. It features a **React frontend**, a **Spring Boot REST API**, a **MySQL database**, and a dedicated **Python analytics dashboard** powered by real data science algorithms. The project demonstrates end-to-end software development — from UI/UX design to backend architecture, database management, and data analytics.

> Built as an academic project to demonstrate full-stack development, REST API design, and applied data science on real e-commerce data.

---

## ✨ Features

### 🛒 Customer Side
| Feature | Description |
|---|---|
| **Login / Register** | Open login — any username and password accepted; new users auto-saved to MySQL |
| **Product Catalog** | 98 real products across 5 categories with images hosted on Google Drive |
| **Search & Filter** | Live search + sort by Price (Low→High / High→Low), Top Rated, Most Popular |
| **Star Ratings** | Customers can rate products 1–5 stars with optional written reviews |
| **Shopping Cart** | Add, remove, update quantity — cart persists across pages |
| **Checkout** | Full delivery form with 4 payment methods — UPI (GPay/PhonePe/Paytm), Card, Net Banking, COD |
| **Order Confirmation** | Unique order ID generated and saved to database on every order |

### 🔐 Admin Panel
| Feature | Description |
|---|---|
| **Dashboard Overview** | Live KPI cards — active products, removed products, users, cart value, categories |
| **Product Management** | Add, remove, restore products — all changes reflected in real time |
| **Edit Product Price** | Admin can change any product's price — updates instantly for customers and saves to DB |
| **User Management** | View all users, add new users, activate/deactivate accounts |
| **Generate Analytics** | One-click button opens the full Python analytics dashboard |

### 📊 Analytics Dashboard
| Chart / Algorithm | Technique |
|---|---|
| **Category Revenue** | Frequency Analysis |
| **Revenue Share** | Statistical Distribution (Donut) |
| **Units Sold** | Volume Analysis |
| **Revenue Trend** | Time Series + 7-Day Moving Average |
| **Top Cities** | Geographic Clustering |
| **State-wise Sales** | Regional Distribution |
| **Payment Breakdown** | Distribution Analysis |
| **Market Basket** | Apriori Co-occurrence Algorithm |
| **Price Sensitivity** | Price Elasticity Proxy |

---

## 🧰 Tech Stack

### Frontend
- **React 18** — Component-based UI with hooks
- **Vite** — Lightning-fast dev server and build tool
- **Chart.js** — Interactive charts in the admin panel
- **CSS-in-JS** — Custom design system with CSS variables (no external UI library)

### Backend
- **Spring Boot 3.2** — REST API with MVC architecture
- **Spring Data JPA + Hibernate** — ORM for MySQL
- **MySQL 8** — Relational database (`shopease_db`)
- **Lombok** — Reduces boilerplate code
- **Maven** — Dependency management and build

### Analytics
- **Python 3.11** — Core analytics engine
- **Streamlit** — Interactive web dashboard
- **Plotly** — Power BI-style interactive charts
- **Pandas** — Data manipulation and aggregation
- **NumPy / SciPy** — Statistical computations
- **Scikit-learn** — RFM scoring and segmentation

### Database Schema
```
shopease_db
├── users       (id, username, password, email, role, status, joined_date)
├── products    (id, name, price, category, image_path, status)
└── orders      (id, order_id, customer_name, email, phone, address,
                 city, state, pincode, payment_method, total_amount,
                 status, ordered_at, items)
```

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Browser (Client)                      │
│                                                         │
│   ┌──────────────────┐      ┌───────────────────────┐  │
│   │  React Frontend  │      │  Streamlit Analytics  │  │
│   │  localhost:5173  │      │   localhost:8501      │  │
│   └────────┬─────────┘      └───────────┬───────────┘  │
│            │ REST API calls             │ Direct DB     │
└────────────┼────────────────────────────┼──────────────┘
             │                            │
   ┌─────────▼──────────┐      ┌─────────▼──────────┐
   │  Spring Boot API   │      │    Python / Pandas  │
   │   localhost:8080   │      │   Data Science      │
   └─────────┬──────────┘      └─────────────────────┘
             │ JPA / Hibernate
   ┌─────────▼──────────┐
   │   MySQL Database   │
   │    shopease_db     │
   └────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Maven 3.8+
- Node.js 18+ and npm
- MySQL 8.0
- Python 3.11+

---

### 1️⃣ Database Setup

Open **MySQL Workbench** and run:
```sql
CREATE DATABASE shopease_db;
```

---

### 2️⃣ Backend Setup (Spring Boot)

```bash
# Navigate to backend folder
cd shopease-backend

# Update your MySQL password in:
# src/main/resources/application.properties
# spring.datasource.password=YOUR_PASSWORD

# Run the backend
mvn spring-boot:run
```

> ✅ On first run, the backend **automatically creates all tables** and **seeds 98 products + 5 users** into MySQL.

Backend starts at → `http://localhost:8080`

---

### 3️⃣ Frontend Setup (React)

```bash
# Navigate to frontend folder
cd shopease

# Install dependencies
npm install

# Start dev server
npm run dev
```

Frontend starts at → `http://localhost:5173`

---

### 4️⃣ Analytics Setup (Python)

```bash
# Navigate to analytics folder
cd shopease-analytics

# Install Python dependencies
pip install -r requirements.txt

# Update MySQL password in db.py (line 9)
# "password": "YOUR_PASSWORD"

# Run the dashboard
python -m streamlit run app.py
```

Analytics dashboard at → `http://localhost:8501`

---

### 5️⃣ Login Credentials

| Role | Username | Password |
|---|---|---|
| 👤 Customer | `user` | `user123` |
| 🔐 Admin | `admin` | `admin123` |
| ✨ Any | Type anything | Type anything |

> Any username + password combination is accepted. New users are auto-registered in the database.

---

## 📊 Analytics & Data Science

The analytics module (`shopease-analytics/`) runs independently and connects directly to `shopease_db`. It implements the following data science techniques:

### 1. Frequency Analysis
Groups all order items by product category and computes total revenue, units sold, and order count per category. Identifies which categories (Women's Clothing, Men's Clothing, Kids, Footwear, Accessories) drive the most business.

### 2. Time Series Analysis with Moving Average
Plots daily revenue as a time series. Applies a **7-day rolling window** to compute a moving average that smooths out noise and reveals the true revenue trend direction — growing, flat, or declining.

### 3. Geographic Clustering
Aggregates all orders by city and state. Ranks locations by total revenue and order volume. Helps identify the strongest geographic markets for targeted delivery and marketing.

### 4. Market Basket Analysis (Apriori Algorithm)
A classic Big Data recommendation algorithm. For every order with multiple items, it generates all product pairs and counts their **co-occurrence** across all orders. Pairs exceeding a minimum support threshold are flagged as "frequently bought together" — the foundation of Amazon's "Customers also bought" feature.

### 5. Payment Distribution Analysis
Analyses the frequency and revenue share of each payment method (UPI, Card, Net Banking, COD). Identifies customer payment preferences to optimize the checkout experience.

### 6. Price Elasticity Proxy
Plots average price vs units sold per category. Acts as a proxy for price sensitivity — categories with high prices but low unit volume indicate price-elastic demand.

---

## 📁 Project Structure

```
ShopEase/
│
├── shopease/                          # React Frontend (Vite)
│   ├── public/
│   │   └── images/                   # 98 product images
│   └── src/
│       └── App.jsx                   # Single-component React app (~1100 lines)
│
├── shopease-backend/                  # Spring Boot Backend
│   ├── pom.xml
│   └── src/main/java/com/shopease/
│       ├── ShopEaseApplication.java
│       ├── config/
│       │   ├── CorsConfig.java       # CORS for React frontend
│       │   └── DataSeeder.java       # Auto-seeds DB on startup
│       ├── controller/
│       │   ├── AuthController.java   # Login endpoint
│       │   ├── ProductController.java
│       │   ├── UserController.java
│       │   ├── OrderController.java
│       │   └── DashboardController.java
│       ├── model/
│       │   ├── User.java
│       │   ├── Product.java
│       │   └── Order.java
│       └── repository/
│           ├── UserRepository.java
│           ├── ProductRepository.java
│           └── OrderRepository.java
│
└── shopease-analytics/                # Python Analytics
    ├── app.py                        # Streamlit dashboard UI
    ├── db.py                         # MySQL connection + data fetching
    ├── analysis.py                   # Data science algorithms
    ├── charts.py                     # Plotly chart builders (17 charts)
    └── requirements.txt
```

---

## 🔌 REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/login` | Login / auto-register user |
| `GET` | `/api/products` | Get all active products |
| `GET` | `/api/products/all` | Get all products (admin) |
| `POST` | `/api/products` | Add new product |
| `PUT` | `/api/products/{id}/price` | Update product price |
| `PUT` | `/api/products/{id}/status` | Activate / deactivate product |
| `GET` | `/api/users` | Get all users |
| `POST` | `/api/users` | Add new user |
| `PUT` | `/api/users/{id}/status` | Activate / deactivate user |
| `POST` | `/api/orders` | Place a new order |
| `GET` | `/api/orders` | Get all orders |
| `GET` | `/api/dashboard/stats` | Get admin dashboard KPIs |

---

## 🎨 Design Highlights

- **No external UI library used** — entire design built with custom CSS variables
- **Playfair Display + DM Sans** typography pairing for premium feel
- **Gold (`#C9A84C`) + Dark (`#1C1C1E`)** color palette throughout
- Fully responsive product grid with hover effects
- Smooth cart drawer animation
- Toast notification system
- Modal confirmation dialogs for destructive actions

---

## 👩‍💻 Developer

**Gayatri**
- 🎓 Computer Science Student
- 💼 Full-Stack Developer
- 📧 Open to internship and job opportunities

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**If you found this project useful, please consider giving it a ⭐ star!**

*Built with ❤️ using React · Spring Boot · MySQL · Python*

</div>
