import { Star, MapPin } from "lucide-react";

export default function RestaurantHeader() {
  return (
    <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800">

      <h1 className="text-4xl font-bold text-white">
        🍽️ Spice Garden
      </h1>

      <div className="flex items-center gap-6 mt-5 text-slate-300">

        <div className="flex items-center gap-2">
          <Star size={18} fill="gold" color="gold" />
          <span>4.8 Rating</span>
        </div>

        <div className="flex items-center gap-2">
          <MapPin size={18} />
          <span>Table 8</span>
        </div>

      </div>

    </div>
  );
}