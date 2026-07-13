import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useCart } from "../../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const [open, setOpen] = useState(false);

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/70 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-white"
        >
          DineFlow
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 text-slate-300">
          <Link to="/" className="hover:text-white">Home</Link>
          <Link to="/menu" className="hover:text-white">Menu</Link>
          <Link to="/order" className="hover:text-white">
            My Order ({totalItems})
          </Link>
          <Link to="/bill" className="hover:text-white">Bill</Link>
          <Link to="/admin" className="hover:text-white">Admin</Link>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden flex flex-col px-6 pb-4 bg-slate-900 text-slate-300 space-y-4">
          <Link to="/" onClick={() => setOpen(false)}>🏠 Home</Link>
          <Link to="/menu" onClick={() => setOpen(false)}>🍔 Menu</Link>
          <Link to="/order" onClick={() => setOpen(false)}>
            📋 My Order ({totalItems})
          </Link>
          <Link to="/bill" onClick={() => setOpen(false)}>🧾 Bill</Link>
          <Link to="/admin" onClick={() => setOpen(false)}>👤 Admin</Link>
        </div>
      )}
    </nav>
  );
}