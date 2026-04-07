import { useState, useEffect } from 'react';
import { Check, X, Ban } from 'lucide-react';
import { supabase, Seller } from '../../lib/supabase';

interface AdminSellersProps {
  onUpdate: () => void;
}

export default function AdminSellers({ onUpdate }: AdminSellersProps) {
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSellers();
  }, [filter]);

  const loadSellers = async () => {
    try {
      let query = supabase.from('sellers').select('*').order('created_at', { ascending: false });

      if (filter !== 'all') {
        query = query.eq('verification_status', filter);
      }

      const { data, error } = await query;

      if (error) throw error;
      setSellers(data || []);
    } catch (error) {
      console.error('Error loading sellers:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateSellerStatus = async (sellerId: string, status: 'approved' | 'rejected') => {
    try {
      const { error } = await supabase
        .from('sellers')
        .update({ verification_status: status })
        .eq('id', sellerId);

      if (error) throw error;
      loadSellers();
      onUpdate();
    } catch (error) {
      console.error('Error updating seller status:', error);
      alert('Failed to update seller status. Please try again.');
    }
  };

  const toggleBlockStatus = async (sellerId: string, isBlocked: boolean) => {
    try {
      const { error } = await supabase
        .from('sellers')
        .update({ is_blocked: !isBlocked })
        .eq('id', sellerId);

      if (error) throw error;
      loadSellers();
    } catch (error) {
      console.error('Error toggling block status:', error);
      alert('Failed to update block status. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-green-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Seller Management</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg ${filter === 'all' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-4 py-2 rounded-lg ${filter === 'pending' ? 'bg-yellow-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            Pending
          </button>
          <button
            onClick={() => setFilter('approved')}
            className={`px-4 py-2 rounded-lg ${filter === 'approved' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            Approved
          </button>
          <button
            onClick={() => setFilter('rejected')}
            className={`px-4 py-2 rounded-lg ${filter === 'rejected' ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            Rejected
          </button>
        </div>
      </div>

      {sellers.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl">
          <p className="text-gray-500">No sellers found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {sellers.map(seller => (
            <div key={seller.id} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-1">{seller.nursery_name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{seller.address}</p>
                  <p className="text-gray-600 text-sm">{seller.city}, {seller.state} - {seller.pincode}</p>
                  {seller.business_license && (
                    <p className="text-gray-600 text-sm mt-2">License: {seller.business_license}</p>
                  )}
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    seller.verification_status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    seller.verification_status === 'approved' ? 'bg-green-100 text-green-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {seller.verification_status.charAt(0).toUpperCase() + seller.verification_status.slice(1)}
                  </span>
                  {seller.is_blocked && (
                    <span className="block mt-2 px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                      Blocked
                    </span>
                  )}
                </div>
              </div>

              <div className="border-t pt-4">
                <p className="text-sm text-gray-600 mb-1">Commission Rate: {seller.commission_percentage}%</p>
                <p className="text-xs text-gray-500">
                  Registered: {new Date(seller.created_at).toLocaleDateString('en-IN')}
                </p>
              </div>

              <div className="flex gap-2 mt-4">
                {seller.verification_status === 'pending' && (
                  <>
                    <button
                      onClick={() => updateSellerStatus(seller.id, 'approved')}
                      className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      Approve
                    </button>
                    <button
                      onClick={() => updateSellerStatus(seller.id, 'rejected')}
                      className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                    >
                      <X className="w-4 h-4" />
                      Reject
                    </button>
                  </>
                )}
                {seller.verification_status === 'approved' && (
                  <button
                    onClick={() => toggleBlockStatus(seller.id, seller.is_blocked)}
                    className={`flex-1 ${seller.is_blocked ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'} text-white py-2 rounded-lg transition-colors flex items-center justify-center gap-2`}
                  >
                    <Ban className="w-4 h-4" />
                    {seller.is_blocked ? 'Unblock' : 'Block'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
