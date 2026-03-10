import { SectionTitle } from "./ui/SectionTitle";

export function Catalog() {
  const catalogFruits = [
    "Manzana Roja", "Pera", "Kiwi", "Uvas", "Arándanos", "Mandarina"
  ];

  return (
    <section id="catalogo" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="Catálogo de Frutas" />
        
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 mt-12">
          {catalogFruits.map((fruit, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-100 overflow-hidden text-center transition-all duration-300">
              {/* Image Placeholder */}
              <div className="w-full h-40 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400 text-xs px-2">
                  Image<br/>/public/images/fruits/
                </span>
              </div>
              
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 text-lg">{fruit}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
