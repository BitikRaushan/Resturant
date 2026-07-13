import { useState } from "react";
import { useCart } from "../../context/CartContext";

export default function MenuCard({ item }) {

  const { addToCart } = useCart();
  const [selectedVariant, setSelectedVariant] = useState(
    item.variants ? item.variants[0] : null
  );

  return (
    <div className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-emerald-500 transition">

      <img
        src={item.image}
        alt={item.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">

        <h2 className="text-2xl font-bold text-white">
          {item.name}
        </h2>

        <p className="text-slate-400 mt-2">
          {item.description}
        </p>

        <div className="mt-5 space-y-3">

  {item.variants.map((variant) => (

    <button
      key={variant.label}
      onClick={() => setSelectedVariant(variant)}
      className={`w-full flex justify-between px-4 py-3 rounded-lg border transition ${
        selectedVariant.label === variant.label
          ? "bg-emerald-500 border-emerald-500"
          : "bg-slate-800 border-slate-700"
      }`}
    >

      <span>{variant.label}</span>

      <span>₹{variant.price}</span>

    </button>

  ))}

</div>

        <button
        onClick={() =>
        addToCart({
            ...item,
            selectedVariant,
        })
}
          className="w-full mt-6 bg-emerald-500 hover:bg-emerald-600 py-3 rounded-xl font-semibold transition"
        >
          Add to Cart
        </button>

      </div>

    </div>
  );
}