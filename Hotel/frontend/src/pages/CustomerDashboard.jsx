import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { HiOutlineShoppingBag, HiBell } from 'react-icons/hi';
import axios from 'axios';

export default function CustomerDashboard() {
  const [menu, setMenu] = useState([]);
  const { addToCart, cart } = useCart();
  const navigate = useNavigate();
  const tableId = localStorage.getItem('tableId') || '1';

  useEffect(() => {
    axios.get('http://localhost:8000/api/menu')
      .then(res => setMenu(res.data))
      .catch(err => console.error(err));
  }, []);

  const callWaiter = (service) => {
    alert(`Waiter notified for: ${service}`);
  };

  return (
    <div className="min-h-screen pb-24 bg-[#f5f5f7]">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-gray-200/50 px-4 py-4 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Maison De L'Amour</h2>
          <p className="text-xs text-gray-500">Table {tableId}</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => callWaiter('Water/Tissue/Assistance')} className="p-3 bg-white shadow-sm rounded-full text-gray-700 hover:bg-gray-50">
            <HiBell className="w-5 h-5" />
          </button>
          <button onClick={() => navigate('/cart')} className="p-3 bg-black text-white rounded-full relative shadow-md">
            <HiOutlineShoppingBag className="w-5 h-5" />
            {cart.length > 0 && <span className="absolute -top-1 -right-1 bg-[#ff453a] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">{cart.reduce((a,b)=>a+b.quantity, 0)}</span>}
          </button>
        </div>
      </header>

      {/* Quick Actions */}
      <div className="px-4 py-4 flex gap-2 overflow-x-auto no-scrollbar">
        {['Request Water', 'Bring Tissues', 'Call Waiter', 'Ask for Bill'].map((act, i) => (
          <button key={i} onClick={() => callWaiter(act)} className="whitespace-nowrap px-4 py-2 bg-white rounded-full text-xs font-medium shadow-sm border border-gray-100">{act}</button>
        ))}
      </div>

      {/* Menu Sections */}
      <main className="px-4 space-y-8 mt-2">
        {menu.map((cat, idx) => (
          <div key={idx}>
            <h3 className="text-lg font-semibold tracking-tight text-gray-400 mb-4">{cat.category}</h3>
            <div className="grid gap-4 md:grid-cols-2">
              {cat.items.map((item) => (
                <div key={item.id} className="bg-white rounded-3xl p-4 flex gap-4 shadow-sm border border-gray-100 hover:shadow-md transition">
                  <img src={item.image_url} alt={item.name} className="w-24 h-24 rounded-2xl object-cover bg-gray-100" />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`w-2.5 h-2.5 rounded-full ${item.is_veg ? 'bg-green-500' : 'bg-red-500'}`} />
                        <h4 className="font-medium text-[#1d1d1f]">{item.name}</h4>
                      </div>
                      <p className="text-xs text-gray-400 mt-1 line-clamp-2">{item.description}</p>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <span className="font-semibold text-sm">${item.price.toFixed(2)}</span>
                      <button onClick={() => addToCart(item)} className="px-4 py-1.5 bg-[#0071e3] text-white rounded-full text-xs font-medium hover:bg-[#0077ed] transition">Add</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}