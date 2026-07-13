import Navbar from "../components/common/Navbar";
import { useOrders } from "../context/OrdersContext";

export default function Admin() {

  const { orders, completeOrder } = useOrders();

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 pt-28 px-6">

        <div className="max-w-6xl mx-auto">

          <h1 className="text-5xl font-bold text-white">
            👨‍🍳 Admin Dashboard
          </h1>

          <p className="text-slate-400 mt-3">
            Incoming restaurant orders
          </p>

          {orders.length === 0 ? (

            <div className="bg-slate-900 rounded-2xl p-8 mt-10">
              <h2 className="text-xl text-slate-400">
                No Orders Yet
              </h2>
            </div>

          ) : (

            <div className="space-y-8 mt-10">

              {orders.map((order) => (

                <div
                  key={order.id}
                  className="bg-slate-900 rounded-2xl p-8 border border-slate-800"
                >

                  {/* Header */}
                  <div className="flex justify-between items-center">

                    <h2 className="text-3xl text-white">
                      Table {order.table}
                    </h2>

                    <span className="text-slate-400">
                      #{order.id}
                    </span>

                  </div>

                  {/* Order Items */}
                  <div className="mt-8">

                    {order.items.map((item) => (

                      <div
                        key={item.id}
                        className="flex justify-between py-3 border-b border-slate-800"
                      >

                        <div>

                          <h3 className="text-white">
                            {item.name}
                          </h3>

                          <p className="text-slate-400">
                            Qty {item.quantity}
                          </p>

                        </div>

                        <span className="text-emerald-400">
                          ₹{item.price * item.quantity}
                        </span>

                      </div>

                    ))}

                  </div>

                  {/* Footer */}
                  <div className="flex justify-between items-center mt-8">

                    <div>

                      <h2 className="text-2xl font-bold text-white">
                        Total
                      </h2>

                      <h2 className="text-2xl font-bold text-emerald-400">
                        ₹{order.total}
                      </h2>

                    </div>

                    <button
                      onClick={() => completeOrder(order.id)}
                      className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl text-white font-semibold"
                    >
                      Complete Order
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>

    </>
  );
}