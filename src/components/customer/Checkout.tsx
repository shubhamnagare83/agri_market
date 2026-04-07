import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { CartItem, supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

interface CheckoutProps {
  cartItems: CartItem[];
  totalAmount: number;
  onBack: () => void;
  onSuccess: () => void;
}

export default function Checkout({ cartItems, totalAmount, onBack, onSuccess }: CheckoutProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'upi'>('cod');
  const [address, setAddress] = useState({
    full_name: user?.full_name || '',
    phone: user?.phone_number || '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  const handlePlaceOrder = async () => {
    if (!user) return;

    if (!address.address || !address.city || !address.state || !address.pincode) {
      alert('Please fill in all address fields');
      return;
    }

    setLoading(true);

    try {
      const ordersBySeller: { [sellerId: string]: CartItem[] } = {};
      cartItems.forEach(item => {
        const product = item.products;
        if (product) {
          if (!ordersBySeller[product.seller_id]) {
            ordersBySeller[product.seller_id] = [];
          }
          ordersBySeller[product.seller_id].push(item);
        }
      });

      for (const [sellerId, items] of Object.entries(ordersBySeller)) {
        const orderTotal = items.reduce((sum, item) => {
          const product = item.products;
          return sum + (product ? product.price * item.quantity : 0);
        }, 0);

        const { data: sellerData } = await supabase
          .from('sellers')
          .select('commission_percentage')
          .eq('id', sellerId)
          .single();

        const commissionPercentage = sellerData?.commission_percentage || 10;
        const commissionAmount = (orderTotal * commissionPercentage) / 100;
        const sellerAmount = orderTotal - commissionAmount;

        const orderNumber = `ORD${Date.now()}${Math.floor(Math.random() * 1000)}`;

        const { data: order, error: orderError } = await supabase
          .from('orders')
          .insert({
            order_number: orderNumber,
            customer_id: user.id,
            seller_id: sellerId,
            total_amount: orderTotal,
            commission_amount: commissionAmount,
            seller_amount: sellerAmount,
            payment_method: paymentMethod,
            payment_status: paymentMethod === 'cod' ? 'pending' : 'completed',
            order_status: 'pending',
            delivery_address: address,
          })
          .select()
          .single();

        if (orderError) throw orderError;

        const orderItems = items.map(item => ({
          order_id: order.id,
          product_id: item.product_id,
          quantity: item.quantity,
          price: item.products?.price || 0,
          total: (item.products?.price || 0) * item.quantity,
        }));

        const { error: itemsError } = await supabase
          .from('order_items')
          .insert(orderItems);

        if (itemsError) throw itemsError;

        for (const item of items) {
          const product = item.products;
          if (product) {
            await supabase
              .from('products')
              .update({ stock_quantity: product.stock_quantity - item.quantity })
              .eq('id', product.id);
          }
        }
      }

      const { error: clearCartError } = await supabase
        .from('cart_items')
        .delete()
        .eq('user_id', user.id);

      if (clearCartError) throw clearCartError;

      alert('Order placed successfully!');
      onSuccess();
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Cart
      </button>

      <h2 className="text-2xl font-bold mb-6">Checkout</h2>

      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <h3 className="font-semibold text-lg mb-4">Delivery Address</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                value={address.full_name}
                onChange={(e) => setAddress({ ...address, full_name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input
                type="tel"
                value={address.phone}
                onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <textarea
              value={address.address}
              onChange={(e) => setAddress({ ...address, address: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input
                type="text"
                value={address.city}
                onChange={(e) => setAddress({ ...address, city: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
              <input
                type="text"
                value={address.state}
                onChange={(e) => setAddress({ ...address, state: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
              <input
                type="text"
                value={address.pincode}
                onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <h3 className="font-semibold text-lg mb-4">Payment Method</h3>
        <div className="space-y-3">
          <label className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
            <input
              type="radio"
              name="payment"
              value="cod"
              checked={paymentMethod === 'cod'}
              onChange={() => setPaymentMethod('cod')}
              className="w-4 h-4 text-green-600"
            />
            <span className="font-medium">Cash on Delivery</span>
          </label>
          <label className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
            <input
              type="radio"
              name="payment"
              value="upi"
              checked={paymentMethod === 'upi'}
              onChange={() => setPaymentMethod('upi')}
              className="w-4 h-4 text-green-600"
            />
            <span className="font-medium">UPI Payment</span>
          </label>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-lg font-medium">Total Amount</span>
          <span className="text-2xl font-bold text-green-600">₹{totalAmount.toFixed(2)}</span>
        </div>
        <button
          onClick={handlePlaceOrder}
          disabled={loading}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-medium disabled:bg-gray-300"
        >
          {loading ? 'Placing Order...' : 'Place Order'}
        </button>
      </div>
    </div>
  );
}
