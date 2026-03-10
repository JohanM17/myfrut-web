import { Container } from "./ui/Container";
import { SectionTitle } from "./ui/SectionTitle";
import { Button } from "./ui/Button";

export function Catalog() {
  return (
    <section id="catalogo" className="py-20 bg-white">
      <Container className="text-center">
        <SectionTitle 
          title="Nuestro Catálogo Completo" 
          subtitle="Descarga nuestro catálogo de productos con precios mayoristas actualizados o consúltalo en línea."
        />
        <div className="mt-8 flex justify-center gap-4">
          <Button variant="outline" className="px-8">Ver en Línea</Button>
          <Button variant="primary" className="px-8 bg-orange-500 hover:bg-orange-600 border-none text-white">Descargar PDF</Button>
        </div>
      </Container>
    </section>
  );
}
