const categories = [
  "All",
  "Burger",
  "Pizza",
  "Drinks",
  "Dessert"
];

export default function CategoryBar() {
  return (
    <div className="flex gap-4 flex-wrap mb-12">

      {categories.map((cat) => (

        <button
          key={cat}
          className="
          px-6
          py-3
          rounded-full
          bg-slate-900
          border
          border-slate-800
          hover:bg-emerald-500
          hover:border-emerald-500
          transition
          text-white
          "
        >
          {cat}
        </button>

      ))}

    </div>
  );
}