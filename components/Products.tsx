import { Container } from "./ui/Container";
import { SectionTitle } from "./ui/SectionTitle";
import { Card } from "./ui/Card";

export function Products() {
  return (
    <section id="productos" className="py-20 bg-white">
      <Container>
        <SectionTitle 
          title="Nuestros Productos Destacados" 
          subtitle="Frutas frescas de temporada, seleccionadas con los más altos estándares de calidad."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {/* Placeholders for product cards */}
          {[1, 2, 3].map((item) => (
            <Card key={item} className="p-6 text-center">
              <div className="w-full h-48 bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-400">Imagen de Fruta</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Producto de Ejemplo {item}</h3>
              <p className="text-neutral">Descripción breve que resaltará la calidad y frescura de la fruta.</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
