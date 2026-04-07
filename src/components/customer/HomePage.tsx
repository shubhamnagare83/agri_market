import { useState, useEffect } from 'react';
import { Product } from '../../lib/supabase';
import ProductCard from './ProductCard';
import { ChevronRight, Leaf, Droplets, Sun, Beaker, TreePine, Flower2, Apple, Wheat } from 'lucide-react';

interface HomePageProps {
  products: Product[];
  onAddToCart: (productId: string) => void;
  onProductClick: (product: Product) => void;
}

const CATEGORIES = [
  { name: 'Fruits', icon: <Apple className="w-6 h-6 text-red-500" /> },
  { name: 'Vegetables', icon: <Leaf className="w-6 h-6 text-green-500" /> },
  { name: 'Flowers', icon: <Flower2 className="w-6 h-6 text-pink-500" /> },
  { name: 'Medicinal', icon: <Beaker className="w-6 h-6 text-purple-500" /> },
  { name: 'Seeds', icon: <Wheat className="w-6 h-6 text-yellow-500" /> },
  { name: 'Trees', icon: <TreePine className="w-6 h-6 text-emerald-600" /> },
];

const BANNERS = [
  { id: 1, img: 'https://images.pexels.com/photos/2881232/pexels-photo-2881232.jpeg?auto=compress&cs=tinysrgb&w=1600' },
  { id: 2, img: 'https://images.pexels.com/photos/2165688/pexels-photo-2165688.jpeg?auto=compress&cs=tinysrgb&w=1600' },
  { id: 3, img: 'https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=1600' }
];

export default function HomePage({ products, onAddToCart, onProductClick }: HomePageProps) {
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner(prev => (prev + 1) % BANNERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const trendingProducts = products.filter(p => p.average_rating >= 4.5).slice(0, 10);
  const randomProducts = [...products].sort(() => 0.5 - Math.random());
  
  // Create 4 distinct chunks of 4 products for the Amazon-style 2x2 deal cards
  const block1 = randomProducts.slice(0, 4);
  const block2 = randomProducts.slice(4, 8);
  const block3 = randomProducts.slice(8, 12);
  const block4 = randomProducts.slice(12, 16);

  const renderAmazonCard = (title: string, items: Product[]) => (
    <div className="bg-white p-4 lg:p-6 shadow-sm border border-gray-200">
      <h2 className="text-xl font-bold text-gray-900 mb-4">{title}</h2>
      <div className="grid grid-cols-2 gap-4">
        {items.map((item, idx) => (
           <div key={idx} className="flex flex-col cursor-pointer hover:opacity-80" onClick={() => onProductClick(item)}>
             <div className="aspect-square bg-gray-100 mb-2 overflow-hidden">
                <img src={item.images?.[0] || 'https://via.placeholder.com/150'} alt={item.name} className="w-full h-full object-cover" />
             </div>
             <span className="text-xs text-gray-800 line-clamp-1">{item.name}</span>
           </div>
        ))}
      </div>
      <button className="text-sm text-cyan-700 font-medium mt-4 hover:text-red-500 hover:underline">
        See all offers
      </button>
    </div>
  );

  return (
    <div className="bg-gray-100 min-h-screen pb-12 w-full">
      {/* Flipkart Style Top Categories Strip */}
      <div className="bg-white w-full border-b mt-0 pt-2 pb-2 px-4 shadow-sm">
         <div className="max-w-7xl mx-auto flex items-center gap-8 justify-between lg:justify-start overflow-x-auto hide-scrollbar">
            {CATEGORIES.map((cat, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1 cursor-pointer min-w-[70px] hover:text-green-600">
                <div className="w-14 h-14 bg-gray-50 border rounded-xl flex items-center justify-center transition-transform hover:-translate-y-1">
                  {cat.icon}
                </div>
                <span className="text-xs font-medium text-gray-800">{cat.name}</span>
              </div>
            ))}
         </div>
      </div>

      <div className="max-w-screen-2xl mx-auto relative group">
          {/* Hero Banner Carousel (Amazon/Flipkart Style Full Width) */}
          <div className="w-full h-[200px] md:h-[350px] lg:h-[400px] overflow-hidden relative bg-gray-200">
            {BANNERS.map((banner, idx) => (
              <img 
                key={banner.id}
                src={banner.img} 
                className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${idx === currentBanner ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                alt="Banner" 
              />
            ))}
            {/* Fade overlay for matching Amazon's seamless blend to lower background */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-gray-100 to-transparent z-20 pointer-events-none" />
          </div>

          <div className="max-w-[1440px] mx-auto px-4 -mt-20 md:-mt-32 relative z-30">
            {/* Amazon Style 2x2 Deal Grid Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
               {block1.length === 4 && renderAmazonCard("Plants for your farm | Up to 50% off", block1)}
               {block2.length === 4 && renderAmazonCard("Starting ₹99 | Deals on home essentials", block2)}
               {block3.length === 4 && renderAmazonCard("Revamp your garden in style", block3)}
               {block4.length === 4 && renderAmazonCard("Bulk order discounts | GST savings", block4)}
            </div>

            {/* Horizontal Scroll Area: Deal of the Day (Flipkart Style) */}
            {trendingProducts.length > 0 && (
              <div className="bg-white p-4 shadow-sm border border-gray-200 mb-6">
                <div className="flex justify-between items-center mb-4 border-b pb-4">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2">Deal of the Day</h2>
                    <p className="text-gray-500 text-sm mt-1">Offers ending soon!</p>
                  </div>
                  <button className="bg-green-600 text-white rounded-full px-5 py-2 font-medium hover:bg-green-700 shadow flex items-center text-sm">
                    VIEW ALL
                  </button>
                </div>
                <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar snap-x">
                   {trendingProducts.map(product => (
                     <div key={product.id} className="min-w-[200px] max-w-[200px] snap-start border rounded-xl overflow-hidden cursor-pointer hover:shadow-lg transition-shadow bg-gray-50 flex flex-col" onClick={() => onProductClick(product)}>
                         <div className="h-40 w-full overflow-hidden bg-white flex items-center justify-center p-2">
                            <img src={product.images?.[0]} className="h-full object-contain hover:scale-105 transition-transform" alt={product.name}/>
                         </div>
                         <div className="p-3 text-center flex-1 flex flex-col justify-between">
                            <span className="text-sm font-medium text-gray-800 line-clamp-1">{product.name}</span>
                            <div className="mt-1">
                               <span className="text-green-600 font-bold">Min. 50% Off</span>
                            </div>
                            <span className="text-xs text-gray-500 mt-1 line-clamp-1">{product.category_id}</span>
                         </div>
                     </div>
                   ))}
                </div>
              </div>
            )}

            {/* General Products Grid */}
             <div className="bg-white p-4 shadow-sm border border-gray-200">
                <div className="mb-6">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 border-b pb-4">Top Selling Plants Around You</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {products.map(product => (
                     <div key={product.id} className="cursor-pointer" onClick={() => onProductClick(product)}>
                        <div className="pointer-events-none">
                           <ProductCard product={product} onAddToCart={() => onAddToCart(product.id)} />
                        </div>
                     </div>
                  ))}
                </div>
             </div>
          </div>
      </div>
    </div>
  );
}
