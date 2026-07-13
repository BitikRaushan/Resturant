import Navbar from "../components/common/Navbar";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useOrders } from "../context/OrdersContext";

export default function Bill() {

    const { cart } = useCart();
    const { submitOrder } = useOrders();

    const { clearCart } = useCart();

    const navigate = useNavigate();

    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
    const handleSubmit = () => {

    submitOrder(cart, total);

    clearCart();

    navigate("/admin");

};

    const gst = Math.round(subtotal * 0.05);

    const total = subtotal + gst;

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-slate-950 pt-28 px-6">

                <div className="max-w-4xl mx-auto">

                    <h1 className="text-5xl font-bold text-white mb-10">

                        🧾 Bill

                    </h1>

                    <div className="bg-slate-900 rounded-2xl p-8">

                        {
                            cart.map(item => (

                                <div
                                    key={item.id}
                                    className="flex justify-between py-4 border-b border-slate-800"
                                >

                                    <div>

                                        <h2 className="text-white">

                                            {item.name}

                                        </h2>

                                        <p className="text-slate-400">

                                            ₹{item.price} × {item.quantity}

                                        </p>

                                    </div>

                                    <h2 className="text-emerald-400">

                                        ₹{item.price * item.quantity}

                                    </h2>

                                </div>

                            ))
                        }

                        <div className="mt-8 space-y-4">

                            <div className="flex justify-between text-white">

                                <span>Subtotal</span>

                                <span>₹{subtotal}</span>

                            </div>

                            <div className="flex justify-between text-white">

                                <span>GST (5%)</span>

                                <span>₹{gst}</span>

                            </div>

                            <div className="flex justify-between text-2xl font-bold text-emerald-400">

                                <span>Total</span>

                                <span>₹{total}</span>

                            </div>

                        </div>

                       <button
                        onClick={handleSubmit}
                        className="w-full mt-10 bg-emerald-500 hover:bg-emerald-600 py-4 rounded-xl text-xl font-semibold"
                    >
                        Submit Order
                    </button>

                    </div>

                </div>

            </div>

        </>
    );

}