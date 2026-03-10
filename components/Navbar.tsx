import { Container } from "./ui/Container";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur border-b border-gray-100 shadow-sm">
      <Container className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Aquí irá el Logo */}
          <div className="font-bold text-2xl text-primary tracking-tight">MayFrut</div>
        </div>
        <nav className="hidden md:flex gap-6 items-center">
          <a href="#inicio" className="text-sm font-medium hover:text-primary transition-colors">Inicio</a>
          <a href="#productos" className="text-sm font-medium hover:text-primary transition-colors">Productos</a>
          <a href="#beneficios" className="text-sm font-medium hover:text-primary transition-colors">Beneficios</a>
          <a href="#contacto" className="text-sm font-medium hover:text-primary transition-colors">Contacto</a>
        </nav>
      </Container>
    </header>
  );
}
