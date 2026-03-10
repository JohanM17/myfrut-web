export function CTA() {
  return (
    <section className="py-24 bg-gradient-to-r from-green-700 to-green-600 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-md">
          ¿Necesita fruta para su negocio?
        </h2>
        <p className="text-xl md:text-2xl text-green-100 mb-10 font-medium">
          Haga su pedido fácil por WhatsApp
        </p>
        <button className="bg-green-600 hover:bg-green-700 text-white font-bold px-10 py-4 rounded-lg text-lg shadow-lg border border-green-500 hover:border-green-400 transition-colors">
          Pedir por WhatsApp
        </button>
      </div>
    </section>
  );
}
