import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
// 
import { HiPlus, HiMinus, HiTrash } from 'react-icons/hi';
import axios from 'axios';

export default function CartPage() {
  const { cart, updateQuantity, totalBase, tax, grandTotal, clearCart } = useCart();
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    if (cart.length === 0) return;
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const tableId = localStorage.getItem('tableId') || '1';
      
      await axios.post('http://localhost:8000/api/orders', {
        table_id: parseInt(tableId),
        items: cart.map(i => ({ menu_item_id: i.id, quantity: i.quantity })),
        special_instructions: notes
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      clearCart();
      alert('Order Placed Successfully! Kitchen is processing.');
      navigate('/menu');
    } catch (err) {
      alert('Failed to place order. Verify your session.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] p-4 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold tracking-tight mb-6">Your Cart</h2>
      {cart.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-400">Your basket is empty.</p>
          <button onClick={() => navigate('/menu')} className="mt-4 apple-btn px-6 py-2">Browse Menu</button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                <div>
                  <h4 className="font-medium text-sm">{item.name}</h4>
                  <p className="text-xs text-gray-400">${item.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => updateQuantity(item.id, -1)} className="p-1.5 bg-gray-100 rounded-full"><HiMinus className="w-3.5 h-3.5"/></button>
                  <span className="text-sm font-semibold w-4 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="p-1.5 bg-gray-100 rounded-full"><HiPlus className="w-3.5 h-3.5"/></button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Cooking Instructions</label>
            <textarea placeholder="E.g., Make it extra spicy, allergy to nuts..." className="w-full bg-gray-50/50 border-0 rounded-2xl p-3 text-sm focus:ring-2 focus:ring-blue-500" rows="2" onChange={e => setNotes(e.target.value)}/>
          </div>

          <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 space-y-3 text-sm">
            <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>${totalBase.toFixed(2)}</span></div>
            <div className="flex justify-between text-gray-500"><span>GST (5%)</span><span>${tax.toFixed(2)}</span></div>
            <hr className="border-gray-100" />
            <div className="flex justify-between font-semibold text-base"><span>Grand Total</span><span>${grandTotal.toFixed(2)}</span></div>
          </div>

          <button onClick={handlePlaceOrder} disabled={loading} className="w-full apple-btn py-4 text-base tracking-wide shadow-lg">
            {loading ? 'Processing Order...' : 'Place Order'}
          </button>
        </div>
      )}
    </div>
  );
}