# 🌱 Agricultural Marketplace Platform

A complete three-panel marketplace application connecting farmers with nursery owners for buying and selling agricultural plants and products.

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

## 🎯 Overview

This platform enables:
- **Farmers (Customers)** to browse and purchase agricultural plants, seedlings, and nursery products
- **Nursery Owners (Sellers)** to list products, manage inventory, and fulfill orders
- **Administrators** to manage the platform, verify sellers, and monitor transactions

## ✨ Features

### 👨‍🌾 Customer Panel
- ✅ OTP-based mobile login
- ✅ Browse products by category
- ✅ Search plants by name
- ✅ View product details with images and ratings
- ✅ Add items to shopping cart
- ✅ Place orders with delivery address
- ✅ Choose payment method (Cash on Delivery / UPI)
- ✅ Track order status
- ✅ Submit ratings and reviews
- ✅ View order history
- ✅ Profile management

### 🏪 Seller Panel
- ✅ Nursery registration with verification
- ✅ Add/edit/delete products
- ✅ Upload product images
- ✅ Manage stock and pricing
- ✅ View and manage incoming orders
- ✅ Update order status (confirm, pack, ship, deliver)
- ✅ Earnings dashboard
- ✅ Wallet balance tracking
- ✅ Transaction history
- ✅ Profile management

### 👨‍💼 Admin Panel
- ✅ Analytics dashboard
  - Total customers, sellers, products, orders
  - Platform revenue (commission tracking)
  - Pending verifications
- ✅ Approve/reject seller registrations
- ✅ Block/unblock sellers
- ✅ Manage all products
- ✅ View all orders
- ✅ Handle customer complaints
- ✅ Set commission percentages

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Vite** as build tool

### Backend
- **Supabase** (PostgreSQL database)
- **Supabase Edge Functions** (Deno runtime)
- **Row Level Security (RLS)** for data protection

### Authentication
- Custom OTP-based authentication
- JWT token management
- Role-based access control

## 📋 Prerequisites

- Node.js 18 or higher
- npm or yarn
- Supabase account (already provisioned)

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Update the `.env` file with your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

You can find these values in your Supabase project dashboard under Settings > API.

### 3. Database Setup

The database schema has already been created with the following:
- 12 tables with proper relationships
- Row Level Security (RLS) policies
- Indexes for performance
- Default categories and admin user

### 4. Edge Functions

Two edge functions have been deployed:
- `send-otp` - Generates and sends OTP for login
- `verify-otp` - Verifies OTP and creates/authenticates users

### 5. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 6. Build for Production

```bash
npm run build
```

## 👥 Default Accounts

### Admin Account
- **Phone**: 9999999999
- **Role**: Admin
- Use OTP to login (OTP will be displayed on screen in demo mode)

### Testing Flow

1. **Test Customer Flow**:
   - Register with any 10-digit phone number
   - Enter the OTP shown on screen
   - Provide your name for registration
   - Browse products and place orders

2. **Test Seller Flow**:
   - Register as a new seller with different phone number
   - Complete nursery registration form
   - Login as admin and approve the seller
   - Login back as seller
   - Add products and manage orders

3. **Test Admin Flow**:
   - Login with admin phone (9999999999)
   - View dashboard analytics
   - Approve pending sellers
   - Manage products and orders
   - Handle complaints

## 📱 Mobile App (Flutter)

The same backend API can be used for a Flutter mobile application:

### Flutter Setup
```dart
// Add Supabase Flutter package
dependencies:
  supabase_flutter: ^latest_version

// Initialize
await Supabase.initialize(
  url: 'your_supabase_url',
  anonKey: 'your_anon_key',
);

// Use same endpoints for OTP, products, orders, etc.
```

## 🗂️ Project Structure

```
project/
├── src/
│   ├── components/
│   │   ├── customer/        # Customer panel components
│   │   ├── seller/          # Seller panel components
│   │   ├── admin/           # Admin panel components
│   │   └── Login.tsx        # Authentication component
│   ├── contexts/
│   │   └── AuthContext.tsx  # Authentication state management
│   ├── lib/
│   │   └── supabase.ts      # Supabase client & types
│   └── App.tsx              # Main app with routing
├── supabase/
│   └── functions/           # Edge functions
│       ├── send-otp/
│       └── verify-otp/
├── ARCHITECTURE.md          # Complete system documentation
└── README.md               # This file
```

## 📊 Database Schema

### Core Tables
- `users` - All user accounts
- `sellers` - Nursery seller profiles
- `categories` - Product categories
- `products` - Plant products
- `cart_items` - Shopping cart
- `orders` - Customer orders
- `order_items` - Order line items
- `reviews` - Product ratings
- `seller_wallets` - Seller earnings
- `transactions` - Payment records
- `complaints` - Customer complaints
- `otp_verifications` - Login OTPs

See `ARCHITECTURE.md` for complete schema details.

## 🔐 Security Features

- **Row Level Security (RLS)** on all tables
- **JWT-based authentication** with 30-day expiration
- **Role-based access control** (customer, seller, admin)
- **Secure OTP verification** (10-minute expiration)
- **Protected API endpoints** via Supabase policies

## 🚀 Future Enhancements

### AI-Powered Features

1. **Plant Recommendation Engine**
   - Season-based suggestions
   - Location-based recommendations
   - Soil type compatibility

2. **Demand Prediction**
   - Analyze historical data
   - Predict product demand
   - Alert sellers about trending items

3. **Dynamic Price Optimization**
   - Market price analysis
   - Seasonal adjustments
   - Competitor pricing insights

4. **Image Recognition**
   - Plant species identification
   - Quality assessment
   - Disease detection

5. **AI Chatbot**
   - Customer support
   - Order tracking
   - Product recommendations

### Additional Features
- SMS notifications for orders
- Email notifications
- Push notifications (mobile app)
- Multi-language support
- Seller analytics dashboard
- Customer wishlist
- Bulk order discounts
- Loyalty rewards program

## 🐛 Troubleshooting

### Common Issues

**Issue**: Cannot login
- **Solution**: Verify your phone number is 10 digits
- Check that OTP edge functions are deployed
- Ensure Supabase credentials are correct in `.env`

**Issue**: Products not showing
- **Solution**: Make sure seller is approved by admin
- Check that products are marked as active
- Verify RLS policies in Supabase

**Issue**: Orders not creating
- **Solution**: Ensure cart has items
- Verify delivery address is filled
- Check seller has approved status

**Issue**: Build errors
- **Solution**: Run `npm install` again
- Clear node_modules and reinstall
- Check Node.js version (should be 18+)

## 📞 Support

For detailed architecture and API documentation, see `ARCHITECTURE.md`.

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🙏 Acknowledgments

- Built with React, TypeScript, and Supabase
- Icons by Lucide
- Stock images from Pexels

---

**Happy Farming! 🌾**

Built with ❤️ for the agricultural community
