import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type UserRole = 'customer' | 'seller' | 'admin';

export interface User {
  id: string;
  phone_number: string;
  full_name: string;
  email?: string;
  role: UserRole;
  profile_image_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Seller {
  id: string;
  user_id: string;
  nursery_name: string;
  business_license?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  latitude?: number;
  longitude?: number;
  verification_status: 'pending' | 'approved' | 'rejected';
  is_blocked: boolean;
  commission_percentage: number;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  image_url?: string;
  is_active: boolean;
  created_at: string;
}

export interface Product {
  id: string;
  seller_id: string;
  category_id: string;
  name: string;
  description?: string;
  images: string[];
  price: number;
  stock_quantity: number;
  unit: string;
  season?: string;
  is_active: boolean;
  average_rating: number;
  total_reviews: number;
  planting_instructions?: string;
  precautions?: string;
  light_requirement?: string;
  water_requirement?: string;
  created_at: string;
  updated_at: string;
}

export interface CartItem {
  id: string;
  user_id: string;
  product_id: string;
  quantity: number;
  created_at: string;
  products?: Product;
}

export interface Order {
  id: string;
  order_number: string;
  customer_id: string;
  seller_id: string;
  total_amount: number;
  commission_amount: number;
  seller_amount: number;
  payment_method: 'cod' | 'upi';
  payment_status: 'pending' | 'completed' | 'failed';
  order_status: 'pending' | 'confirmed' | 'packed' | 'shipped' | 'delivered' | 'cancelled';
  delivery_address: {
    full_name: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Review {
  id: string;
  product_id: string;
  user_id: string;
  order_id: string;
  rating: number;
  comment?: string;
  images: string[];
  created_at: string;
}
