import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ManagerDashboard() {
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const config = { headers: { Authorization: `Bearer ${token}` } };
    
    axios.get('http://localhost:8000/api/dashboard/stats', config)
      .then(res => setStats(res.data))
      .catch(err => console.error(err));

    axios.get('http://localhost:8000/api/orders', config)
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));
  }, []);

  const updateStatus = async (orderId, nextStatus) => {
    const token = localStorage.getItem('token');
    try {
      await axios.put(`http://localhost:8000/api/orders/${orderId}`, { status: nextStatus }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Status updated!');
      window.location.reload();
    } catch (err) {
      alert('Action failed.');
    }
  };

  const statusColors = {
    'Available': 'bg-green-100 text-green-700',
    'Waiting': 'bg-amber-100 text-amber-700',
    'Preparing': 'bg-orange-100 text-orange-700',
    'Eating': 'bg-blue-100 text-blue-700',
    'Bill Requested': 'bg-purple-100 text-purple-700',
  };

  if (!stats) return <div className="p-8 text-center text-gray-400">Loading Enterprise Workspace...</div>;

  return (
    <div className="min-h-screen bg-[#f5f5f7] p-6 lg:p-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">System Control Room</h1>
        <p className="text-gray-500">Live operation performance dashboard.</p>
      </header>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Gross Revenue Today</p>
          <h3 className="text-4xl font-bold mt-2 text-[#1d1d1f]">${stats.today_sales.toFixed(2)}</h3>
        </div>
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Active Queue Requests</p>
          <h3 className="text-4xl font-bold mt-2 text-orange-500">{stats.pending_orders} Orders</h3>
        </div>
      </div>

      {/* Table Layout Visualizer */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold mb-4 text-gray-400">Live Table Matrices</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {stats.tables.map(table => (
            <div key={table.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col justify-between h-28">
              <span className="text-sm font-bold text-gray-800">Table {table.number}</span>
              <span className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-full text-center font-bold ${statusColors[table.status] || 'bg-gray-100 text-gray-600'}`}>
                {table.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Live Active Action Feed */}
      <section>
        <h2 className="text-lg font-semibold mb-4 text-gray-400">Incoming Order Streams</h2>
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="divide-y divide-gray-100">
            {orders.map(order => (
              <div key={order.id} className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-sm">Order #{order.id}</span>
                    <span className="text-xs text-gray-400">Table {order.table_id}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Instructions: {order.special_instructions || 'None'}</p>
                  <p className="text-sm font-semibold mt-2">${order.total_price.toFixed(2)}</p>
                </div>
                <div className="flex gap-2">
                  {order.status === 'Pending' && <button onClick={() => updateStatus(order.id, 'Preparing')} className="px-4 py-2 bg-amber-500 text-white rounded-full text-xs font-medium">Accept & Cook</button>}
                  {order.status === 'Preparing' && <button onClick={() => updateStatus(order.id, 'Delivered')} className="px-4 py-2 bg-blue-500 text-white rounded-full text-xs font-medium">Mark Delivered</button>}
                  <span className="px-3 py-1 text-xs bg-gray-100 rounded-full font-medium self-center">{order.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}