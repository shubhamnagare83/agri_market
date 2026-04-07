import { useState } from 'react';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { CartItem, supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import Checkout from './Checkout';

interface CartProps {
  cartItems: CartItem[];
  onUpdate: () => void;
}

export default function Cart({ cartItems, onUpdate }: CartProps) {
  const { user } = useAuth();
  const [showCheckout, setShowCheckout] = useState(false);

  const updateQuantity = async (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) return;

    try {
      const { error } = await supabase
        .from('cart_items')
        .update({ quantity: newQuantity })
        .eq('id', itemId);

      if (error) throw error;
      onUpdate();
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  const removeItem = async (itemId: string) => {
    try {
      const { error } = await supabase
        .from('cart_items')
        .delete()
        .eq('id', itemId);

      if (error) throw error;
      onUpdate();
    } catch (error) {
      console.error('Error removing item:', error);
    }
  };

  const totalAmount = cartItems.reduce((sum, item) => {
    const product = item.products;
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  if (showCheckout) {
    return (
      <Checkout
        cartItems={cartItems}
        totalAmount={totalAmount}
        onBack={() => setShowCheckout(false)}
        onSuccess={() => {
          onUpdate();
          setShowCheckout(false);
        }}
      />
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-12">
        <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-600">Add some plants to get started</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>

      <div className="bg-white rounded-xl shadow-sm divide-y">
        {cartItems.map(item => {
          const product = item.products;
          if (!product) return null;

          const imageUrl = product.images && product.images.length > 0
            ? product.images[0]
            : 'https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=200';

          return (
            <div key={item.id} className="p-4 flex gap-4">
              <img
                src={imageUrl}
                alt={product.name}
                className="w-24 h-24 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-2">{product.description}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-medium w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-lg font-semibold text-green-600">
                    ₹{(product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
              <button
                onClick={() => removeItem(item.id)}
                className="p-2 hover:bg-red-50 rounded-lg text-red-600"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-6 bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-lg font-medium">Total Amount</span>
          <span className="text-2xl font-bold text-green-600">₹{totalAmount.toFixed(2)}</span>
        </div>
        <button
          onClick={() => setShowCheckout(true)}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
