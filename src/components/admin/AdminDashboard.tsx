import { useState, useEffect } from 'react';
import { Users, Store, Package, DollarSign, LogOut, BarChart3, ShoppingBag, AlertCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import AdminSellers from './AdminSellers';
import AdminProducts from './AdminProducts';
import AdminOrders from './AdminOrders';
import AdminComplaints from './AdminComplaints';

type View = 'dashboard' | 'sellers' | 'products' | 'orders' | 'complaints';

interface Stats {
  totalCustomers: number;
  totalSellers: number;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  pendingSellers: number;
  activeProducts: number;
  pendingOrders: number;
}

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [view, setView] = useState<View>('dashboard');
  const [stats, setStats] = useState<Stats>({
    totalCustomers: 0,
    totalSellers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingSellers: 0,
    activeProducts: 0,
    pendingOrders: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (view === 'dashboard') {
      loadStats();
    }
  }, [view]);

  const loadStats = async () => {
    setLoading(true);
    try {
      const [
        { count: totalCustomers },
        { count: totalSellers },
        { count: totalProducts },
        { count: totalOrders },
        { data: orders },
        { count: pendingSellers },
        { count: activeProducts },
        { count: pendingOrders },
      ] = await Promise.all([
        supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', 'customer'),
        supabase.from('sellers').select('*', { count: 'exact', head: true }),
        supabase.from('products').select('*', { count: 'exact', head: true }),
        supabase.from('orders').select('*', { count: 'exact', head: true }),
        supabase.from('orders').select('commission_amount'),
        supabase.from('sellers').select('*', { count: 'exact', head: true }).eq('verification_status', 'pending'),
        supabase.from('products').select('*', { count: 'exact', head: true }).eq('is_active', true),
        supabase.from('orders').select('*', { count: 'exact', head: true }).eq('order_status', 'pending'),
      ]);

      const totalRevenue = orders?.reduce((sum, order) => sum + (order.commission_amount || 0), 0) || 0;

      setStats({
        totalCustomers: totalCustomers || 0,
        totalSellers: totalSellers || 0,
        totalProducts: totalProducts || 0,
        totalOrders: totalOrders || 0,
        totalRevenue,
        pendingSellers: pendingSellers || 0,
        activeProducts: activeProducts || 0,
        pendingOrders: pendingOrders || 0,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-green-600">Admin Panel</h1>
              <p className="text-sm text-gray-600">AgriMarket Management</p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setView('dashboard')}
                className={`px-4 py-2 rounded-lg ${view === 'dashboard' ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <BarChart3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setView('sellers')}
                className={`px-4 py-2 rounded-lg relative ${view === 'sellers' ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <Store className="w-5 h-5" />
                {stats.pendingSellers > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {stats.pendingSellers}
                  </span>
                )}
              </button>
              <button
                onClick={() => setView('products')}
                className={`px-4 py-2 rounded-lg ${view === 'products' ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <ShoppingBag className="w-5 h-5" />
              </button>
              <button
                onClick={() => setView('orders')}
                className={`px-4 py-2 rounded-lg ${view === 'orders' ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <Package className="w-5 h-5" />
              </button>
              <button
                onClick={() => setView('complaints')}
                className={`px-4 py-2 rounded-lg ${view === 'complaints' ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                <AlertCircle className="w-5 h-5" />
              </button>
              <button
                onClick={logout}
                className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {view === 'dashboard' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Dashboard Overview</h2>

            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-green-500 border-t-transparent"></div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Total Customers</p>
                        <p className="text-2xl font-bold text-blue-600">{stats.totalCustomers}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <Store className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Total Sellers</p>
                        <p className="text-2xl font-bold text-green-600">{stats.totalSellers}</p>
                        {stats.pendingSellers > 0 && (
                          <p className="text-xs text-yellow-600">{stats.pendingSellers} pending</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                        <ShoppingBag className="w-6 h-6 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Total Products</p>
                        <p className="text-2xl font-bold text-purple-600">{stats.totalProducts}</p>
                        <p className="text-xs text-gray-500">{stats.activeProducts} active</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                        <Package className="w-6 h-6 text-orange-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Total Orders</p>
                        <p className="text-2xl font-bold text-orange-600">{stats.totalOrders}</p>
                        {stats.pendingOrders > 0 && (
                          <p className="text-xs text-yellow-600">{stats.pendingOrders} pending</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-sm p-8 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100 mb-2">Platform Revenue (Commission)</p>
                      <p className="text-4xl font-bold">₹{stats.totalRevenue.toFixed(2)}</p>
                    </div>
                    <DollarSign className="w-16 h-16 text-green-200" />
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {view === 'sellers' && <AdminSellers onUpdate={loadStats} />}
        {view === 'products' && <AdminProducts />}
        {view === 'orders' && <AdminOrders />}
        {view === 'complaints' && <AdminComplaints />}
      </main>
    </div>
  );
}
