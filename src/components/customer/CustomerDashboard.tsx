import { useState } from 'react';
import { ShoppingBag, Package, User, LogOut, Leaf, ChevronDown } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import PlantMarketplace from './PlantMarketplace';
import Orders from './Orders';
import CustomerProfile from './CustomerProfile';

type View = 'shop' | 'orders' | 'profile';

export default function CustomerDashboard() {
  const { user, logout } = useAuth();
  const [view, setView] = useState<View>('shop');
  const [avatarDropdown, setAvatarDropdown] = useState(false);

  const initials = user?.full_name
    ?.split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) ?? 'U';

  const NAV_ITEMS: { id: View; label: string; icon: JSX.Element }[] = [
    { id: 'shop', label: 'Shop', icon: <ShoppingBag className="w-4 h-4" /> },
    { id: 'orders', label: 'My Orders', icon: <Package className="w-4 h-4" /> },
    { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Top Navigation Bar ── */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">

          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center shadow">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <span className="font-black text-gray-900 text-lg hidden sm:block">
              Agri<span className="text-emerald-600">Market</span>
            </span>
          </div>

          {/* Nav Links */}
          <nav className="flex gap-1 flex-1 justify-center">
            {NAV_ITEMS.map(item => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold transition-all
                  ${view === item.id
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-200'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
              >
                {item.icon}
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Avatar Dropdown */}
          <div className="relative flex-shrink-0">
            <button
              onClick={() => setAvatarDropdown(v => !v)}
              className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors group"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-full flex items-center justify-center text-white text-xs font-black shadow">
                {initials}
              </div>
              <span className="text-sm font-semibold text-gray-700 hidden md:block max-w-[100px] truncate">
                {user?.full_name?.split(' ')[0] ?? 'User'}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-500 group-hover:text-gray-700" />
            </button>

            {avatarDropdown && (
              <>
                {/* Backdrop */}
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setAvatarDropdown(false)}
                />
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 z-40 overflow-hidden py-2">
                  {/* User Info */}
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="font-bold text-gray-900 text-sm truncate">{user?.full_name}</p>
                    <p className="text-xs text-gray-500 truncate">{user?.phone_number}</p>
                    <span className="inline-block mt-1 text-xs bg-emerald-100 text-emerald-700 font-semibold px-2 py-0.5 rounded-full capitalize">
                      {user?.role}
                    </span>
                  </div>

                  {/* Dropdown Actions */}
                  {[
                    { icon: <User className="w-4 h-4 text-emerald-600" />, label: 'View Profile', action: () => { setView('profile'); setAvatarDropdown(false); } },
                    { icon: <Package className="w-4 h-4 text-blue-500" />, label: 'My Orders', action: () => { setView('orders'); setAvatarDropdown(false); } },
                    { icon: <ShoppingBag className="w-4 h-4 text-purple-500" />, label: 'Shop Now', action: () => { setView('shop'); setAvatarDropdown(false); } },
                  ].map(item => (
                    <button
                      key={item.label}
                      onClick={item.action}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      {item.icon} {item.label}
                    </button>
                  ))}

                  <div className="border-t border-gray-100 mt-1 pt-1">
                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ── Page Content ── */}
      <main>
        {view === 'shop' && <PlantMarketplace />}

        {view === 'orders' && (
          <div className="max-w-4xl mx-auto px-4 py-8">
            <Orders />
          </div>
        )}

        {view === 'profile' && <CustomerProfile />}
      </main>
    </div>
  );
}
