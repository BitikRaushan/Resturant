import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function Navbar() {

  const { cart } = useCart();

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
          className="text-2xl font-bold tracking-wide text-white"
        >
          DineFlow
        </Link>

        {/* Navigation */}
        <div className="flex gap-8 text-slate-300">

          <Link
            to="/"
            className="hover:text-white transition"
          >
            Home
          </Link>

          <Link
            to="/menu"
            className="hover:text-white transition"
          >
            Menu
          </Link>

          <Link
            to="/order"
            className="hover:text-white transition"
          >
            📋 My Order ({totalItems})
          </Link>

          {/* NEW */}
          <Link
            to="/bill"
            className="hover:text-white transition"
          >
            🧾 Bill
          </Link>

          <Link
            to="/admin"
            className="hover:text-white transition"
          >
            Admin
          </Link>

        </div>

      </div>
    </nav>
  );
}