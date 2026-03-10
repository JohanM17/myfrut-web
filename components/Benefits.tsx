import { Container } from "./ui/Container";
import { SectionTitle } from "./ui/SectionTitle";

export function Benefits() {
  return (
    <section id="beneficios" className="py-20 bg-gray-50">
      <Container>
        <SectionTitle 
          title="¿Por qué elegir MayFrut?" 
          subtitle="Comprometidos con el crecimiento de tu negocio"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="text-center p-6">
            <h3 className="text-xl font-bold text-primary mb-3">Frescura Garantizada</h3>
            <p className="text-neutral">Del campo directo a tu puerta, manteniendo la cadena de frío y calidad.</p>
          </div>
          <div className="text-center p-6">
            <h3 className="text-xl font-bold text-primary mb-3">Precios Competitivos</h3>
            <p className="text-neutral">Ofrecemos los mejores márgenes para distribuidores y pequeños negocios.</p>
          </div>
          <div className="text-center p-6">
            <h3 className="text-xl font-bold text-primary mb-3">Entregas Puntuales</h3>
            <p className="text-neutral">Sabemos que el tiempo es dinero. Por eso nuestra logística es impecable.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
