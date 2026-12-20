# VÉLORA — Fashion E-Commerce Website

A modern and elegant fashion e-commerce web application built using React and Vite. VÉLORA offers a premium online shopping experience with product browsing, shopping bag management, coupons, mock checkout, and order tracking.

## Live Website

Coming soon — deployed using Netlify.

## GitHub Repository

https://github.com/Bhumika144/VELORA

## Features

- **Fashion Storefront:** Explore a curated collection of fashion products.
- **User Authentication:** Signup and login functionality.
- **Customer Dashboard:** Access the shopping experience from one place.
- **Shopping Bag:** Add, remove, and update product quantities.
- **Coupon System:** Apply discount coupons and view savings.
- **Checkout:** Enter delivery details and choose a mock payment method.
- **Order Confirmation:** View confirmation details after placing an order.
- **My Orders:** Review previous orders and their details.
- **Responsive Design:** Designed for desktop and mobile devices.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling and responsive layouts |
| React Router DOM | Page navigation |
| React Context API | Shared application state |
| Lucide React | Icons |
| LocalStorage | Browser-based data persistence |
| Netlify | Deployment |

## Project Structure

```text
VELORA/
├── public/
│   └── icons and static assets
├── src/
│   ├── components/
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   ├── pages/
│   │   ├── Landing.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   ├── ShoppingBag.jsx
│   │   ├── Coupons.jsx
│   │   ├── Checkout.jsx
│   │   ├── Success.jsx
│   │   └── MyOrders.jsx
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Getting Started

Follow these steps to run VÉLORA locally.

### 1. Clone the repository

```bash
git clone https://github.com/Bhumika144/VELORA.git
```

### 2. Navigate to the project folder

```bash
cd VELORA
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in your browser

Visit:

```text
http://localhost:5173
```

## Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Design Approach

VÉLORA follows a modern luxury-inspired visual direction, combining elegant typography, refined neutral backgrounds, rich plum accents, and fashion-focused imagery.

The goal is to make the shopping journey visually appealing, intuitive, and effortless.

Key design priorities include:

- Consistent visual identity across pages.
- Simple and intuitive navigation.
- Clear product and pricing information.
- Smooth shopping and checkout interactions.
- Responsive layouts for different screen sizes.

## Project Limitations

VÉLORA is a frontend demonstration project.

- Authentication and application data use browser-based storage.
- Checkout and payment interactions are simulated.
- No real payment gateway is integrated.
- No real card details are collected or stored.
- Orders are stored locally in the browser.

## Future Improvements

- Backend and database integration.
- Secure authentication and account management.
- Product search, filtering, and sorting.
- Enhanced wishlist functionality.
- Real payment integration in a production environment.
- Improved accessibility and performance.

## Author

**Bhumika**

GitHub: https://github.com/Bhumika144

---

**VÉLORA — Style that speaks.**
