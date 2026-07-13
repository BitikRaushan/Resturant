import Navbar from "../components/common/Navbar";
import { useState } from "react";
import RestaurantHeader from "../components/menu/RestaurantHeader";
import SearchBar from "../components/menu/SearchBar";
import CategoryTabs from "../components/menu/CategoryTabs";
import menuData from "../data/menuData";
import MenuSection from "../components/menu/MenuSection";

export default function Menu(){
  const [search, setSearch] = useState("");

return(

<>

<Navbar/>

<div className="bg-slate-950 min-h-screen pt-28">

<div className="max-w-7xl mx-auto px-6">

<RestaurantHeader/>


<SearchBar
    search={search}
    setSearch={setSearch}
/>

<CategoryTabs />

   {menuData.map((section) => {

        const filteredItems = section.items.filter((item) =>
            item.name.toLowerCase().includes(search.toLowerCase())
        );

        if (filteredItems.length === 0) return null;

        return (
            <MenuSection
                key={section.title}
                sectionId={section.title}
                title={section.title}
                items={filteredItems}
            />
        );

    })}





</div>

</div>

</>

)

}