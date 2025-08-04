import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const AdminPanel = () => {
  const { user, loading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('orders');
  const [contactInfo, setContactInfo] = useState({ email: '', phone: '', address: '', businessHours: '' });
  const [contactLoading, setContactLoading] = useState(false);
  const [contactMessage, setContactMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== 'admin') {
        navigate('/');
      } else {
        fetchOrders();
        fetchContactInfo();
      }
    }
    // eslint-disable-next-line
  }, [user, loading]);

  const fetchOrders = async () => {
    try {
      setFetching(true);
      const res = await api.get('/orders/admin/all');
      setOrders(res.data);
    } catch (err) {
      setError('Failed to fetch orders');
    } finally {
      setFetching(false);
    }
  };

  const fetchContactInfo = async () => {
    try {
      setContactLoading(true);
      const res = await api.get('/contact-info');
      setContactInfo(res.data);
    } catch (err) {
      setContactMessage('Failed to fetch contact info');
    } finally {
      setContactLoading(false);
    }
  };

  const handleContactChange = (e) => {
    const { name, value } = e.target;
    setContactInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactLoading(true);
    setContactMessage('');
    try {
      await api.put('/contact-info', contactInfo);
      setContactMessage('Contact info updated successfully!');
    } catch (err) {
      setContactMessage('Failed to update contact info');
    } finally {
      setContactLoading(false);
    }
  };

  if (loading || fetching) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-red-600">{error}</div>;
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>
      <div className="mb-6 flex space-x-4">
        <button onClick={() => setActiveTab('orders')} className={`px-4 py-2 rounded ${activeTab === 'orders' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}>Transactions</button>
        <button onClick={() => setActiveTab('contact')} className={`px-4 py-2 rounded ${activeTab === 'contact' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}>Edit Contact Info</button>
      </div>
      {activeTab === 'orders' && (
        <div className="overflow-x-auto bg-white rounded shadow">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-4 py-2">Order ID</th>
                <th className="px-4 py-2">User</th>
                <th className="px-4 py-2">Total</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Payment Method</th>
                <th className="px-4 py-2">Created At</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr><td colSpan="6" className="text-center py-4">No transactions found.</td></tr>
              ) : (
                orders.map(order => (
                  <tr key={order.id} className="border-b">
                    <td className="px-4 py-2">{order.id}</td>
                    <td className="px-4 py-2">{order.user?.firstName} {order.user?.lastName} <br /> <span className="text-xs text-gray-500">{order.user?.email}</span></td>
                    <td className="px-4 py-2">NPR {order.total}</td>
                    <td className="px-4 py-2">{order.status}</td>
                    <td className="px-4 py-2">{order.paymentInfo?.paymentMethod || order.paymentInfo?.method}</td>
                    <td className="px-4 py-2">{new Date(order.createdAt).toLocaleString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
      {activeTab === 'contact' && (
        <div className="bg-white rounded shadow p-8 max-w-xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Edit Contact Info</h2>
          {contactMessage && <div className={`mb-4 p-2 rounded ${contactMessage.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{contactMessage}</div>}
          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input type="email" name="email" value={contactInfo.email} onChange={handleContactChange} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phone</label>
              <input type="text" name="phone" value={contactInfo.phone} onChange={handleContactChange} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Address</label>
              <textarea name="address" value={contactInfo.address} onChange={handleContactChange} className="input-field" rows={3} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Business Hours</label>
              <input type="text" name="businessHours" value={contactInfo.businessHours} onChange={handleContactChange} className="input-field" required />
            </div>
            <button type="submit" disabled={contactLoading} className="btn-primary w-full disabled:opacity-50">{contactLoading ? 'Saving...' : 'Save Changes'}</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminPanel; 