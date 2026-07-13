import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

export default function CustomerLogin() {
  const { tableId } = useParams();
  const [form, setForm] = useState({ name: '', mobile: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8000/api/customer/login', form);
      localStorage.setItem('token', res.data.access_token);
      localStorage.setItem('tableId', tableId || '1');
      navigate('/menu');
    } catch (err) {
      alert('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#f5f5f7]">
      <div className="w-full max-w-md glass-card p-8 rounded-3xl shadow-xl border border-white/40">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-[#1d1d1f]">Welcome</h1>
          <p className="text-gray-500 mt-2">Table #{tableId || 1} • Premium Dining</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Your Name</label>
            <input 
              type="text" required placeholder="John Doe"
              className="w-full px-4 py-3 rounded-xl bg-gray-100/80 border-0 focus:ring-2 focus:ring-[#0071e3] transition"
              onChange={e => setForm({...form, name: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Mobile Number</label>
            <input 
              type="tel" required placeholder="+1 (555) 000-0000"
              className="w-full px-4 py-3 rounded-xl bg-gray-100/80 border-0 focus:ring-2 focus:ring-[#0071e3] transition"
              onChange={e => setForm({...form, mobile: e.target.value})}
            />
          </div>
          <button type="submit" disabled={loading} className="w-full apple-btn py-3 mt-4 font-medium tracking-wide">
            {loading ? 'Entering...' : 'View Menu'}
          </button>
        </form>
      </div>
    </div>
  );
}