import Image from "next/image";

export function Navbar() {
  return (
    <header className="sticky top-0 bg-white shadow-sm z-50 h-[80px] flex items-center w-full">
      <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
        {/* Left side: Logo */}
        <div className="relative w-[140px] h-[40px] flex items-center justify-center bg-gray-100 rounded">
          {/* Logo Placeholder */}
          <span className="text-gray-400 text-sm font-bold">Logo Placeholder</span>
        </div>

        {/* Center: Nav links */}
        <nav className="hidden md:flex gap-8 items-center">
          <a href="#inicio" className="text-gray-600 font-medium hover:text-green-600 transition-colors">Inicio</a>
          <a href="#productos" className="text-gray-600 font-medium hover:text-green-600 transition-colors">Productos</a>
          <a href="#contacto" className="text-gray-600 font-medium hover:text-green-600 transition-colors">Contacto</a>
        </nav>

        {/* Right side: Button */}
        <div>
          <a href="#contacto" className="bg-green-600 hover:bg-green-700 text-white rounded-lg px-5 py-2 font-medium transition-colors flex items-center gap-2 shadow-sm">
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
