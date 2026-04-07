import { useState, useMemo, useCallback } from 'react';
import {
  Search, ShoppingCart, Star, Filter, X, ChevronDown, ChevronUp,
  Heart, Share2, Zap, BadgeCheck, Leaf, Sun, Droplets,
  AlertTriangle, ArrowLeft, Package
} from 'lucide-react';
import { ALL_PLANTS, CATEGORIES, CATEGORY_ICONS, CATEGORY_COLORS, PlantProduct } from '../../data/plantsData';

interface CartEntry { plant: PlantProduct; qty: number; }

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Best Rated' },
  { value: 'newest', label: 'Newest First' },
];

const PRICE_RANGES = [
  { label: 'Under ₹100', min: 0, max: 100 },
  { label: '₹100 – ₹300', min: 100, max: 300 },
  { label: '₹300 – ₹600', min: 300, max: 600 },
  { label: '₹600 – ₹1000', min: 600, max: 1000 },
  { label: 'Above ₹1000', min: 1000, max: Infinity },
];

const PAGE_SIZE = 40;

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(s => (
        <Star key={s} className={`w-3.5 h-3.5 ${s <= Math.round(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 fill-gray-200'}`} />
      ))}
    </div>
  );
}

function TagBadge({ tag }: { tag?: string }) {
  if (!tag) return null;
  const colors: Record<string, string> = {
    'Best Seller': 'bg-orange-100 text-orange-700',
    'New Arrival': 'bg-blue-100 text-blue-700',
    'Sale': 'bg-red-100 text-red-700',
    'Organic': 'bg-green-100 text-green-700',
    'Premium': 'bg-purple-100 text-purple-700',
    'Limited': 'bg-rose-100 text-rose-700',
  };
  return (
    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${colors[tag] ?? 'bg-gray-100 text-gray-600'}`}>
      {tag}
    </span>
  );
}

function PlantCard({ plant, onView, onAddToCart, inCart }: {
  plant: PlantProduct;
  onView: () => void;
  onAddToCart: () => void;
  inCart: boolean;
}) {
  const discount = Math.round((1 - plant.price / plant.originalPrice) * 100);
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col group">
      {/* Image */}
      <div className="relative overflow-hidden cursor-pointer bg-gray-50" onClick={onView}>
        <img
          src={plant.image}
          alt={plant.name}
          loading="lazy"
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {discount > 0 && <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">{discount}% OFF</span>}
          <TagBadge tag={plant.tag} />
        </div>
        <button className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50">
          <Heart className="w-4 h-4 text-gray-500 hover:text-red-500" />
        </button>
      </div>
      {/* Info */}
      <div className="p-3 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-semibold text-gray-800 text-sm leading-snug line-clamp-2 flex-1 cursor-pointer hover:text-green-700" onClick={onView}>
            {plant.name}
          </h3>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <StarRating rating={plant.rating} />
          <span className="text-xs text-gray-500">({plant.reviews.toLocaleString()})</span>
        </div>
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-lg font-bold text-gray-900">₹{plant.price}</span>
          <span className="text-sm text-gray-400 line-through">₹{plant.originalPrice}</span>
          <span className="text-xs text-gray-500">/{plant.unit}</span>
        </div>
        <div className="flex gap-2 mt-auto">
          <button
            onClick={onView}
            className="flex-1 border border-green-600 text-green-700 py-2 rounded-lg text-sm font-medium hover:bg-green-50 transition-colors"
          >
            Details
          </button>
          <button
            onClick={onAddToCart}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1.5 ${inCart ? 'bg-green-700 text-white' : 'bg-green-600 text-white hover:bg-green-700'}`}
          >
            <ShoppingCart className="w-4 h-4" />
            {inCart ? 'Added' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductDetail({ plant, onBack, onAddToCart, inCart }: {
  plant: PlantProduct;
  onBack: () => void;
  onAddToCart: () => void;
  inCart: boolean;
}) {
  const discount = Math.round((1 - plant.price / plant.originalPrice) * 100);
  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      <div className="bg-white border-b px-4 py-3 flex items-center gap-3 sticky top-0 z-30">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <span className="font-semibold text-gray-800 line-clamp-1">{plant.name}</span>
      </div>
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Image */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl overflow-hidden shadow-md aspect-square relative">
              <img src={plant.image} alt={plant.name} className="w-full h-full object-cover" />
              {discount > 0 && (
                <span className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1.5 rounded-full">
                  {discount}% OFF
                </span>
              )}
            </div>
            {/* Category & Season tags */}
            <div className="flex flex-wrap gap-2">
              <span className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
                {CATEGORY_ICONS[plant.category]} {plant.category}
              </span>
              <span className="bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">
                📅 {plant.season}
              </span>
              {plant.tag && <TagBadge tag={plant.tag} />}
            </div>
          </div>
          {/* Details */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-3">{plant.name}</h1>
            <div className="flex items-center gap-3 mb-4">
              <StarRating rating={plant.rating} />
              <span className="text-green-700 font-semibold">{plant.rating}</span>
              <span className="text-gray-400">|</span>
              <span className="text-gray-500 text-sm">{plant.reviews.toLocaleString()} reviews</span>
              {plant.stock < 50 && <span className="text-orange-600 text-xs font-semibold bg-orange-50 px-2 py-0.5 rounded">Only {plant.stock} left!</span>}
            </div>
            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <div className="flex items-end gap-3">
                <span className="text-4xl font-black text-gray-900">₹{plant.price}</span>
                <span className="text-xl text-gray-400 line-through mb-1">₹{plant.originalPrice}</span>
                {discount > 0 && <span className="text-green-600 font-bold mb-1">Save ₹{plant.originalPrice - plant.price}</span>}
              </div>
              <p className="text-xs text-gray-500 mt-1">Inclusive of all taxes · per {plant.unit}</p>
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">{plant.description}</p>
            {/* Environment Quick Facts */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-orange-50 border border-orange-100 p-3 rounded-xl flex items-start gap-2">
                <Sun className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-orange-800">Sunlight</p>
                  <p className="text-xs text-orange-700 mt-0.5">{plant.sunlight}</p>
                </div>
              </div>
              <div className="bg-blue-50 border border-blue-100 p-3 rounded-xl flex items-start gap-2">
                <Droplets className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-blue-800">Watering</p>
                  <p className="text-xs text-blue-700 mt-0.5">{plant.water}</p>
                </div>
              </div>
            </div>
            {/* CTA Buttons */}
            <div className="flex gap-3 mb-8">
              <button
                onClick={onAddToCart}
                className={`flex-1 py-4 rounded-xl text-lg font-bold transition-all flex items-center justify-center gap-2 shadow-md ${inCart ? 'bg-green-700 text-white' : 'bg-green-600 text-white hover:bg-green-700 hover:shadow-lg'}`}
              >
                <ShoppingCart className="w-5 h-5" />
                {inCart ? 'Added to Cart ✓' : 'Add to Cart'}
              </button>
              <button className="px-4 py-4 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
                <Heart className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            {/* Verified seller */}
            <div className="flex items-center gap-2 text-sm text-gray-500 border-t pt-4">
              <BadgeCheck className="w-4 h-4 text-green-600" />
              <span>Sold by verified AgriMarket nursery partner</span>
            </div>
          </div>
        </div>

        {/* Planting Guide */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          <div className="bg-white rounded-2xl border border-green-100 p-6">
            <h3 className="font-bold text-green-800 flex items-center gap-2 text-lg mb-4">
              <Leaf className="w-5 h-5" /> How to Plant
            </h3>
            <pre className="text-sm text-green-900 leading-7 whitespace-pre-wrap font-sans">{plant.howToPlant}</pre>
          </div>
          <div className="bg-white rounded-2xl border border-amber-100 p-6">
            <h3 className="font-bold text-amber-800 flex items-center gap-2 text-lg mb-4">
              <AlertTriangle className="w-5 h-5" /> Precautions
            </h3>
            <pre className="text-sm text-amber-800 leading-7 whitespace-pre-wrap font-sans">{plant.precautions}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PlantMarketplace() {
  const [activeCategory, setActiveCategory] = useState<PlantProduct['category'] | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState<{ min: number; max: number } | null>(null);
  const [minRating, setMinRating] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedPlant, setSelectedPlant] = useState<PlantProduct | null>(null);

  const cartCount = cart.reduce((acc, e) => acc + e.qty, 0);
  const cartTotal = cart.reduce((acc, e) => acc + e.plant.price * e.qty, 0);

  const isInCart = useCallback((id: string) => cart.some(e => e.plant.id === id), [cart]);

  const addToCart = useCallback((plant: PlantProduct) => {
    setCart(prev => {
      const existing = prev.find(e => e.plant.id === plant.id);
      if (existing) return prev.map(e => e.plant.id === plant.id ? { ...e, qty: e.qty + 1 } : e);
      return [...prev, { plant, qty: 1 }];
    });
  }, []);

  const updateQty = (id: string, delta: number) => {
    setCart(prev => prev
      .map(e => e.plant.id === id ? { ...e, qty: e.qty + delta } : e)
      .filter(e => e.qty > 0)
    );
  };

  const filtered = useMemo(() => {
    let list = ALL_PLANTS;
    if (activeCategory !== 'All') list = list.filter(p => p.category === activeCategory);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    if (priceRange) list = list.filter(p => p.price >= priceRange.min && p.price <= priceRange.max);
    if (minRating > 0) list = list.filter(p => p.rating >= minRating);

    switch (sortBy) {
      case 'price_asc': return [...list].sort((a, b) => a.price - b.price);
      case 'price_desc': return [...list].sort((a, b) => b.price - a.price);
      case 'rating': return [...list].sort((a, b) => b.rating - a.rating);
      case 'newest': return [...list].reverse();
      default: return list;
    }
  }, [activeCategory, searchQuery, sortBy, priceRange, minRating]);

  const paginated = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = paginated.length < filtered.length;

  if (selectedPlant) {
    return (
      <ProductDetail
        plant={selectedPlant}
        onBack={() => setSelectedPlant(null)}
        onAddToCart={() => addToCart(selectedPlant)}
        inCart={isInCart(selectedPlant.id)}
      />
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Top Navbar */}
      <header className="bg-green-700 text-white sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-black tracking-tight">🌱 AgriMarket</h1>
              <p className="text-[10px] text-green-200 -mt-0.5">India's Plant Store</p>
            </div>
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => { setSearchQuery(e.target.value); setPage(1); }}
                placeholder="Search plants, seeds, flowers..."
                className="w-full pl-10 pr-4 py-2.5 bg-white text-gray-900 rounded-lg text-sm focus:ring-2 focus:ring-yellow-400 focus:outline-none"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              )}
            </div>
            {/* Cart */}
            <button onClick={() => setCartOpen(true)} className="relative p-2 bg-white/10 hover:bg-white/20 rounded-xl transition-colors flex-shrink-0">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-yellow-400 text-gray-900 text-xs font-black w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Category Tabs */}
      <div className="bg-white border-b sticky top-[68px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto hide-scrollbar py-3">
            <button
              onClick={() => { setActiveCategory('All'); setPage(1); }}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all ${activeCategory === 'All' ? 'bg-green-600 text-white shadow' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              🏠 All Plants ({ALL_PLANTS.length})
            </button>
            {CATEGORIES.map(cat => {
              const count = ALL_PLANTS.filter(p => p.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(cat); setPage(1); }}
                  className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all ${activeCategory === cat ? 'bg-green-600 text-white shadow' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  {CATEGORY_ICONS[cat]} {cat} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Filter / Sort Bar */}
        <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:border-green-400 transition-colors shadow-sm"
            >
              <Filter className="w-4 h-4 text-green-600" />
              Filters
              {(priceRange || minRating > 0) && <span className="w-2 h-2 bg-red-500 rounded-full" />}
              {filtersOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            <span className="text-sm text-gray-500">
              Showing <span className="font-semibold text-gray-800">{filtered.length}</span> plants
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Sort by:</span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-green-400 focus:outline-none cursor-pointer"
            >
              {SORT_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Filter Panel */}
        {filtersOpen && (
          <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-6 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-gray-700 mb-3">Price Range</h4>
              <div className="flex flex-wrap gap-2">
                {PRICE_RANGES.map(r => (
                  <button
                    key={r.label}
                    onClick={() => setPriceRange(priceRange?.min === r.min ? null : r)}
                    className={`px-4 py-2 rounded-full text-sm border transition-colors ${priceRange?.min === r.min ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-600 border-gray-200 hover:border-green-400'}`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 mb-3">Minimum Rating</h4>
              <div className="flex gap-2 flex-wrap">
                {[0, 3, 4, 4.5].map(r => (
                  <button
                    key={r}
                    onClick={() => setMinRating(minRating === r ? 0 : r)}
                    className={`px-4 py-2 rounded-full text-sm border transition-colors flex items-center gap-1.5 ${minRating === r ? 'bg-yellow-400 text-gray-900 border-yellow-400 font-semibold' : 'bg-white text-gray-600 border-gray-200 hover:border-yellow-400'}`}
                  >
                    <Star className="w-3.5 h-3.5 fill-current" />
                    {r === 0 ? 'Any' : `${r}+`}
                  </button>
                ))}
              </div>
            </div>
            {(priceRange || minRating > 0) && (
              <div className="col-span-full">
                <button
                  onClick={() => { setPriceRange(null); setMinRating(0); }}
                  className="text-sm text-red-600 hover:text-red-700 flex items-center gap-1.5 font-medium"
                >
                  <X className="w-4 h-4" /> Clear all filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* Category Hero Banner */}
        {activeCategory !== 'All' && (
          <div className={`bg-gradient-to-r ${CATEGORY_COLORS[activeCategory as PlantProduct['category']]} rounded-2xl p-6 mb-8 text-white flex items-center justify-between shadow-lg`}>
            <div>
              <h2 className="text-3xl font-black mb-1">
                {CATEGORY_ICONS[activeCategory as PlantProduct['category']]} {activeCategory} Plants
              </h2>
              <p className="text-white/80 text-sm">Browse {filtered.length} selected {activeCategory.toLowerCase()} varieties</p>
            </div>
            <div className="text-7xl opacity-20 font-black select-none">
              {CATEGORY_ICONS[activeCategory as PlantProduct['category']]}
            </div>
          </div>
        )}

        {/* Products Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">No plants found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {paginated.map(plant => (
                <PlantCard
                  key={plant.id}
                  plant={plant}
                  onView={() => setSelectedPlant(plant)}
                  onAddToCart={() => addToCart(plant)}
                  inCart={isInCart(plant.id)}
                />
              ))}
            </div>
            {hasMore && (
              <div className="text-center mt-10">
                <button
                  onClick={() => setPage(p => p + 1)}
                  className="px-8 py-3 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition-all shadow-md hover:shadow-lg"
                >
                  Load More Plants ({filtered.length - paginated.length} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Cart Slide-over */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/50 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
          <div className="w-full max-w-md bg-white h-full overflow-y-auto shadow-2xl flex flex-col">
            <div className="p-5 border-b flex items-center justify-between bg-green-700 text-white">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" /> My Cart ({cartCount} items)
              </h2>
              <button onClick={() => setCartOpen(false)} className="p-1.5 hover:bg-white/20 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-400 gap-4 p-8">
                <Package className="w-16 h-16 text-gray-200" />
                <div className="text-center">
                  <p className="font-semibold text-gray-600">Your cart is empty</p>
                  <p className="text-sm mt-1">Browse plants and add to cart</p>
                </div>
                <button onClick={() => setCartOpen(false)} className="bg-green-600 text-white px-6 py-2.5 rounded-full font-medium hover:bg-green-700">
                  Browse Plants
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {cart.map(entry => (
                    <div key={entry.plant.id} className="flex gap-3 bg-gray-50 rounded-xl p-3">
                      <img src={entry.plant.image} alt={entry.plant.name} className="w-20 h-20 object-cover rounded-lg flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-gray-800 line-clamp-2">{entry.plant.name}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{entry.plant.category}</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            <button onClick={() => updateQty(entry.plant.id, -1)} className="w-7 h-7 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold hover:bg-red-50 hover:border-red-300 hover:text-red-600 transition-colors">−</button>
                            <span className="text-sm font-semibold w-5 text-center">{entry.qty}</span>
                            <button onClick={() => updateQty(entry.plant.id, 1)} className="w-7 h-7 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold hover:bg-green-50 hover:border-green-300 hover:text-green-600 transition-colors">+</button>
                          </div>
                          <span className="font-bold text-gray-900">₹{entry.plant.price * entry.qty}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-5 border-t bg-gray-50">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-600 font-medium">Total Amount</span>
                    <span className="text-2xl font-black text-gray-900">₹{cartTotal.toLocaleString()}</span>
                  </div>
                  <button className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2 shadow">
                    <Zap className="w-5 h-5" /> Proceed to Checkout
                  </button>
                  <p className="text-xs text-gray-400 text-center mt-3">Free delivery on orders above ₹599</p>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Floating cart button on mobile */}
      {cartCount > 0 && !cartOpen && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30">
          <button
            onClick={() => setCartOpen(true)}
            className="bg-green-600 text-white rounded-full px-6 py-3.5 font-bold shadow-xl flex items-center gap-3 hover:bg-green-700 transition-all hover:scale-105"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>{cartCount} items in cart</span>
            <span className="bg-white text-green-700 px-3 py-0.5 rounded-full text-sm font-black">₹{cartTotal.toLocaleString()}</span>
          </button>
        </div>
      )}
    </div>
  );
}
