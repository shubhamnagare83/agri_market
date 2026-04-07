/*
  # Agricultural Marketplace Database Schema

  ## Overview
  Complete database schema for a three-panel agricultural marketplace platform
  supporting Customers, Sellers, and Admin roles.

  ## Tables Created

  1. **users** - Core user authentication and profiles
     - id (uuid, primary key)
     - phone_number (text, unique)
     - full_name (text)
     - email (text)
     - role (enum: customer, seller, admin)
     - is_active (boolean)
     - created_at, updated_at (timestamps)

  2. **sellers** - Nursery/seller specific information
     - id (uuid, primary key)
     - user_id (uuid, foreign key to users)
     - nursery_name (text)
     - business_license (text)
     - address (text)
     - city (text)
     - state (text)
     - pincode (text)
     - latitude, longitude (numeric)
     - verification_status (enum: pending, approved, rejected)
     - is_blocked (boolean)
     - commission_percentage (numeric)
     - created_at, updated_at (timestamps)

  3. **categories** - Plant categories
     - id (uuid, primary key)
     - name (text)
     - description (text)
     - image_url (text)
     - is_active (boolean)
     - created_at (timestamp)

  4. **products** - Plant products
     - id (uuid, primary key)
     - seller_id (uuid, foreign key to sellers)
     - category_id (uuid, foreign key to categories)
     - name (text)
     - description (text)
     - images (jsonb array)
     - price (numeric)
     - stock_quantity (integer)
     - unit (text: piece, kg, dozen, etc.)
     - season (text)
     - is_active (boolean)
     - average_rating (numeric)
     - total_reviews (integer)
     - created_at, updated_at (timestamps)

  5. **cart_items** - Shopping cart
     - id (uuid, primary key)
     - user_id (uuid, foreign key to users)
     - product_id (uuid, foreign key to products)
     - quantity (integer)
     - created_at (timestamp)

  6. **orders** - Customer orders
     - id (uuid, primary key)
     - order_number (text, unique)
     - customer_id (uuid, foreign key to users)
     - seller_id (uuid, foreign key to sellers)
     - total_amount (numeric)
     - commission_amount (numeric)
     - seller_amount (numeric)
     - payment_method (enum: cod, upi)
     - payment_status (enum: pending, completed, failed)
     - order_status (enum: pending, confirmed, packed, shipped, delivered, cancelled)
     - delivery_address (jsonb)
     - notes (text)
     - created_at, updated_at (timestamps)

  7. **order_items** - Items in each order
     - id (uuid, primary key)
     - order_id (uuid, foreign key to orders)
     - product_id (uuid, foreign key to products)
     - quantity (integer)
     - price (numeric)
     - total (numeric)

  8. **reviews** - Product reviews and ratings
     - id (uuid, primary key)
     - product_id (uuid, foreign key to products)
     - user_id (uuid, foreign key to users)
     - order_id (uuid, foreign key to orders)
     - rating (integer, 1-5)
     - comment (text)
     - images (jsonb array)
     - created_at (timestamp)

  9. **seller_wallets** - Seller earnings and balance
     - id (uuid, primary key)
     - seller_id (uuid, foreign key to sellers)
     - balance (numeric)
     - total_earnings (numeric)
     - total_withdrawn (numeric)
     - updated_at (timestamp)

  10. **transactions** - Payment and payout transactions
      - id (uuid, primary key)
      - seller_id (uuid, foreign key to sellers)
      - order_id (uuid, foreign key to orders)
      - type (enum: earning, withdrawal, refund)
      - amount (numeric)
      - status (enum: pending, completed, failed)
      - upi_transaction_id (text)
      - notes (text)
      - created_at (timestamp)

  11. **complaints** - Customer complaints and reports
      - id (uuid, primary key)
      - user_id (uuid, foreign key to users)
      - order_id (uuid, foreign key to orders)
      - seller_id (uuid, foreign key to sellers)
      - subject (text)
      - description (text)
      - status (enum: open, in_progress, resolved, closed)
      - admin_notes (text)
      - created_at, updated_at (timestamps)

  12. **otp_verifications** - OTP verification for login
      - id (uuid, primary key)
      - phone_number (text)
      - otp_code (text)
      - expires_at (timestamp)
      - is_verified (boolean)
      - created_at (timestamp)

  ## Security
  - Row Level Security (RLS) enabled on all tables
  - Customers can only access their own data
  - Sellers can only access their own products and orders
  - Admin has full access
  - Proper indexes for performance
*/

