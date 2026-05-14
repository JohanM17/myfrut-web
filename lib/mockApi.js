/**
 * Mock de base de datos local para el catálogo de frutas.
 * En una aplicación real, estos datos vendrían de una base de datos externa.
 */
const fruitsData = [
  { id: 1, name: "Manzana Roja", price: 2500, image: "/images/fruits/manzana.jpg" },
  { id: 2, name: "Pera", price: 1800, image: "/images/fruits/pera.jpg" },
  { id: 3, name: "Kiwi", price: 3000, image: "/images/fruits/kiwi.jpg" },
  { id: 4, name: "Uvas", price: 4500, image: "/images/fruits/uvas.jpg" },
  { id: 5, name: "Arándanos", price: 6000, image: "/images/fruits/arandanos.jpg" },
  { id: 6, name: "Mandarina", price: 1200, image: "/images/fruits/mandarina.jpg" },
];

/**
 * Función auxiliar para emular el comportamiento de una API (latencia y fallos).
 * @param {any} data - Los datos que la "API" debe devolver en caso de éxito.
 * @param {boolean} shouldFail - Forzar un fallo para pruebas de integración.
 * @returns {Promise} Promesa que resuelve con los datos o rechaza con un error.
 */
const simulateNetworkRequest = (data, shouldFail = false) => {
  return new Promise((resolve, reject) => {
    // Definimos un retraso fijo para simular la latencia de red
    const delay = 800; 

    setTimeout(() => {
      // Generamos una probabilidad del 15% de fallo para testear el manejo de errores en el front
      const isError = Math.random() < 0.15;

      if (isError || shouldFail) {
        // Log específico para debug que indica un fallo crítico del lado del servidor (HTTP 500)
        console.error("HTTP 500: Internal Server Error - Fallo en el servidor simulado.");
        reject(new Error("Hubo un error interno en el servidor. Intente nuevamente en unos minutos."));
      } else {
        // Si no hay error, devolvemos la información solicitada
        resolve(data);
      }
    }, delay);
  });
};

/**
 * Objeto mockApi que expone los métodos públicos para interactuar con los datos.
 */
export const mockApi = {
  /**
   * Obtiene la lista completa de productos del catálogo.
   * Simula una petición GET.
   */
  getFruits: () => {
    return simulateNetworkRequest(fruitsData);
  },

  /**
   * Envía la información capturada en el formulario de contacto.
   * Simula una petición POST y registra los datos recibidos en consola.
   * @param {Object} contactData - Datos del usuario desde el frontend.
   */
  submitContact: (contactData) => {
    //Se simula el que el sevidor recibio los datos correctamente
    console.log("Servidor recibió datos de formulario:", contactData);
    return simulateNetworkRequest({ 
      status: "success", 
      message: "El servidor ha procesado el formulario con éxito." 
    });
  }
};
