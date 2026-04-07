import { useState, useRef } from 'react';
import {
  User, Phone, Mail, MapPin, Edit3, Save, X, LogOut,
  Package, Star, Heart, ShoppingBag, Shield, Bell,
  Camera, ChevronRight, CheckCircle, Plus, Trash2,
  Award, TrendingUp, Gift, Settings, Lock, Eye, EyeOff,
  Home, Briefcase, Navigation
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

// ─────────────────── Types ───────────────────
interface Address {
  id: string;
  label: 'Home' | 'Work' | 'Other';
  full_name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  is_default: boolean;
}

interface Preferences {
  emailNotifications: boolean;
  smsNotifications: boolean;
  offerAlerts: boolean;
  orderUpdates: boolean;
  newsletter: boolean;
}

// ─────────────────── Mock Data ───────────────────
const MOCK_STATS = {
  totalOrders: 12,
  totalSpent: 4850,
  wishlistCount: 7,
  reviewsGiven: 5,
  loyaltyPoints: 1240,
  memberSince: '2026',
};

const MOCK_ADDRESSES: Address[] = [
  {
    id: '1',
    label: 'Home',
    full_name: 'Rahul Sharma',
    phone: '9876543210',
    address: '12, Green Valley Society, Near Central Park',
    city: 'Pune',
    state: 'Maharashtra',
    pincode: '411001',
    is_default: true,
  },
  {
    id: '2',
    label: 'Work',
    full_name: 'Rahul Sharma',
    phone: '9876543210',
    address: 'Office Tower B, IT Park, Hinjewadi Phase 2',
    city: 'Pune',
    state: 'Maharashtra',
    pincode: '411057',
    is_default: false,
  },
];

const LABEL_ICONS: Record<string, JSX.Element> = {
  Home: <Home className="w-4 h-4" />,
  Work: <Briefcase className="w-4 h-4" />,
  Other: <Navigation className="w-4 h-4" />,
};

// ─────────────────── Main Component ───────────────────
export default function CustomerProfile() {
  const { user, logout } = useAuth();

  // Profile edit state
  const [editMode, setEditMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'addresses' | 'preferences' | 'security'>('overview');
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const [profileForm, setProfileForm] = useState({
    full_name: user?.full_name ?? '',
    email: user?.email ?? '',
    phone_number: user?.phone_number ?? '',
    bio: 'Plant enthusiast 🌿 | Loves organic farming',
    city: 'Pune',
    state: 'Maharashtra',
  });

  const [addresses, setAddresses] = useState<Address[]>(MOCK_ADDRESSES);
  const [addingAddress, setAddingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState<Omit<Address, 'id' | 'is_default'>>({
    label: 'Home',
    full_name: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  const [preferences, setPreferences] = useState<Preferences>({
    emailNotifications: true,
    smsNotifications: true,
    offerAlerts: true,
    orderUpdates: true,
    newsletter: false,
  });

  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Avatar initials
  const initials = profileForm.full_name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U';

  // Handle image upload preview
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAvatarPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = () => {
    setEditMode(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleSetDefault = (id: string) => {
    setAddresses(prev => prev.map(a => ({ ...a, is_default: a.id === id })));
  };

  const handleDeleteAddress = (id: string) => {
    setAddresses(prev => prev.filter(a => a.id !== id));
  };

  const handleAddAddress = () => {
    if (!newAddress.full_name || !newAddress.address) return;
    setAddresses(prev => [
      ...prev,
      { ...newAddress, id: Date.now().toString(), is_default: prev.length === 0 },
    ]);
    setAddingAddress(false);
    setNewAddress({ label: 'Home', full_name: '', phone: '', address: '', city: '', state: '', pincode: '' });
  };

  const togglePref = (key: keyof Preferences) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // ─── TABS ───
  const TABS = [
    { id: 'overview', label: 'Overview', icon: <User className="w-4 h-4" /> },
    { id: 'addresses', label: 'Addresses', icon: <MapPin className="w-4 h-4" /> },
    { id: 'preferences', label: 'Preferences', icon: <Bell className="w-4 h-4" /> },
    { id: 'security', label: 'Security', icon: <Shield className="w-4 h-4" /> },
  ] as const;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 pb-12">
      {/* ── Success Toast ── */}
      {saveSuccess && (
        <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-2xl animate-bounce">
          <CheckCircle className="w-5 h-5" />
          <span className="font-semibold">Profile saved successfully!</span>
        </div>
      )}

      {/* ── Logout Confirm Modal ── */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <LogOut className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Logout?</h3>
            <p className="text-gray-500 mb-6 text-sm">You'll need to sign in again to access your account.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 py-3 rounded-xl border-2 border-gray-200 font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={logout}
                className="flex-1 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold transition-colors shadow-lg"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 pt-6">

        {/* ── Hero Profile Card ── */}
        <div className="relative bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 rounded-3xl shadow-2xl overflow-hidden mb-6">
          {/* Decorative blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

          <div className="relative p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div className="w-28 h-28 rounded-2xl shadow-xl overflow-hidden border-4 border-white/30 bg-gradient-to-br from-white/20 to-white/10 flex items-center justify-center">
                  {avatarPreview ? (
                    <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-5xl font-black text-white">{initials}</span>
                  )}
                </div>
                {editMode && (
                  <>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute -bottom-2 -right-2 bg-white text-emerald-600 rounded-full p-2 shadow-lg hover:scale-110 transition-transform"
                      title="Change photo"
                    >
                      <Camera className="w-4 h-4" />
                    </button>
                    <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                  </>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 text-center md:text-left">
                {editMode ? (
                  <input
                    value={profileForm.full_name}
                    onChange={e => setProfileForm(p => ({ ...p, full_name: e.target.value }))}
                    className="text-2xl font-black text-white bg-white/20 border border-white/40 rounded-xl px-4 py-2 w-full md:w-auto outline-none placeholder:text-white/60 mb-2"
                    placeholder="Your full name"
                  />
                ) : (
                  <h1 className="text-3xl font-black text-white mb-1">{profileForm.full_name || 'Customer'}</h1>
                )}
                <div className="flex flex-wrap items-center gap-2 mb-2 justify-center md:justify-start">
                  <span className="bg-white/20 backdrop-blur text-white text-xs font-semibold px-3 py-1 rounded-full capitalize">
                    👤 {user?.role ?? 'customer'} Account
                  </span>
                  <span className="bg-yellow-400/90 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full">
                    🏅 {MOCK_STATS.loyaltyPoints} Points
                  </span>
                </div>
                {editMode ? (
                  <input
                    value={profileForm.bio}
                    onChange={e => setProfileForm(p => ({ ...p, bio: e.target.value }))}
                    className="text-sm text-white/80 bg-white/10 border border-white/30 rounded-lg px-3 py-1.5 w-full outline-none"
                    placeholder="Write a short bio..."
                  />
                ) : (
                  <p className="text-white/80 text-sm">{profileForm.bio}</p>
                )}
              </div>

              {/* Edit / Save buttons */}
              <div className="flex gap-2 flex-shrink-0">
                {editMode ? (
                  <>
                    <button
                      onClick={handleSaveProfile}
                      className="flex items-center gap-2 bg-white text-emerald-700 font-bold px-5 py-2.5 rounded-xl shadow-lg hover:scale-105 transition-transform text-sm"
                    >
                      <Save className="w-4 h-4" /> Save
                    </button>
                    <button
                      onClick={() => setEditMode(false)}
                      className="flex items-center gap-1 bg-white/20 text-white font-semibold px-4 py-2.5 rounded-xl hover:bg-white/30 transition-colors text-sm"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setEditMode(true)}
                    className="flex items-center gap-2 bg-white text-emerald-700 font-bold px-5 py-2.5 rounded-xl shadow-lg hover:scale-105 transition-transform text-sm"
                  >
                    <Edit3 className="w-4 h-4" /> Edit Profile
                  </button>
                )}
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/20">
              {[
                { label: 'Orders', value: MOCK_STATS.totalOrders, icon: '📦' },
                { label: 'Spent', value: `₹${MOCK_STATS.totalSpent}`, icon: '💰' },
                { label: 'Wishlist', value: MOCK_STATS.wishlistCount, icon: '❤️' },
                { label: 'Reviews', value: MOCK_STATS.reviewsGiven, icon: '⭐' },
              ].map(stat => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl mb-0.5">{stat.icon}</div>
                  <div className="text-xl font-black text-white">{stat.value}</div>
                  <div className="text-white/70 text-xs">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Loyalty Progress Bar ── */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-yellow-500" />
              <span className="font-bold text-gray-900">Loyalty Level</span>
              <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-0.5 rounded-full">SILVER</span>
            </div>
            <span className="text-sm text-gray-500">1240 / 2000 pts to Gold</span>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full transition-all duration-1000"
              style={{ width: `${(1240 / 2000) * 100}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">Earn 760 more points to unlock Gold tier &amp; exclusive perks 🎁</p>
        </div>

        {/* ── Tab Navigation ── */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex border-b border-gray-100">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-4 text-xs md:text-sm font-semibold transition-colors
                  ${activeTab === tab.id
                    ? 'text-emerald-700 border-b-2 border-emerald-600 bg-emerald-50'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
              >
                {tab.icon}
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="p-6">

            {/* ───── OVERVIEW TAB ───── */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Contact Info */}
                <div>
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Contact Information</h3>
                  <div className="space-y-3">
                    <InfoRow
                      icon={<Phone className="w-4 h-4 text-emerald-600" />}
                      label="Phone Number"
                      editMode={editMode}
                      value={profileForm.phone_number}
                      placeholder="Enter phone number"
                      onChange={v => setProfileForm(p => ({ ...p, phone_number: v }))}
                      type="tel"
                    />
                    <InfoRow
                      icon={<Mail className="w-4 h-4 text-blue-500" />}
                      label="Email Address"
                      editMode={editMode}
                      value={profileForm.email}
                      placeholder="Enter email address"
                      onChange={v => setProfileForm(p => ({ ...p, email: v }))}
                      type="email"
                    />
                    <InfoRow
                      icon={<MapPin className="w-4 h-4 text-red-500" />}
                      label="City"
                      editMode={editMode}
                      value={profileForm.city}
                      placeholder="Your city"
                      onChange={v => setProfileForm(p => ({ ...p, city: v }))}
                    />
                    <InfoRow
                      icon={<MapPin className="w-4 h-4 text-red-400" />}
                      label="State"
                      editMode={editMode}
                      value={profileForm.state}
                      placeholder="Your state"
                      onChange={v => setProfileForm(p => ({ ...p, state: v }))}
                    />
                  </div>
                </div>

                {/* Account Details */}
                <div>
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Account Details</h3>
                  <div className="space-y-3">
                    <StaticInfoRow icon={<User className="w-4 h-4 text-purple-500" />} label="Account Type" value="Customer" badge />
                    <StaticInfoRow icon={<CheckCircle className="w-4 h-4 text-emerald-500" />} label="Account Status" value="Active" green />
                    <StaticInfoRow icon={<TrendingUp className="w-4 h-4 text-yellow-500" />} label="Member Since" value={`January ${MOCK_STATS.memberSince}`} />
                    <StaticInfoRow icon={<Gift className="w-4 h-4 text-pink-500" />} label="Loyalty Points" value={`${MOCK_STATS.loyaltyPoints} pts`} />
                    <StaticInfoRow icon={<ShoppingBag className="w-4 h-4 text-indigo-500" />} label="Total Orders" value={String(MOCK_STATS.totalOrders)} />
                  </div>
                </div>

                {/* Quick Actions */}
                <div>
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { icon: '📦', label: 'Track Orders', color: 'bg-blue-50 text-blue-700 border-blue-100' },
                      { icon: '❤️', label: 'Wishlist', color: 'bg-pink-50 text-pink-700 border-pink-100' },
                      { icon: '⭐', label: 'My Reviews', color: 'bg-yellow-50 text-yellow-700 border-yellow-100' },
                      { icon: '🎁', label: 'Redeem Points', color: 'bg-purple-50 text-purple-700 border-purple-100' },
                    ].map(action => (
                      <button
                        key={action.label}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl border font-semibold text-sm transition-all hover:scale-105 hover:shadow-md ${action.color}`}
                      >
                        <span className="text-xl">{action.icon}</span>
                        {action.label}
                        <ChevronRight className="w-4 h-4 ml-auto" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ───── ADDRESSES TAB ───── */}
            {activeTab === 'addresses' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-gray-900 text-lg">Saved Addresses</h3>
                  <button
                    onClick={() => setAddingAddress(true)}
                    className="flex items-center gap-1.5 bg-emerald-600 text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-emerald-700 transition-colors shadow"
                  >
                    <Plus className="w-4 h-4" /> Add New
                  </button>
                </div>

                {addresses.map(addr => (
                  <div key={addr.id} className={`relative rounded-2xl border-2 p-5 transition-all ${addr.is_default ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
                    {addr.is_default && (
                      <span className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">DEFAULT</span>
                    )}
                    <div className="flex items-start gap-3">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${addr.is_default ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-600'}`}>
                        {LABEL_ICONS[addr.label]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-gray-900">{addr.label}</span>
                          <span className="text-sm text-gray-600">— {addr.full_name}</span>
                        </div>
                        <p className="text-sm text-gray-700">{addr.address},</p>
                        <p className="text-sm text-gray-700">{addr.city}, {addr.state} - {addr.pincode}</p>
                        <p className="text-sm text-gray-500 mt-1">📞 {addr.phone}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4 pt-3 border-t border-dashed border-gray-200">
                      {!addr.is_default && (
                        <button
                          onClick={() => handleSetDefault(addr.id)}
                          className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg hover:bg-emerald-100 transition-colors"
                        >
                          Set as Default
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteAddress(addr.id)}
                        className="ml-auto text-xs font-semibold text-red-600 bg-red-50 border border-red-100 px-3 py-1.5 rounded-lg hover:bg-red-100 transition-colors flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                ))}

                {/* Add Address Form */}
                {addingAddress && (
                  <div className="rounded-2xl border-2 border-dashed border-emerald-400 bg-emerald-50 p-5 space-y-3">
                    <h4 className="font-bold text-emerald-800 mb-2">New Address</h4>

                    <div className="flex gap-2 mb-1">
                      {(['Home', 'Work', 'Other'] as const).map(l => (
                        <button
                          key={l}
                          onClick={() => setNewAddress(p => ({ ...p, label: l }))}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${newAddress.label === l ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-gray-600 border-gray-200 hover:border-emerald-400'}`}
                        >
                          {LABEL_ICONS[l]} {l}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <input className="addr-input col-span-2" placeholder="Full Name *" value={newAddress.full_name} onChange={e => setNewAddress(p => ({ ...p, full_name: e.target.value }))} />
                      <input className="addr-input" placeholder="Phone Number" value={newAddress.phone} onChange={e => setNewAddress(p => ({ ...p, phone: e.target.value }))} />
                      <input className="addr-input" placeholder="Pincode" value={newAddress.pincode} onChange={e => setNewAddress(p => ({ ...p, pincode: e.target.value }))} />
                      <input className="addr-input col-span-2" placeholder="Address (House No., Street) *" value={newAddress.address} onChange={e => setNewAddress(p => ({ ...p, address: e.target.value }))} />
                      <input className="addr-input" placeholder="City" value={newAddress.city} onChange={e => setNewAddress(p => ({ ...p, city: e.target.value }))} />
                      <input className="addr-input" placeholder="State" value={newAddress.state} onChange={e => setNewAddress(p => ({ ...p, state: e.target.value }))} />
                    </div>

                    <div className="flex gap-2 pt-1">
                      <button onClick={handleAddAddress} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl transition-colors shadow">
                        Save Address
                      </button>
                      <button onClick={() => setAddingAddress(false)} className="px-4 py-2.5 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors">
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ───── PREFERENCES TAB ───── */}
            {activeTab === 'preferences' && (
              <div className="space-y-4">
                <h3 className="font-bold text-gray-900 text-lg mb-2">Notification Preferences</h3>
                {(
                  [
                    { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive updates via email', icon: '📧' },
                    { key: 'smsNotifications', label: 'SMS Notifications', desc: 'Receive SMS alerts on your phone', icon: '📱' },
                    { key: 'offerAlerts', label: 'Offer & Deal Alerts', desc: 'Get notified about exclusive deals', icon: '🎉' },
                    { key: 'orderUpdates', label: 'Order Updates', desc: 'Track your order status in real-time', icon: '📦' },
                    { key: 'newsletter', label: 'Newsletter', desc: 'Weekly farming tips & updates', icon: '🌿' },
                  ] as { key: keyof Preferences; label: string; desc: string; icon: string }[]
                ).map(pref => (
                  <div key={pref.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{pref.icon}</span>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{pref.label}</p>
                        <p className="text-xs text-gray-500">{pref.desc}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => togglePref(pref.key)}
                      className={`relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none ${preferences[pref.key] ? 'bg-emerald-500' : 'bg-gray-300'}`}
                    >
                      <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-300 ${preferences[pref.key] ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>
                ))}

                <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <p className="text-sm text-emerald-800 font-medium">🌱 You're helping save the environment! We send e-receipts by default to reduce paper waste.</p>
                </div>
              </div>
            )}

            {/* ───── SECURITY TAB ───── */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-4">Change Password</h3>
                  <div className="space-y-3">
                    <PasswordField label="Current Password" show={showOldPassword} setShow={setShowOldPassword} />
                    <PasswordField label="New Password" show={showNewPassword} setShow={setShowNewPassword} />
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1">Confirm New Password</label>
                      <input type="password" className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-emerald-500 transition-colors" placeholder="Re-enter new password" />
                    </div>
                    <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition-colors shadow-lg mt-2">
                      Update Password
                    </button>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="font-bold text-gray-900 text-lg mb-4">Account Security</h3>
                  <div className="space-y-3">
                    {[
                      { icon: '🔐', label: 'Two-Factor Authentication', desc: 'Add an extra layer of security', status: 'Not set up', color: 'text-orange-600' },
                      { icon: '📱', label: 'Phone Verification', desc: 'Your phone number is verified', status: 'Verified', color: 'text-emerald-600' },
                      { icon: '🛡️', label: 'Login Activity', desc: 'Last login: Today, 12:14 AM', status: 'View', color: 'text-blue-600' },
                    ].map(item => (
                      <div key={item.label} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{item.icon}</span>
                          <div>
                            <p className="font-semibold text-gray-900 text-sm">{item.label}</p>
                            <p className="text-xs text-gray-500">{item.desc}</p>
                          </div>
                        </div>
                        <span className={`text-xs font-bold ${item.color} group-hover:underline`}>{item.status}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="font-bold text-gray-900 text-lg mb-4">Danger Zone</h3>
                  <button className="w-full border-2 border-red-200 text-red-600 font-semibold py-3 rounded-xl hover:bg-red-50 transition-colors text-sm">
                    Deactivate Account
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Logout Button ── */}
        <button
          onClick={() => setShowLogoutConfirm(true)}
          className="w-full mt-6 flex items-center justify-center gap-2 bg-white border-2 border-red-200 hover:bg-red-50 text-red-600 font-bold py-4 rounded-2xl transition-all shadow-sm hover:shadow-md hover:border-red-400"
        >
          <LogOut className="w-5 h-5" />
          Sign Out of Account
        </button>

        <p className="text-center text-xs text-gray-400 mt-4">AgriMarket v1.0 &bull; Member since {MOCK_STATS.memberSince} &bull; 🌿 Green Certified</p>
      </div>

      {/* Inline Styles for address inputs */}
      <style>{`
        .addr-input {
          width: 100%;
          background: white;
          border: 2px solid #e5e7eb;
          border-radius: 0.75rem;
          padding: 0.625rem 1rem;
          font-size: 0.875rem;
          outline: none;
          transition: border-color 0.2s;
        }
        .addr-input:focus { border-color: #10b981; }
        .addr-input.col-span-2 { grid-column: span 2; }
      `}</style>
    </div>
  );
}

// ─────────────────── Helper Sub-Components ───────────────────

function InfoRow({
  icon, label, editMode, value, placeholder, onChange, type = 'text',
}: {
  icon: JSX.Element; label: string; editMode: boolean; value: string;
  placeholder: string; onChange: (v: string) => void; type?: string;
}) {
  return (
    <div className={`flex items-center gap-3 p-3.5 rounded-xl transition-colors ${editMode ? 'bg-emerald-50 border-2 border-emerald-200' : 'bg-gray-50 border border-gray-100'}`}>
      <div className="flex-shrink-0">{icon}</div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-400 font-semibold mb-0.5">{label}</p>
        {editMode ? (
          <input
            type={type}
            value={value}
            onChange={e => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full bg-transparent text-sm font-semibold text-gray-900 outline-none placeholder:text-gray-400"
          />
        ) : (
          <p className="text-sm font-semibold text-gray-900 truncate">{value || <span className="text-gray-400 font-normal">Not provided</span>}</p>
        )}
      </div>
      {editMode && <Edit3 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />}
    </div>
  );
}

function StaticInfoRow({
  icon, label, value, badge, green,
}: {
  icon: JSX.Element; label: string; value: string; badge?: boolean; green?: boolean;
}) {
  return (
    <div className="flex items-center justify-between p-3.5 bg-gray-50 rounded-xl border border-gray-100">
      <div className="flex items-center gap-3">
        {icon}
        <span className="text-sm text-gray-600">{label}</span>
      </div>
      {badge ? (
        <span className="text-xs font-bold bg-purple-100 text-purple-700 px-2.5 py-0.5 rounded-full">{value}</span>
      ) : green ? (
        <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-2.5 py-0.5 rounded-full flex items-center gap-1">
          <CheckCircle className="w-3 h-3" /> {value}
        </span>
      ) : (
        <span className="text-sm font-semibold text-gray-900">{value}</span>
      )}
    </div>
  );
}

function PasswordField({ label, show, setShow }: { label: string; show: boolean; setShow: (v: boolean) => void }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-500 mb-1">{label}</label>
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 pr-10 text-sm outline-none focus:border-emerald-500 transition-colors"
          placeholder="••••••••"
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
