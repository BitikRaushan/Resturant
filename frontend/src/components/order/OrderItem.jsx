import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../../context/CartContext";

export default function OrderItem({ item }) {

  const {
    increaseQuantity,
    decreaseQuantity,
    removeItem,
  } = useCart();

  return (
    <div className="border-b border-slate-800 py-6">

      <div className="flex justify-between">

        <div>

          <h2 className="text-xl font-semibold text-white">
            {item.name}
          </h2>

          <p className="text-emerald-400 mt-2">
            ₹{item.price}
          </p>

        </div>

        <button
          onClick={() => removeItem(item.id)}
          className="text-red-500"
        >
          <Trash2 size={20} />
        </button>

      </div>

      <div className="flex items-center gap-5 mt-5">

        <button
          onClick={() => decreaseQuantity(item.id)}
          className="bg-slate-800 rounded-lg p-2"
        >
          <Minus size={18} />
        </button>

        <span className="text-xl text-white">
          {item.quantity}
        </span>

        <button
          onClick={() => increaseQuantity(item.id)}
          className="bg-slate-800 rounded-lg p-2"
        >
          <Plus size={18} />
        </button>

      </div>

    </div>
  );
}