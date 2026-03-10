import { Container } from "./ui/Container";
import { Button } from "./ui/Button";

export function CTA() {
  return (
    <section className="py-20 bg-primary">
      <Container className="text-center text-white">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">Impulsa las ventas de tu negocio hoy mismo</h2>
        <p className="text-lg md:text-xl text-green-100 mb-8 max-w-2xl mx-auto">
          Conviértete en uno de nuestros distribuidores exclusivos y asegura el suministro constante de las mejores frutas para tus clientes.
        </p>
        <Button className="bg-white text-primary hover:bg-gray-100 text-lg px-8 py-4 font-bold rounded-full">
          Hablar con un asesor
        </Button>
      </Container>
    </section>
  );
}
