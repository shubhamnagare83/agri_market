import { useState } from 'react';
import { Package, DollarSign, ShoppingBag, LogOut, User, Store, ChevronLeft, BarChart3, Home } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import SellerProducts from './SellerProducts';
import SellerOrders from './SellerOrders';
import SellerWallet from './SellerWallet';

type View = 'home' | 'products' | 'orders' | 'wallet' | 'profile';

// Mock seller profile for demo — no DB query needed
const DEMO_SELLER = {
  id: 'demo-seller-001',
  user_id: 'demo-seller-001',
  nursery_name: 'Green Earth Nursery',
  address: '123 Farm Road',
  city: 'Pune',
  state: 'Maharashtra',
  pincode: '411001',
  verification_status: 'approved' as const,
  is_blocked: false,
  commission_percentage: 10,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

const NAV_ITEMS = [
  { key: 'home',     label: 'Dashboard',  Icon: Home },
  { key: 'products', label: 'Products',   Icon: ShoppingBag },
  { key: 'orders',   label: 'Orders',     Icon: Package },
  { key: 'wallet',   label: 'Wallet',     Icon: DollarSign },
  { key: 'profile',  label: 'Profile',    Icon: User },
] as const;

export default function SellerDashboard() {
  const { user, logout } = useAuth();
  const [view, setView] = useState<View>('home');
  const [viewStack, setViewStack] = useState<View[]>([]);

  const seller = DEMO_SELLER;

  const navigate = (to: View) => {
    setViewStack(prev => [...prev, view]);
    setView(to);
  };

  const goBack = () => {
    setViewStack(prev => {
      const stack = [...prev];
      const last = stack.pop() ?? 'home';
      setView(last);
      return stack;
    });
  };

  const canGoBack = viewStack.length > 0;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-green-700 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {canGoBack ? (
                <button onClick={goBack} className="p-2 rounded-xl hover:bg-white/20 transition-colors flex-shrink-0">
                  <ChevronLeft className="w-5 h-5" />
                </button>
              ) : (
                <div className="p-2">
                  <Store className="w-5 h-5" />
                </div>
              )}
              <div>
                <h1 className="font-black text-lg leading-tight">Seller Dashboard</h1>
                <p className="text-green-200 text-xs">{seller.nursery_name}</p>
              </div>
            </div>
            <button onClick={logout} className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 px-3 py-2 rounded-xl text-sm font-medium transition-colors">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="bg-white border-b shadow-sm sticky top-[60px] z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-1 overflow-x-auto hide-scrollbar py-2">
            {NAV_ITEMS.map(({ key, label, Icon }) => (
              <button
                key={key}
                onClick={() => navigate(key as View)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium flex-shrink-0 transition-all ${
                  view === key
                    ? 'bg-green-600 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6">

        {/* ── Home / Stats Overview ─────────────────── */}
        {view === 'home' && (
          <div className="space-y-6">
            {/* Welcome Banner */}
            <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl p-6 text-white shadow-lg">
              <p className="text-green-200 text-sm mb-1">Welcome back 👋</p>
              <h2 className="text-2xl font-black">{user?.full_name ?? 'Seller'}</h2>
              <p className="text-green-100 text-sm mt-1">{seller.nursery_name} · {seller.city}, {seller.state}</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Products', value: '12', color: 'blue', Icon: ShoppingBag },
                { label: 'Total Orders', value: '48', color: 'orange', Icon: Package },
                { label: 'Wallet Balance', value: '₹4,820', color: 'green', Icon: DollarSign },
                { label: 'Commission %', value: `${seller.commission_percentage}%`, color: 'purple', Icon: BarChart3 },
              ].map(({ label, value, color, Icon }) => (
                <div key={label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                  <div className={`w-10 h-10 rounded-xl bg-${color}-100 flex items-center justify-center mb-3`}>
                    <Icon className={`w-5 h-5 text-${color}-600`} />
                  </div>
                  <p className="text-2xl font-black text-gray-900">{value}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{label}</p>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { label: 'Manage Products', desc: 'Add, edit, remove your plant listings', Icon: ShoppingBag, to: 'products' as View, color: 'emerald' },
                { label: 'View Orders', desc: 'Track and update customer orders', Icon: Package, to: 'orders' as View, color: 'blue' },
                { label: 'Check Wallet', desc: 'View earnings and transactions', Icon: DollarSign, to: 'wallet' as View, color: 'amber' },
              ].map(({ label, desc, Icon, to, color }) => (
                <button
                  key={label}
                  onClick={() => navigate(to)}
                  className={`bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:border-${color}-300 hover:shadow-md transition-all text-left group`}
                >
                  <div className={`w-12 h-12 rounded-xl bg-${color}-100 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-6 h-6 text-${color}-600`} />
                  </div>
                  <p className="font-bold text-gray-900">{label}</p>
                  <p className="text-xs text-gray-500 mt-1">{desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {view === 'products' && <SellerProducts sellerId={seller.id} />}
        {view === 'orders'   && <SellerOrders sellerId={seller.id} />}
        {view === 'wallet'   && <SellerWallet sellerId={seller.id} />}

        {/* ── Profile ─────────────────────────────── */}
        {view === 'profile' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              {/* Banner */}
              <div className="h-24 bg-gradient-to-r from-green-600 to-emerald-500" />
              <div className="px-6 pb-6 -mt-10">
                <div className="w-20 h-20 rounded-2xl bg-green-700 flex items-center justify-center text-white text-3xl font-black shadow-lg border-4 border-white mb-4">
                  {user?.full_name?.[0]?.toUpperCase() ?? 'S'}
                </div>
                <h2 className="text-2xl font-black text-gray-900">{user?.full_name}</h2>
                <p className="text-green-600 font-semibold text-sm">Verified Seller</p>

                <div className="mt-6 space-y-4 divide-y divide-gray-100">
                  {[
                    ['Nursery Name', seller.nursery_name],
                    ['Phone Number', user?.phone_number ?? '—'],
                    ['Address', `${seller.address}, ${seller.city}`],
                    ['State', `${seller.state} – ${seller.pincode}`],
                    ['Commission Rate', `${seller.commission_percentage}%`],
                    ['Verification', seller.verification_status.charAt(0).toUpperCase() + seller.verification_status.slice(1)],
                  ].map(([label, val]) => (
                    <div key={label} className="flex justify-between py-3">
                      <span className="text-sm text-gray-500">{label}</span>
                      <span className="text-sm font-semibold text-gray-900 text-right ml-4">{val}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={logout}
                  className="mt-6 w-full flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold py-3.5 rounded-xl transition-colors border border-red-100"
                >
                  <LogOut className="w-5 h-5" /> Logout
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