-- Create enum types
CREATE TYPE user_role AS ENUM ('customer', 'seller', 'admin');
CREATE TYPE verification_status AS ENUM ('pending', 'approved', 'rejected');
CREATE TYPE payment_method AS ENUM ('cod', 'upi');
CREATE TYPE payment_status AS ENUM ('pending', 'completed', 'failed');
CREATE TYPE order_status AS ENUM ('pending', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled');
CREATE TYPE transaction_type AS ENUM ('earning', 'withdrawal', 'refund');
CREATE TYPE complaint_status AS ENUM ('open', 'in_progress', 'resolved', 'closed');

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phone_number text UNIQUE NOT NULL,
  full_name text NOT NULL,
  email text,
  role user_role DEFAULT 'customer',
  profile_image_url text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Sellers table
CREATE TABLE IF NOT EXISTS sellers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  nursery_name text NOT NULL,
  business_license text,
  address text NOT NULL,
  city text NOT NULL,
  state text NOT NULL,
  pincode text NOT NULL,
  latitude numeric,
  longitude numeric,
  verification_status verification_status DEFAULT 'pending',
  is_blocked boolean DEFAULT false,
  commission_percentage numeric DEFAULT 10,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  image_url text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id uuid REFERENCES sellers(id) ON DELETE CASCADE,
  category_id uuid REFERENCES categories(id),
  name text NOT NULL,
  description text,
  images jsonb DEFAULT '[]',
  price numeric NOT NULL CHECK (price >= 0),
  stock_quantity integer DEFAULT 0 CHECK (stock_quantity >= 0),
  unit text DEFAULT 'piece',
  season text,
  is_active boolean DEFAULT true,
  average_rating numeric DEFAULT 0 CHECK (average_rating >= 0 AND average_rating <= 5),
  total_reviews integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Cart items table
CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE,
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  quantity integer NOT NULL CHECK (quantity > 0),
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, product_id)
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text UNIQUE NOT NULL,
  customer_id uuid REFERENCES users(id),
  seller_id uuid REFERENCES sellers(id),
  total_amount numeric NOT NULL CHECK (total_amount >= 0),
  commission_amount numeric DEFAULT 0,
  seller_amount numeric DEFAULT 0,
  payment_method payment_method DEFAULT 'cod',
  payment_status payment_status DEFAULT 'pending',
  order_status order_status DEFAULT 'pending',
  delivery_address jsonb NOT NULL,
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES products(id),
  quantity integer NOT NULL CHECK (quantity > 0),
  price numeric NOT NULL CHECK (price >= 0),
  total numeric NOT NULL CHECK (total >= 0)
);

-- Reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  user_id uuid REFERENCES users(id),
  order_id uuid REFERENCES orders(id),
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text,
  images jsonb DEFAULT '[]',
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, order_id, product_id)
);

-- Seller wallets table
CREATE TABLE IF NOT EXISTS seller_wallets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id uuid UNIQUE REFERENCES sellers(id) ON DELETE CASCADE,
  balance numeric DEFAULT 0 CHECK (balance >= 0),
  total_earnings numeric DEFAULT 0 CHECK (total_earnings >= 0),
  total_withdrawn numeric DEFAULT 0 CHECK (total_withdrawn >= 0),
  updated_at timestamptz DEFAULT now()
);

-- Transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id uuid REFERENCES sellers(id),
  order_id uuid REFERENCES orders(id),
  type transaction_type NOT NULL,
  amount numeric NOT NULL,
  status payment_status DEFAULT 'pending',
  upi_transaction_id text,
  notes text,
  created_at timestamptz DEFAULT now()
);

-- Complaints table
CREATE TABLE IF NOT EXISTS complaints (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id),
  order_id uuid REFERENCES orders(id),
  seller_id uuid REFERENCES sellers(id),
  subject text NOT NULL,
  description text NOT NULL,
  status complaint_status DEFAULT 'open',
  admin_notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- OTP verifications table
CREATE TABLE IF NOT EXISTS otp_verifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phone_number text NOT NULL,
  otp_code text NOT NULL,
  expires_at timestamptz NOT NULL,
  is_verified boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone_number);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_sellers_user_id ON sellers(user_id);
CREATE INDEX IF NOT EXISTS idx_sellers_verification ON sellers(verification_status);
CREATE INDEX IF NOT EXISTS idx_products_seller ON products(seller_id);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_cart_user ON cart_items(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_customer ON orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_seller ON orders(seller_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(order_status);
CREATE INDEX IF NOT EXISTS idx_reviews_product ON reviews(product_id);
CREATE INDEX IF NOT EXISTS idx_transactions_seller ON transactions(seller_id);
CREATE INDEX IF NOT EXISTS idx_otp_phone ON otp_verifications(phone_number, expires_at);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE sellers ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE seller_wallets ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE complaints ENABLE ROW LEVEL SECURITY;
ALTER TABLE otp_verifications ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id OR EXISTS (
    SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin'
  ));

CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Admin can manage all users"
  ON users FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin'
  ));

-- RLS Policies for sellers table
CREATE POLICY "Anyone can view approved sellers"
  ON sellers FOR SELECT
  TO authenticated
  USING (verification_status = 'approved' AND is_blocked = false);

CREATE POLICY "Sellers can view own data"
  ON sellers FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Sellers can update own data"
  ON sellers FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can create seller profile"
  ON sellers FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admin can manage all sellers"
  ON sellers FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin'
  ));

-- RLS Policies for categories table
CREATE POLICY "Anyone can view active categories"
  ON categories FOR SELECT
  TO authenticated
  USING (is_active = true);

CREATE POLICY "Admin can manage categories"
  ON categories FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin'
  ));

-- RLS Policies for products table
CREATE POLICY "Anyone can view active products from approved sellers"
  ON products FOR SELECT
  TO authenticated
  USING (
    is_active = true AND 
    EXISTS (
      SELECT 1 FROM sellers 
      WHERE sellers.id = products.seller_id 
      AND sellers.verification_status = 'approved' 
      AND sellers.is_blocked = false
    )
  );

CREATE POLICY "Sellers can view own products"
  ON products FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM sellers 
      WHERE sellers.id = products.seller_id 
      AND sellers.user_id = auth.uid()
    )
  );

CREATE POLICY "Sellers can create own products"
  ON products FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM sellers 
      WHERE sellers.id = products.seller_id 
      AND sellers.user_id = auth.uid()
    )
  );

CREATE POLICY "Sellers can update own products"
  ON products FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM sellers 
      WHERE sellers.id = products.seller_id 
      AND sellers.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM sellers 
      WHERE sellers.id = products.seller_id 
      AND sellers.user_id = auth.uid()
    )
  );

CREATE POLICY "Sellers can delete own products"
  ON products FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM sellers 
      WHERE sellers.id = products.seller_id 
      AND sellers.user_id = auth.uid()
    )
  );

CREATE POLICY "Admin can manage all products"
  ON products FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin'
  ));

-- RLS Policies for cart_items table
CREATE POLICY "Users can view own cart"
  ON cart_items FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can manage own cart"
  ON cart_items FOR ALL
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- RLS Policies for orders table
CREATE POLICY "Customers can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (customer_id = auth.uid());

