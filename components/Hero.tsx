export function Hero() {
  return (
    <section id="inicio" className="min-h-[600px] bg-gradient-to-r from-green-50 to-green-100 py-20 flex items-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-10 items-center relative z-10">
        
        {/* LEFT SIDE CONTENT */}
        <div className="text-center lg:text-left space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Frutas frescas e importadas <br className="hidden md:block"/> 
            para tiendas y distribuidores
          </h1>
          <p className="text-lg md:text-xl text-gray-700">
            Calidad garantizada y atención directa por WhatsApp
          </p>
          <div className="pt-2">
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg text-lg font-medium shadow-md transition-colors">
              Consultar productos
            </button>
          </div>
          <div className="mt-8 pt-4">
            <span className="font-serif italic text-2xl text-gray-500">Siempre contigo</span>
          </div>
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="flex justify-center lg:justify-end relative">
          {/* Mascot Container Placeholder */}
          <div className="w-[380px] h-[380px] bg-gray-200 rounded-xl flex items-center justify-center shadow-lg border-4 border-white transform rotate-2">
            <span className="text-gray-500 font-semibold text-center px-4">
              [Mascot Illustration Placeholder]<br/><br/>
              /public/images/mascot/mayfrut-parrot.png
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
