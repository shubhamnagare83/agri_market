import { useState } from 'react';
import { Lock, Phone, Eye, EyeOff, ShieldCheck, Store, User as UserIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

// ─── Demo accounts (work without any Supabase setup) ─────────────────────────
const DEMO_ACCOUNTS = [
  {
    phone: '9999999999',
    password: 'admin@123',
    user: {
      id: 'demo-admin-001',
      phone_number: '9999999999',
      full_name: 'Admin User',
      role: 'admin' as const,
      email: 'admin@agrimarket.com',
    },
  },
  {
    phone: '8888888888',
    password: 'seller@123',
    user: {
      id: 'demo-seller-001',
      phone_number: '8888888888',
      full_name: 'Demo Seller',
      role: 'seller' as const,
      email: 'seller@agrimarket.com',
    },
  },
  {
    phone: '7777777777',
    password: 'customer@123',
    user: {
      id: 'demo-customer-001',
      phone_number: '7777777777',
      full_name: 'Demo Customer',
      role: 'customer' as const,
      email: 'customer@agrimarket.com',
    },
  },
];

const ROLE_CARDS = [
  {
    label: 'Customer',
    phone: '7777777777',
    password: 'customer@123',
    icon: <UserIcon className="w-7 h-7" />,
    color: 'from-blue-500 to-indigo-600',
    bg: 'bg-blue-50 hover:bg-blue-100 border-blue-200',
    text: 'text-blue-700',
    desc: 'Browse & buy plants',
  },
  {
    label: 'Seller',
    phone: '8888888888',
    password: 'seller@123',
    icon: <Store className="w-7 h-7" />,
    color: 'from-emerald-500 to-green-600',
    bg: 'bg-green-50 hover:bg-green-100 border-green-200',
    text: 'text-green-700',
    desc: 'Manage your nursery shop',
  },
  {
    label: 'Admin',
    phone: '9999999999',
    password: 'admin@123',
    icon: <ShieldCheck className="w-7 h-7" />,
    color: 'from-purple-500 to-violet-600',
    bg: 'bg-purple-50 hover:bg-purple-100 border-purple-200',
    text: 'text-purple-700',
    desc: 'Manage the platform',
  },
];

export default function Login() {
  const { login } = useAuth();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const doLogin = (phoneNum: string, pass: string) => {
    setLoading(true);
    setError('');
    setTimeout(() => {
      const account = DEMO_ACCOUNTS.find(a => a.phone === phoneNum && a.password === pass);
      if (account) {
        login(account.user, `demo-token-${account.user.role}`);
      } else {
        setError('Invalid phone number or password. Use the Quick Login buttons below.');
      }
      setLoading(false);
    }, 400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length !== 10) { setError('Please enter a valid 10-digit phone number.'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    doLogin(phone, password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-700 via-emerald-800 to-green-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur rounded-2xl mb-4 border border-white/20">
            <span className="text-5xl">🌱</span>
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight">AgriMarket</h1>
          <p className="text-green-200 mt-1 text-sm">India's Plant Marketplace</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Quick Login Section */}
          <div className="bg-gray-50 p-6 border-b">
            <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Quick Login — Select Your Role</p>
            <div className="grid grid-cols-3 gap-3">
              {ROLE_CARDS.map(role => (
                <button
                  key={role.label}
                  onClick={() => doLogin(role.phone, role.password)}
                  className={`flex flex-col items-center gap-2 p-3 border rounded-2xl transition-all ${role.bg} ${role.text} group`}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${role.color} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                    {role.icon}
                  </div>
                  <span className="font-bold text-sm">{role.label}</span>
                  <span className="text-xs text-gray-500 text-center leading-tight">{role.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Manual Login */}
          <div className="p-6">
            <p className="text-center text-sm font-semibold text-gray-400 mb-5">— or login manually —</p>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm text-center">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Mobile Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Your password"
                    className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3.5 rounded-xl font-bold text-base hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            {/* Credentials hint */}
            <div className="mt-6 p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <p className="text-xs font-bold text-gray-500 text-center uppercase tracking-wider mb-3">Demo Credentials</p>
              <div className="space-y-1.5">
                {DEMO_ACCOUNTS.map(acc => (
                  <div key={acc.phone} className="flex justify-between text-xs">
                    <span className="text-gray-500 capitalize font-medium">{acc.user.role}</span>
                    <span className="text-gray-700 font-mono">{acc.phone} / {acc.password}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
