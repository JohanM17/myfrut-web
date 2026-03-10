import { Container } from "./ui/Container";
import { SectionTitle } from "./ui/SectionTitle";
import { Card } from "./ui/Card";

export function Contact() {
  return (
    <section id="contacto" className="py-20 bg-gray-50">
      <Container>
        <SectionTitle 
          title="Contáctanos" 
          subtitle="Estamos listos para atenderte y resolver tus dudas sobre distribución."
        />
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <Card className="p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Información Directa</h3>
            <p className="text-neutral mb-2"><strong>Atención:</strong> Lunes a Sábado, 6AM - 5PM</p>
            <p className="text-neutral mb-2"><strong>WhatsApp:</strong> +57 (300) 000-0000</p>
            <p className="text-neutral mb-2"><strong>Email:</strong> ventas@mayfrut.com</p>
            <p className="text-neutral"><strong>Ubicación:</strong> Bogotá, Colombia (Bodega Principal)</p>
          </Card>
          <Card className="p-8 bg-white flex flex-col justify-center items-center text-center">
            <h3 className="text-xl font-bold mb-4">Envíanos un mensaje rápido</h3>
            <p className="text-neutral mb-6">Haz clic abajo para chatear con nuestro equipo a través de WhatsApp.</p>
            <a href="#" className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-bold w-full max-w-xs transition-colors shadow">
              Abrir en WhatsApp
            </a>
          </Card>
        </div>
      </Container>
    </section>
  );
}
