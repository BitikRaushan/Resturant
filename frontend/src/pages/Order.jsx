import Navbar from "../components/common/Navbar";
import OrderItem from "../components/order/OrderItem";

import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Order(){

const { cart } = useCart();
const navigate = useNavigate();

const total = cart.reduce(

(sum,item)=>sum + item.price * item.quantity,

0

);

return(

<>

<Navbar/>

<div className="min-h-screen bg-slate-950 pt-28">

<div className="max-w-4xl mx-auto px-6">

<h1 className="text-5xl font-bold text-white">

📋 My Order

</h1>

<div className="bg-slate-900 rounded-2xl mt-10 p-8">

{

cart.length===0

?

(

<p className="text-slate-400">

No dishes selected.

</p>

)

:

(

<>

{

cart.map(item=>(

<OrderItem

key={item.id}

item={item}

/>

))

}

<div className="mt-8 flex justify-between">

<h2 className="text-3xl text-white">

Total

</h2>

<h2 className="text-3xl text-emerald-400">

₹{total}

</h2>

</div>

<button
  onClick={() => navigate("/bill")}
  className="w-full mt-8 bg-emerald-500 hover:bg-emerald-600 py-4 rounded-xl text-xl font-semibold"
>
  Continue to Bill →
</button>

</>

)

}

</div>

</div>

</div>

</>

)

}