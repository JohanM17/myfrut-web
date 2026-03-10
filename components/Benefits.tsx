import { SectionTitle } from "./ui/SectionTitle";

export function Benefits() {
  const benefits = [
    { label: "Fruta Seleccionada" },
    { label: "Calidad Garantizada" },
    { label: "Distribución a Tiendas" },
    { label: "Atención Rápida" }
  ];

  return (
    <section id="beneficios" className="py-24 bg-green-50/50 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionTitle title="¿Por qué elegir MayFrut?" />
        
        <div className="grid md:grid-cols-4 gap-8 mt-12">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              {/* Icon Placeholder */}
              <div className="w-16 h-16 rounded-full bg-green-200 border-2 border-white shadow flex items-center justify-center mb-6">
                 <span className="text-green-700 font-bold text-xl">✓</span>
              </div>
              
              <h3 className="font-semibold text-gray-800 text-lg whitespace-pre-wrap">
                {benefit.label.replace(" ", "\n")}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
