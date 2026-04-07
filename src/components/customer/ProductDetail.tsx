import { ArrowLeft, Star, ShoppingCart, Info, AlertTriangle, Sun, Droplets, Leaf } from 'lucide-react';
import { Product } from '../../lib/supabase';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: () => void;
}

export default function ProductDetail({ product, onBack, onAddToCart }: ProductDetailProps) {
  const imageUrl = product.images && product.images.length > 0
    ? product.images[0]
    : 'https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=800';

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden min-h-screen">
      {/* Top Nav */}
      <div className="bg-white border-b px-6 py-4 flex items-center sticky top-0 z-10">
        <button onClick={onBack} className="text-gray-600 hover:text-green-600 flex items-center gap-2 font-medium">
          <ArrowLeft className="w-5 h-5" /> Back to Plants
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="flex flex-col gap-4">
            <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden shadow-inner">
               <img src={imageUrl} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            {product.images && product.images.length > 1 && (
                <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
                   {product.images.map((img, i) => (
                      <div key={i} className="w-24 h-24 rounded-lg overflow-hidden border-2 border-transparent hover:border-green-500 cursor-pointer flex-shrink-0">
                         <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover" />
                      </div>
                   ))}
                </div>
            )}
          </div>

          {/* Product Details & Purchase Box */}
          <div className="flex flex-col">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
               <div className="flex items-center bg-green-50 px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                  <span className="font-semibold text-green-700">{product.average_rating.toFixed(1)}</span>
               </div>
               <span className="text-gray-500 underline cursor-pointer">{product.total_reviews} reviews</span>
               <span className="text-gray-300">|</span>
               {product.stock_quantity > 0 ? (
                  <span className="text-green-600 font-medium">In Stock ({product.stock_quantity})</span>
               ) : (
                  <span className="text-red-500 font-medium">Out of Stock</span>
               )}
            </div>

            <div className="mb-8">
               <div className="flex items-end gap-2 mb-2">
                  <span className="text-4xl font-bold text-gray-900">₹{product.price}</span>
                  <span className="text-lg text-gray-500 mb-1">/{product.unit}</span>
               </div>
               <p className="text-green-600 font-medium text-sm">Inclusive of all taxes</p>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              {product.description || "A beautiful and healthy plant ready for your farming needs."}
            </p>

            <button
               onClick={onAddToCart}
               disabled={product.stock_quantity === 0}
               className="w-full lg:w-3/4 bg-green-600 text-white py-4 rounded-xl text-lg font-bold hover:bg-green-700 transition-all shadow-lg hover:shadow-xl disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-3 mb-10"
            >
               <ShoppingCart className="w-6 h-6" /> Add to Cart
            </button>

            {/* Rich Botanical Details Section */}
            <div className="border-t pt-8 space-y-8">
               <h3 className="text-2xl font-bold text-gray-900">Farming & Harvesting Guide</h3>
               
               {/* Quick Environment Layout */}
               <div className="grid grid-cols-2 gap-4">
                  <div className="bg-orange-50 p-4 rounded-xl flex flex-col items-center text-center">
                     <Sun className="w-8 h-8 text-orange-500 mb-2" />
                     <h4 className="font-medium text-gray-900">Sunlight</h4>
                     <p className="text-sm text-gray-600 mt-1">{product.light_requirement || "Full Sun (6-8 hours)"}</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-xl flex flex-col items-center text-center">
                     <Droplets className="w-8 h-8 text-blue-500 mb-2" />
                     <h4 className="font-medium text-gray-900">Watering</h4>
                     <p className="text-sm text-gray-600 mt-1">{product.water_requirement || "Moderate (Twice a week)"}</p>
                  </div>
               </div>

               {/* Text instructions */}
               <div className="space-y-6">
                  <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                     <h4 className="font-bold text-green-800 flex items-center gap-2 mb-3">
                        <Info className="w-5 h-5" /> How to Plant
                     </h4>
                     <p className="text-green-900 leading-relaxed whitespace-pre-wrap">
                        {product.planting_instructions || "1. Prepare the soil by mixing organic compost.\n2. Dig a hole twice the width of the root ball.\n3. Place the plant gently and cover with soil.\n4. Water thoroughly immediately after planting."}
                     </p>
                  </div>

                  <div className="bg-amber-50 p-6 rounded-xl border border-amber-100">
                     <h4 className="font-bold text-amber-800 flex items-center gap-2 mb-3">
                        <AlertTriangle className="w-5 h-5" /> Precautions
                     </h4>
                     <p className="text-amber-900 leading-relaxed whitespace-pre-wrap">
                        {product.precautions || "Protect young saplings from harsh midday sun. Avoid overwatering as it may lead to root rot. Apply organic neem oil if pests are spotted."}
                     </p>
                  </div>
               </div>
               
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
