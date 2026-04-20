# LUXE - Premium eCommerce Store

A modern, production-ready eCommerce platform built with Next.js, React, Tailwind CSS, and TypeScript. Features a sleek design inspired by premium brands like Nike and Zara.

## 🎯 Features

### Core Shopping Features
- **Product Catalog**: Browse 15+ premium products across 5 categories (Women, Men, Shoes, Accessories, Bags)
- **Advanced Filtering**: Filter by price range, category, and sort by price or rating
- **Real-time Search**: Instant product search with debouncing
- **Product Details**: Dedicated product pages with image gallery and related products
- **Shopping Cart**: Add/remove items, adjust quantities, persistent cart state
- **Checkout Flow**: Multi-step checkout with shipping and payment options

### User Features
- **Authentication**: Sign up, login, logout with localStorage persistence
- **User Profiles**: View and edit personal information and shipping addresses
- **Order History**: Track past orders and their status
- **Account Management**: Manage profile and preferences

### Admin Features
- **Admin Dashboard**: Access with password (default: `password`)
- **Product Inventory**: View all products with stock levels
- **Order Management**: Monitor orders and revenue
- **Analytics**: View key metrics (total orders, revenue, low stock items)

### Design & UX
- **Premium Design**: Modern, minimalist interface inspired by luxury brands
- **Responsive Layout**: Fully responsive on mobile, tablet, and desktop
- **Smooth Animations**: Hover effects and transitions throughout
- **Professional Typography**: Clean, readable fonts with proper hierarchy

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd ecommerce-store
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

4. **Run the development server**
```bash
npm run dev
```

5. **Open in browser**
Navigate to `http://localhost:3000`

## 📁 Project Structure

```
ecommerce-store/
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Home page
│   │   ├── layout.tsx               # Root layout with providers
│   │   ├── globals.css              # Global styles
│   │   ├── products/
│   │   │   └── [id]/page.tsx        # Product detail page
│   │   ├── checkout/
│   │   │   └── page.tsx             # Checkout flow
│   │   ├── account/
│   │   │   └── page.tsx             # User profile
│   │   └── auth/
│   │       ├── login/page.tsx       # Login page
│   │       └── signup/page.tsx      # Sign up page
│   ├── components/
│   │   ├── Header.tsx               # Navigation header
│   │   ├── Footer.tsx               # Footer
│   │   ├── ProductGrid.tsx          # Product listing with filters
│   │   ├── ProductCard.tsx          # Individual product card
│   │   ├── Cart.tsx                 # Shopping cart
│   │   ├── Chatbot.tsx              # Customer support chatbot
│   │   └── AdminDashboard.tsx       # Admin panel
│   ├── context/
│   │   ├── CartContext.tsx          # Cart state management
│   │   └── AuthContext.tsx          # Authentication state
│   ├── data/
│   │   └── products.ts              # Product database
│   └── types/
│       └── index.ts                 # TypeScript types
├── public/                          # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
└── .env.example                     # Environment variables template
```

## 🎨 Design System

### Color Palette
- **Primary**: Gray-900 (Dark charcoal)
- **Secondary**: Gray-600 (Medium gray)
- **Accent**: Green-600 (Success states)
- **Background**: White with Gray-50 accents

### Typography
- **Headings**: Bold, 2xl-5xl sizes
- **Body**: Regular, 14px-16px
- **Labels**: Semibold, 12px-14px

## 🔐 Authentication

### Demo Credentials
- **Email**: demo@example.com
- **Password**: any password

### Features
- Email-based signup and login
- Password validation (minimum 6 characters)
- Profile management
- Persistent sessions using localStorage

## 💳 Checkout & Payment

### Multi-Step Checkout
1. **Cart Review**: Review items before proceeding
2. **Shipping**: Enter delivery address
3. **Payment**: Select payment method and enter details
4. **Confirmation**: Order confirmation with details

### Payment Methods
- Credit/Debit Card
- PayPal
- Bank Transfer
- Cash on Delivery (COD)

### Pricing
- **Shipping**: Free on orders over Rs. 5000, Rs. 300 otherwise
- **Tax**: 17% GST applied to all orders
- **Currency**: Pakistani Rupees (Rs.)

## 🛍️ Product Categories

1. **Women's Clothing**: Dresses, tops, jackets
2. **Men's Clothing**: Shirts, jeans, formal wear
3. **Shoes**: Sneakers, casual, formal shoes
4. **Accessories**: Watches, belts, sunglasses
5. **Bags**: Handbags, backpacks, crossbody bags

## 🤖 Admin Dashboard

### Access
- Click the "🔧 Admin" button in the top-right corner
- Enter password: `password`

### Features
- View total orders and revenue
- Monitor product inventory
- Check low stock items
- Edit product information

## 📱 Responsive Design

- **Mobile** (< 640px): Single column layout, touch-optimized
- **Tablet** (640px - 1024px): Two column layout
- **Desktop** (> 1024px): Full multi-column layout

## 🔧 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📦 Dependencies

### Core
- **next**: 16.2.4 - React framework
- **react**: 19.2.4 - UI library
- **react-dom**: 19.2.4 - DOM rendering

### Styling
- **tailwindcss**: 4.x - Utility-first CSS
- **@tailwindcss/postcss**: 4.x - PostCSS plugin

### Development
- **typescript**: 5.x - Type safety
- **eslint**: 9.x - Code linting

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Environment Variables for Production
Set these in your hosting platform:
- `NEXT_PUBLIC_APP_URL`: Your production URL
- `NEXT_PUBLIC_STRIPE_KEY`: Stripe public key (if using Stripe)
- `STRIPE_SECRET_KEY`: Stripe secret key

## 🔮 Future Enhancements

- [ ] Backend API integration with Node.js/Express
- [ ] MongoDB database integration
- [ ] Stripe payment gateway integration
- [ ] Email notifications
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Inventory management system
- [ ] Order tracking with real-time updates
- [ ] Multi-language support
- [ ] Dark mode

## 📝 License

This project is open source and available under the MIT License.
