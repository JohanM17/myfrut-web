import { Container } from "./ui/Container";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <Container className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h4 className="text-white text-xl font-bold tracking-tight mb-4">MayFrut</h4>
          <p className="text-sm text-gray-400 max-w-xs">
            Distribuidores de fruta de alta calidad en toda Colombia. Comprometidos con el desarrollo del campo y los pequeños negocios.
          </p>
        </div>
        <div>
          <h4 className="text-white text-lg font-semibold mb-4">Enlaces Rápidos</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#inicio" className="hover:text-white transition-colors">Inicio</a></li>
            <li><a href="#productos" className="hover:text-white transition-colors">Nuestros Productos</a></li>
            <li><a href="#beneficios" className="hover:text-white transition-colors">Beneficios</a></li>
            <li><a href="#catalogo" className="hover:text-white transition-colors">Catálogo</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white text-lg font-semibold mb-4">Legal</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Política de Privacidad</a></li>
          </ul>
          <p className="mt-8 text-xs text-gray-500">
            &copy; {new Date().getFullYear()} MayFrut. Todos los derechos reservados.
          </p>
        </div>
      </Container>
    </footer>
  );
}
