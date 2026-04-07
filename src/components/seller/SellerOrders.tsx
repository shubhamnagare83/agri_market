import { useState, useEffect } from 'react';
import { Package } from 'lucide-react';
import { Order, supabase } from '../../lib/supabase';

interface SellerOrdersProps {
  sellerId: string;
}

export default function SellerOrders({ sellerId }: SellerOrdersProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('seller_id', sellerId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setOrders(data || []);
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ order_status: newStatus })
        .eq('id', orderId);

      if (error) throw error;
      loadOrders();
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Failed to update order status. Please try again.');
    }
  };

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-blue-100 text-blue-800',
      packed: 'bg-purple-100 text-purple-800',
      shipped: 'bg-indigo-100 text-indigo-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-green-500 border-t-transparent"></div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl">
        <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">No orders yet</h2>
        <p className="text-gray-600">Orders will appear here when customers make purchases</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Orders</h2>

      <div className="space-y-4">
        {orders.map(order => (
          <div key={order.id} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="font-semibold text-lg">Order #{order.order_number}</p>
                <p className="text-sm text-gray-600">
                  {new Date(order.created_at).toLocaleDateString('en-IN', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.order_status)}`}>
                {order.order_status.charAt(0).toUpperCase() + order.order_status.slice(1)}
              </span>
            </div>

            <div className="border-t pt-4 mb-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Delivery Address</p>
                  <p className="text-sm font-medium">{order.delivery_address.full_name}</p>
                  <p className="text-sm text-gray-700">{order.delivery_address.phone}</p>
                  <p className="text-sm text-gray-700">{order.delivery_address.address}</p>
                  <p className="text-sm text-gray-700">
                    {order.delivery_address.city}, {order.delivery_address.state} - {order.delivery_address.pincode}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600 mb-1">Payment</p>
                  <p className="text-sm font-medium">{order.payment_method.toUpperCase()}</p>
                  <p className="text-xl font-bold text-green-600 mt-2">₹{order.total_amount.toFixed(2)}</p>
                  <p className="text-sm text-gray-600">
                    Your earning: ₹{order.seller_amount.toFixed(2)}
                  </p>
                  <p className="text-xs text-gray-500">
                    Commission: ₹{order.commission_amount.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>

            {order.order_status !== 'delivered' && order.order_status !== 'cancelled' && (
              <div className="border-t pt-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Update Status:</p>
                <div className="flex gap-2">
                  {order.order_status === 'pending' && (
                    <>
                      <button
                        onClick={() => updateOrderStatus(order.id, 'confirmed')}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                      >
                        Confirm
                      </button>
                      <button
                        onClick={() => updateOrderStatus(order.id, 'cancelled')}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                  {order.order_status === 'confirmed' && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'packed')}
                      className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm"
                    >
                      Mark as Packed
                    </button>
                  )}
                  {order.order_status === 'packed' && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'shipped')}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm"
                    >
                      Mark as Shipped
                    </button>
                  )}
                  {order.order_status === 'shipped' && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'delivered')}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                    >
                      Mark as Delivered
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
