# Agricultural Marketplace - Complete System Architecture

## Table of Contents
1. [System Overview](#system-overview)
2. [Technology Stack](#technology-stack)
3. [Database Schema](#database-schema)
4. [Authentication Flow](#authentication-flow)
5. [API Endpoints](#api-endpoints)
6. [User Panels](#user-panels)
7. [Security & Access Control](#security--access-control)
8. [Future AI Features](#future-ai-features)

---

## System Overview

This is a complete three-panel marketplace application for agricultural products, connecting farmers (customers) with nursery owners (sellers) through a centralized admin-managed platform.

### Architecture Diagram (Text)

```
┌─────────────────────────────────────────────────────────────┐
│                      CLIENT LAYER                            │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Customer   │  │    Seller    │  │    Admin     │      │
│  │    Panel     │  │    Panel     │  │    Panel     │      │
│  │  (Farmers)   │  │  (Nurseries) │  │  (Platform)  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│         │                  │                  │              │
│         └──────────────────┴──────────────────┘              │
│                            │                                 │
└────────────────────────────┼─────────────────────────────────┘
                             │
┌────────────────────────────┼─────────────────────────────────┐
│                   AUTHENTICATION LAYER                       │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐                    ┌──────────────┐       │
│  │   Send OTP   │ ─────────────────► │  Verify OTP  │       │
│  │   Function   │                    │   Function   │       │
│  └──────────────┘                    └──────────────┘       │
│         │                                    │               │
│         └────────────────┬───────────────────┘               │
└──────────────────────────┼─────────────────────────────────┘
                           │
┌──────────────────────────┼─────────────────────────────────┐
│                    BUSINESS LOGIC LAYER                     │
├─────────────────────────────────────────────────────────────┤
│  Products │ Cart │ Orders │ Payments │ Reviews │ Wallet    │
└─────────────────────────────────────────────────────────────┘
                           │
┌──────────────────────────┼─────────────────────────────────┐
│                     DATA LAYER                              │
├─────────────────────────────────────────────────────────────┤
│                    SUPABASE POSTGRES                        │
│  - Users             - Products         - Wallets           │
│  - Sellers           - Orders           - Transactions      │
│  - Categories        - Reviews          - Complaints        │
│  - Cart Items        - Order Items      - OTP Verifications │
└─────────────────────────────────────────────────────────────┘
```

---

## Technology Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **State Management**: React Context API

### Backend
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Custom OTP-based (Edge Functions)
- **Edge Functions**: Deno Runtime
- **API**: Supabase Client SDK

### Deployment Ready For
- **Web**: Vercel, Netlify, AWS Amplify
- **Database**: Supabase Cloud (already provisioned)
- **Functions**: Supabase Edge Functions (deployed)

### Future Mobile App
- **Framework**: Flutter
- **Platform**: Android & iOS
- **API**: Same Supabase backend

---

## Database Schema

### Core Tables

#### 1. users
Stores all user accounts (customers, sellers, admins)
```sql
- id (uuid, primary key)
- phone_number (text, unique) - 10-digit mobile
- full_name (text)
- email (text, optional)
- role (enum: customer, seller, admin)
- profile_image_url (text, optional)
- is_active (boolean)
- created_at, updated_at (timestamps)
```

#### 2. sellers
Nursery/seller specific information
```sql
- id (uuid, primary key)
- user_id (uuid, foreign key)
- nursery_name (text)
- business_license (text, optional)
- address, city, state, pincode (text)
- latitude, longitude (numeric, optional)
- verification_status (enum: pending, approved, rejected)
- is_blocked (boolean)
- commission_percentage (numeric, default 10%)
- created_at, updated_at (timestamps)
```

#### 3. categories
Product categories
```sql
- id (uuid, primary key)
- name (text) - e.g., "Vegetable Plants", "Fruit Plants"
- description (text, optional)
- image_url (text, optional)
- is_active (boolean)
- created_at (timestamp)
```

#### 4. products
Plant products listed by sellers
```sql
- id (uuid, primary key)
- seller_id (uuid, foreign key)
- category_id (uuid, foreign key)
- name (text) - e.g., "Tomato Plant", "Mango Sapling"
- description (text)
- images (jsonb array of URLs)
- price (numeric)
- stock_quantity (integer)
- unit (text: piece, kg, dozen, pack)
- season (text, optional)
- is_active (boolean)
- average_rating (numeric, 0-5)
- total_reviews (integer)
- created_at, updated_at (timestamps)
```

#### 5. cart_items
Shopping cart for customers
```sql
- id (uuid, primary key)
- user_id (uuid, foreign key)
- product_id (uuid, foreign key)
- quantity (integer)
- created_at (timestamp)
- UNIQUE(user_id, product_id)
```

#### 6. orders
Customer orders
```sql
- id (uuid, primary key)
- order_number (text, unique) - Format: ORD{timestamp}{random}
- customer_id (uuid, foreign key)
- seller_id (uuid, foreign key)
- total_amount (numeric)
- commission_amount (numeric) - Platform's earning
- seller_amount (numeric) - Seller's earning after commission
- payment_method (enum: cod, upi)
- payment_status (enum: pending, completed, failed)
- order_status (enum: pending, confirmed, packed, shipped, delivered, cancelled)
- delivery_address (jsonb) - Full address object
- notes (text, optional)
- created_at, updated_at (timestamps)
```

#### 7. order_items
Items in each order
```sql
- id (uuid, primary key)
- order_id (uuid, foreign key)
- product_id (uuid, foreign key)
- quantity (integer)
- price (numeric) - Price at time of order
- total (numeric) - quantity × price
```

#### 8. reviews
Product ratings and reviews
```sql
- id (uuid, primary key)
- product_id (uuid, foreign key)
- user_id (uuid, foreign key)
- order_id (uuid, foreign key)
- rating (integer, 1-5)
- comment (text, optional)
- images (jsonb array, optional)
- created_at (timestamp)
- UNIQUE(user_id, order_id, product_id)
```

#### 9. seller_wallets
Seller earnings and balance
```sql
- id (uuid, primary key)
- seller_id (uuid, unique, foreign key)
- balance (numeric) - Available balance
- total_earnings (numeric) - Lifetime earnings
- total_withdrawn (numeric) - Total withdrawals
- updated_at (timestamp)
```

#### 10. transactions
Payment and payout records
```sql
- id (uuid, primary key)
- seller_id (uuid, foreign key)
- order_id (uuid, foreign key, optional)
- type (enum: earning, withdrawal, refund)
- amount (numeric)
- status (enum: pending, completed, failed)
- upi_transaction_id (text, optional)
- notes (text)
- created_at (timestamp)
```

#### 11. complaints
Customer complaints and reports
```sql
- id (uuid, primary key)
- user_id (uuid, foreign key)
- order_id (uuid, foreign key, optional)
- seller_id (uuid, foreign key, optional)
- subject (text)
- description (text)
- status (enum: open, in_progress, resolved, closed)
- admin_notes (text, optional)
- created_at, updated_at (timestamps)
```

#### 12. otp_verifications
OTP codes for login
```sql
- id (uuid, primary key)
- phone_number (text)
- otp_code (text) - 6-digit code
- expires_at (timestamp) - Valid for 10 minutes
- is_verified (boolean)
- created_at (timestamp)
```

---

## Authentication Flow

### OTP-Based Login System

```
Step 1: User enters phone number
   │
   ▼
Step 2: System sends OTP via Edge Function
   │    (In demo, OTP is displayed on screen)
   ▼
Step 3: User enters OTP
   │
   ▼
Step 4: System verifies OTP
   │
   ├─► If existing user: Generate JWT token, login
   │
   └─► If new user: Prompt for full name
           │
           ▼
       Create user account → Generate JWT → Login
```

### Edge Functions

#### 1. send-otp
**Endpoint**: `{SUPABASE_URL}/functions/v1/send-otp`

**Request**:
```json
{
  "phone_number": "9876543210"
}
```

**Response**:
```json
{
  "success": true,
  "message": "OTP sent successfully",
  "otp": "123456"
}
```

#### 2. verify-otp
**Endpoint**: `{SUPABASE_URL}/functions/v1/verify-otp`

**Request**:
```json
{
  "phone_number": "9876543210",
  "otp_code": "123456",
  "full_name": "John Doe" // Required for new users
}
```

**Response**:
```json
{
  "success": true,
  "token": "eyJhbGc...",
  "user": {
    "id": "uuid",
    "phone_number": "9876543210",
    "full_name": "John Doe",
    "role": "customer",
    "email": null,
    "profile_image_url": null
  }
}
```

---

## API Endpoints

### Database Operations (via Supabase Client)

All database operations use Supabase's client SDK with Row Level Security (RLS) policies.

#### Products
```typescript
// Get all active products
supabase.from('products').select('*').eq('is_active', true)

// Get product by ID
supabase.from('products').select('*').eq('id', productId).single()

// Search products
supabase.from('products').select('*')
  .ilike('name', `%${searchTerm}%`)
  .eq('is_active', true)

// Filter by category
supabase.from('products').select('*')
  .eq('category_id', categoryId)
  .eq('is_active', true)
```

#### Cart
```typescript
// Get cart items
supabase.from('cart_items').select('*, products(*)')
  .eq('user_id', userId)

// Add to cart
supabase.from('cart_items').insert({
  user_id: userId,
  product_id: productId,
  quantity: 1
})

// Update quantity
supabase.from('cart_items').update({ quantity: newQuantity })
  .eq('id', cartItemId)

// Remove from cart
supabase.from('cart_items').delete().eq('id', cartItemId)
```

#### Orders
```typescript
// Create order
supabase.from('orders').insert({
  order_number: orderNumber,
  customer_id: customerId,
  seller_id: sellerId,
  total_amount: total,
  commission_amount: commission,
  seller_amount: sellerEarning,
  payment_method: 'cod' | 'upi',
  delivery_address: addressObject
})

// Get customer orders
supabase.from('orders').select('*')
  .eq('customer_id', userId)
  .order('created_at', { ascending: false })

// Get seller orders
supabase.from('orders').select('*')
  .eq('seller_id', sellerId)
  .order('created_at', { ascending: false })

// Update order status (seller only)
supabase.from('orders').update({ order_status: newStatus })
  .eq('id', orderId)
```

#### Reviews
```typescript
// Get product reviews
supabase.from('reviews').select('*')
  .eq('product_id', productId)

// Submit review
supabase.from('reviews').insert({
  product_id: productId,
  user_id: userId,
  order_id: orderId,
  rating: rating,
  comment: comment
})
```

---

## User Panels

### 1. CUSTOMER PANEL (Farmers)

**Features**:
- ✅ Browse products by category
- ✅ Search products by name
- ✅ View product details (images, price, ratings, stock)
- ✅ Add products to cart
- ✅ View and manage cart
- ✅ Checkout with delivery address
- ✅ Choose payment method (COD/UPI)
- ✅ View order history
- ✅ Track order status
- ✅ Submit ratings and reviews
- ✅ Profile management

**User Flow**:
```
Login → Browse Products → Add to Cart → Checkout →
Enter Address → Select Payment → Place Order → Track Order
```

### 2. SELLER PANEL (Nursery Owners)

**Features**:
- ✅ Register nursery with business details
- ✅ Wait for admin verification
- ✅ Add new products with images
- ✅ Edit existing products
- ✅ Manage stock and pricing
- ✅ View incoming orders
- ✅ Update order status (confirm, pack, ship, deliver)
- ✅ View earnings dashboard
- ✅ Check wallet balance
- ✅ View transaction history
- ✅ Manage nursery profile

**User Flow**:
```
Login → Register Nursery → Wait for Approval →
Add Products → Receive Orders → Update Status → View Earnings
```

### 3. ADMIN PANEL (Platform Management)

**Features**:
- ✅ Dashboard with analytics
  - Total customers, sellers, products, orders
  - Platform revenue (commission)
  - Pending verifications
- ✅ Approve/reject seller registrations
- ✅ Block/unblock sellers
- ✅ View all products
- ✅ Activate/deactivate products
- ✅ View all orders
- ✅ Filter orders by status
- ✅ Manage complaints and reports
- ✅ Update complaint status
- ✅ Set commission percentages

**User Flow**:
```
Login → View Dashboard → Manage Sellers →
Approve Registrations → Monitor Products → Handle Complaints
```

---

## Security & Access Control

### Row Level Security (RLS) Policies

All tables have RLS enabled with specific policies:

#### Users Table
- Users can view and update their own profile
- Admins can view and manage all users

#### Products Table
- Anyone can view active products from approved sellers
- Sellers can manage only their own products
- Admins can manage all products

#### Orders Table
- Customers can view and create their own orders
- Sellers can view and update orders for their products
- Admins can view all orders

#### Cart Items
- Users can only access their own cart items

#### Seller Wallets
- Sellers can view only their own wallet
- Admins can view all wallets

### Authentication
- JWT tokens with 30-day expiration
- Tokens stored in localStorage
- Phone number-based authentication (OTP)
- Role-based access control (customer, seller, admin)

---

## Future AI Features

### 1. Plant Recommendation by Season
**Implementation Plan**:
```typescript
// ML Model Input: Current season, location, soil type
// ML Model Output: Recommended plants with probability scores

interface RecommendationInput {
  season: 'summer' | 'winter' | 'monsoon' | 'spring';
  location: { latitude: number; longitude: number };
  soilType?: string;
}

// API Endpoint
POST /ai/recommend-plants
// Returns: Array of products sorted by recommendation score
```

### 2. Demand Prediction
**Implementation Plan**:
```typescript
// Analyze historical order data
// Predict future demand for products

interface DemandPrediction {
  productId: string;
  predictedDemand: number;
  confidence: number;
  nextWeek: number;
  nextMonth: number;
}

// Use cases:
// - Alert sellers about high-demand products
// - Suggest stock quantities
// - Show trending products to customers
```

### 3. Price Optimization for Sellers
**Implementation Plan**:
```typescript
// Analyze market prices, demand, season
// Suggest optimal pricing

interface PriceOptimization {
  productId: string;
  currentPrice: number;
  suggestedPrice: number;
  reason: string;
  competitorAverage: number;
  demandLevel: 'low' | 'medium' | 'high';
}

// ML Features:
// - Historical price data
// - Seasonal trends
// - Competitor pricing
// - Demand signals
```

### 4. Image Recognition for Plant Identification
```typescript
// Upload plant image → Identify species → Show similar products
POST /ai/identify-plant
// Input: Image file
// Output: Plant species, confidence, matching products
```

### 5. Chatbot for Customer Support
```typescript
// Natural language support for:
// - Product queries
// - Order tracking
// - General FAQs
// Using OpenAI GPT or similar LLM
```

---

## Getting Started

### Prerequisites
1. Node.js 18+ installed
2. Supabase account with provisioned database
3. Environment variables configured

### Installation
```bash
# Install dependencies
npm install

# Configure environment variables
# Update .env with your Supabase credentials

# Run development server
npm run dev

# Build for production
npm run build
```

### Default Admin Login
- Phone: 9999999999
- Use OTP to login
- Role: admin

### Testing the Application

1. **Customer Flow**:
   - Register with any phone number
   - Browse products (may need to add products first via seller panel)
   - Add to cart and place order

2. **Seller Flow**:
   - Register as seller
   - Login as admin and approve seller
   - Login as seller and add products
   - Receive and manage orders

3. **Admin Flow**:
   - Login with admin credentials
   - View analytics dashboard
   - Approve sellers
   - Manage products and orders

---

## Folder Structure

```
project/
├── src/
│   ├── components/
│   │   ├── customer/
│   │   │   ├── CustomerDashboard.tsx
│   │   │   ├── ProductCard.tsx
│   │   │   ├── Cart.tsx
│   │   │   ├── Checkout.tsx
│   │   │   └── Orders.tsx
│   │   ├── seller/
│   │   │   ├── SellerDashboard.tsx
│   │   │   ├── SellerRegistration.tsx
│   │   │   ├── SellerProducts.tsx
│   │   │   ├── SellerOrders.tsx
│   │   │   └── SellerWallet.tsx
│   │   ├── admin/
│   │   │   ├── AdminDashboard.tsx
│   │   │   ├── AdminSellers.tsx
│   │   │   ├── AdminProducts.tsx
│   │   │   ├── AdminOrders.tsx
│   │   │   └── AdminComplaints.tsx
│   │   └── Login.tsx
│   ├── contexts/
│   │   └── AuthContext.tsx
│   ├── lib/
│   │   └── supabase.ts
│   ├── App.tsx
│   └── main.tsx
├── supabase/
│   └── functions/
│       ├── send-otp/
│       │   └── index.ts
│       └── verify-otp/
│           └── index.ts
└── ARCHITECTURE.md (this file)
```

---

## Production Deployment Checklist

- [ ] Update Supabase environment variables in .env
- [ ] Test all three panels thoroughly
- [ ] Configure real SMS gateway for OTP (replace demo OTP)
- [ ] Set up payment gateway for UPI (Razorpay/Paytm)
- [ ] Configure image upload to cloud storage (S3/Cloudinary)
- [ ] Set up monitoring and error tracking
- [ ] Configure domain and SSL certificate
- [ ] Enable email notifications for orders
- [ ] Set up backup strategy for database
- [ ] Implement rate limiting for API calls
- [ ] Add analytics tracking (Google Analytics)

---

## Support & Maintenance

For issues and questions:
1. Check database RLS policies if access is denied
2. Verify JWT token expiration
3. Check Supabase function logs for errors
4. Ensure environment variables are set correctly

---

**Built with ❤️ for Farmers and Nursery Owners**