CREATE POLICY "Sellers can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM sellers 
      WHERE sellers.id = orders.seller_id 
      AND sellers.user_id = auth.uid()
    )
  );

CREATE POLICY "Customers can create orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (customer_id = auth.uid());

CREATE POLICY "Sellers can update order status"
  ON orders FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM sellers 
      WHERE sellers.id = orders.seller_id 
      AND sellers.user_id = auth.uid()
    )
  );

CREATE POLICY "Admin can manage all orders"
  ON orders FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin'
  ));

-- RLS Policies for order_items table
CREATE POLICY "Users can view order items of own orders"
  ON order_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_items.order_id 
      AND (orders.customer_id = auth.uid() OR 
           EXISTS (SELECT 1 FROM sellers WHERE sellers.id = orders.seller_id AND sellers.user_id = auth.uid()))
    )
  );

CREATE POLICY "Customers can create order items"
  ON order_items FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_items.order_id 
      AND orders.customer_id = auth.uid()
    )
  );

-- RLS Policies for reviews table
CREATE POLICY "Anyone can view reviews"
  ON reviews FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create reviews for own orders"
  ON reviews FOR INSERT
  TO authenticated
  WITH CHECK (
    user_id = auth.uid() AND
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = reviews.order_id 
      AND orders.customer_id = auth.uid()
      AND orders.order_status = 'delivered'
    )
  );

CREATE POLICY "Users can update own reviews"
  ON reviews FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- RLS Policies for seller_wallets table
CREATE POLICY "Sellers can view own wallet"
  ON seller_wallets FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM sellers 
      WHERE sellers.id = seller_wallets.seller_id 
      AND sellers.user_id = auth.uid()
    )
  );

CREATE POLICY "Admin can view all wallets"
  ON seller_wallets FOR SELECT
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin'
  ));

-- RLS Policies for transactions table
CREATE POLICY "Sellers can view own transactions"
  ON transactions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM sellers 
      WHERE sellers.id = transactions.seller_id 
      AND sellers.user_id = auth.uid()
    )
  );

CREATE POLICY "Admin can manage all transactions"
  ON transactions FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin'
  ));

-- RLS Policies for complaints table
CREATE POLICY "Users can view own complaints"
  ON complaints FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Sellers can view complaints against them"
  ON complaints FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM sellers 
      WHERE sellers.id = complaints.seller_id 
      AND sellers.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create complaints"
  ON complaints FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admin can manage all complaints"
  ON complaints FOR ALL
  TO authenticated
  USING (EXISTS (
    SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin'
  ));

-- RLS Policies for otp_verifications table (public access needed for login)
CREATE POLICY "Anyone can create OTP"
  ON otp_verifications FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can verify OTP"
  ON otp_verifications FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can update OTP verification status"
  ON otp_verifications FOR UPDATE
  TO anon, authenticated
  USING (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_sellers_updated_at BEFORE UPDATE ON sellers
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_complaints_updated_at BEFORE UPDATE ON complaints
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_seller_wallets_updated_at BEFORE UPDATE ON seller_wallets
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert default admin user
INSERT INTO users (phone_number, full_name, email, role)
VALUES ('9999999999', 'Admin User', 'admin@agrimarket.com', 'admin')
ON CONFLICT (phone_number) DO NOTHING;

-- Insert sample categories
INSERT INTO categories (name, description, is_active) VALUES
  ('Vegetable Plants', 'All types of vegetable seedlings and plants', true),
  ('Fruit Plants', 'Fruit trees and fruit-bearing plants', true),
  ('Flower Plants', 'Decorative flowering plants', true),
  ('Medicinal Plants', 'Plants with medicinal properties', true),
  ('Seeds', 'Agricultural seeds and plant seeds', true),
  ('Fertilizers', 'Organic and chemical fertilizers', true)
ON CONFLICT DO NOTHING;