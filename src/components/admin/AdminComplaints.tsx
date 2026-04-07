import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

interface Complaint {
  id: string;
  user_id: string;
  order_id: string;
  seller_id: string;
  subject: string;
  description: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  admin_notes?: string;
  created_at: string;
  updated_at: string;
}

export default function AdminComplaints() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [adminNotes, setAdminNotes] = useState('');

  useEffect(() => {
    loadComplaints();
  }, []);

  const loadComplaints = async () => {
    try {
      const { data, error } = await supabase
        .from('complaints')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setComplaints(data || []);
    } catch (error) {
      console.error('Error loading complaints:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateComplaintStatus = async (complaintId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('complaints')
        .update({
          status: newStatus,
          admin_notes: adminNotes,
        })
        .eq('id', complaintId);

      if (error) throw error;
      setSelectedComplaint(null);
      setAdminNotes('');
      loadComplaints();
    } catch (error) {
      console.error('Error updating complaint:', error);
      alert('Failed to update complaint. Please try again.');
    }
  };

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      open: 'bg-yellow-100 text-yellow-800',
      in_progress: 'bg-blue-100 text-blue-800',
      resolved: 'bg-green-100 text-green-800',
      closed: 'bg-gray-100 text-gray-800',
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

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Complaints & Reports</h2>

      {complaints.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl">
          <p className="text-gray-500">No complaints found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {complaints.map(complaint => (
            <div key={complaint.id} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">{complaint.subject}</h3>
                  <p className="text-gray-700 mb-3">{complaint.description}</p>
                  {complaint.admin_notes && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                      <p className="text-sm font-medium text-blue-900 mb-1">Admin Notes:</p>
                      <p className="text-sm text-blue-800">{complaint.admin_notes}</p>
                    </div>
                  )}
                  <p className="text-xs text-gray-500">
                    Submitted: {new Date(complaint.created_at).toLocaleDateString('en-IN')}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(complaint.status)}`}>
                  {complaint.status.replace('_', ' ').charAt(0).toUpperCase() + complaint.status.slice(1)}
                </span>
              </div>

              {selectedComplaint?.id === complaint.id ? (
                <div className="border-t pt-4">
                  <textarea
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                    placeholder="Add admin notes..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent mb-3"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateComplaintStatus(complaint.id, 'in_progress')}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      Mark In Progress
                    </button>
                    <button
                      onClick={() => updateComplaintStatus(complaint.id, 'resolved')}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                    >
                      Mark Resolved
                    </button>
                    <button
                      onClick={() => updateComplaintStatus(complaint.id, 'closed')}
                      className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm"
                    >
                      Close
                    </button>
                    <button
                      onClick={() => {
                        setSelectedComplaint(null);
                        setAdminNotes('');
                      }}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                complaint.status !== 'closed' && (
                  <button
                    onClick={() => {
                      setSelectedComplaint(complaint);
                      setAdminNotes(complaint.admin_notes || '');
                    }}
                    className="text-green-600 hover:text-green-700 text-sm font-medium"
                  >
                    Manage Complaint
                  </button>
                )
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
