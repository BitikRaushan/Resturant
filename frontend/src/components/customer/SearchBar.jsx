export default function SearchBar() {
  return (
    <div className="mb-10">

      <input
        type="text"
        placeholder="Search your favourite food..."
        className="
        w-full
        bg-slate-900
        border
        border-slate-800
        rounded-xl
        px-5
        py-4
        text-white
        outline-none
        focus:border-emerald-500
        "
      />

    </div>
  );
}