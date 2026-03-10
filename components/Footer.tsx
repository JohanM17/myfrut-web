export function Footer() {
  return (
    <footer className="py-10 bg-gray-100 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-gray-500 font-serif italic text-2xl mb-4">
          Siempre contigo
        </p>
        <p className="text-xs text-gray-400 mt-6">
          &copy; {new Date().getFullYear()} MayFrut. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
