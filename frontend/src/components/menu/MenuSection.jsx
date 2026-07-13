import MenuItem from "./MenuItem";

export default function MenuSection({ title, items,sectionId}) {

  return (

    <section
    id={sectionId}
    className="mt-12 scroll-mt-28"
    >

      <h1 className="text-4xl font-bold text-white mb-8">

        {title}

      </h1>

      <div className="bg-slate-900 rounded-2xl px-8">

        {

          items.map(item => (

            <MenuItem

              key={item.id}

              item={item}

            />

          ))

        }

      </div>

    </section>

  );

}