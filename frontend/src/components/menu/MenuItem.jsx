import { useCart } from "../../context/CartContext";

export default function MenuItem({ item }) {
    const { addToCart } = useCart();

  return (

    <div className="border-b border-slate-800 py-6">

      <div className="flex justify-between items-start">

        <div>

          <h2 className="text-2xl font-semibold text-white">

            {item.name}

          </h2>

          <p className="text-slate-400 mt-2">

            {item.description}

          </p>

          <div className="flex gap-8 mt-5">

            <span className="text-emerald-400">

              Half ₹{item.half}

            </span>

            <span className="text-emerald-400">

              Full ₹{item.full}

            </span>

          </div>

        </div>

        <button
            onClick={() =>
                addToCart({
                id: item.id,
                name: item.name,
                price: item.half,
                quantity: 1,
                })
            }
            className="bg-emerald-500 hover:bg-emerald-600 transition px-6 py-3 rounded-xl font-semibold"
            >
            Order
            </button>

      </div>

    </div>

  );

}