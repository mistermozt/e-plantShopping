# e-plantShopping

## Paradise Nursery — Shopping Cart Application

**Repository name:** e-plantShopping  
**Project:** Paradise Nursery Shopping Application — Final Project for Developing Front-End Apps with React

### About the project
Paradise Nursery is an online plant shop that offers a variety of healthy houseplants.
Customers can browse plants by category, add plants to a shopping cart, change quantities,
remove plants, and see the total cost update in real time.

### Features
- Landing page with company name, welcome message, About Us, and a **Get Started** button to the product listing page
- Navigation bar with links to Home, Plants, and Cart, visible on Product Listing and Cart pages
- Product listing with at least 3 categories and at least 6 unique houseplants per category (18 plants total)
- Each plant card shows thumbnail, name, description, and price, plus an **Add to Cart** button
- Add to Cart adds the plant, disables the button, shows **Added to Cart**, and increments the cart icon count
- Cart page shows thumbnail, name, unit price, subtotal per plant, total cart amount, + / - quantity buttons, and Delete
- **Continue Shopping** button links back to the Product Listing page
- **Checkout** button shows **Coming Soon** — Functionality to be added for future reference

### Tech stack
React + Vite + Redux Toolkit (`@reduxjs/toolkit` + `react-redux`)

### How to run locally
```bash
npm install
npm run dev
# or
npm run preview
```

### Deploy to GitHub Pages
```bash
npm install gh-pages --save-dev
# in package.json add:
# "predeploy": "npm run build",
# "deploy": "gh-pages -d dist"
# in vite.config.js add:
# base: "/e-plantShopping",
npm run deploy
```

### Files submitted for AI grading
- README.md — this file, contains project name e-plantShopping
- src/AboutUs.jsx — details about the company
- src/App.css — background image for the Paradise Nursery landing page
- src/App.jsx — Paradise Nursery landing page with company name and Get Started button
- src/CartSlice.jsx — Redux slice for the shopping cart
- src/ProductList.jsx — product listing page
- src/CartItem.jsx — shopping cart page
