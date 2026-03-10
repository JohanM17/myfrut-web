import { SectionTitle } from "./ui/SectionTitle";

export function Products() {
  const products = ["Manzanas", "Peras", "Kiwi", "Uvas", "Arándanos"];

  return (
    <section id="productos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="Nuestros Productos" />
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {products.map((product) => (
            <div key={product} className="bg-white rounded-xl shadow-sm hover:shadow-md p-4 text-center border border-gray-100 transition-all duration-300 transform hover:-translate-y-1">
              {/* Image Placeholder */}
              <div className="w-full h-32 bg-gray-200 rounded-md mb-4 flex items-center justify-center">
                <span className="text-gray-400 text-xs">Image Placeholder<br/>/public/images/fruits/</span>
              </div>
              
              <h3 className="font-semibold text-gray-800 text-lg">{product}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
