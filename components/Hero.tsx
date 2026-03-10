import { Container } from "./ui/Container";
import { Button } from "./ui/Button";

export function Hero() {
  return (
    <section id="inicio" className="bg-green-50/50 py-20 md:py-32">
      <Container className="text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6">
          La mejor fruta de Colombia <br className="hidden md:block"/>
          <span className="text-primary">directo a tu negocio</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-neutral mb-8">
          En MayFrut distribuimos productos frescos de la más alta calidad, garantizando puntualidad y frescura. Especializados en ventas al por mayor.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" className="text-lg px-8 py-3">Contáctanos por WhatsApp</Button>
          <Button variant="outline" className="text-lg px-8 py-3">Ver Catálogo</Button>
        </div>
      </Container>
    </section>
  );
}
