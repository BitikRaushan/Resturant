const categories = [
  "Veg",
  "Non Veg",
  "Biryani",
  "Chinese",
  "Rolls",
  "Roti",
  "Thali",
  "Drinks",
  "Dessert",
  "Russian",
  
  "Paratha"
];

export default function CategoryTabs() {

  const scrollToSection = (category) => {

    const section = document.getElementById(category);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

  };

  return (

    <div className="flex gap-3 overflow-x-auto py-6">

      {categories.map(category => (

        <button
          key={category}
          onClick={() => scrollToSection(category)}
          className="whitespace-nowrap px-6 py-3 rounded-full bg-slate-900 border border-slate-800 hover:bg-emerald-500 transition"
        >
          {category}
        </button>

      ))}

    </div>

  );

}