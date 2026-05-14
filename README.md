# MayFrut - Distribuidora de Frutas (Parcial I)

Este repositorio contiene el desarrollo del **Parcial I (V Semestre)**. El proyecto consiste en una *Landing Page* dinámica e interactiva para "MayFrut", una tienda distribuidora de frutas frescas e importadas enfocada en ventas a tiendas y negocios.

*Nota de transparencia: El desarrollo del código, la refactorización de componentes y la estructuración del proyecto fueron asistidos por Inteligencia Artificial, con el objetivo de aplicar las mejores prácticas de la industria y cumplir a cabalidad con los criterios técnicos de evaluación del parcial.*

---

## 🚀 Cómo ejecutar el proyecto localmente

Este proyecto está construido con [Next.js](https://nextjs.org/) y estilizado con Tailwind CSS.

1. Instala las dependencias del proyecto:
   ```bash
   npm install
   ```

2. Levanta el servidor de desarrollo:
   ```bash
   npm run dev
   ```

3. Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación.

---

## 🏗️ Organización y Arquitectura

El proyecto fue estructurado pensando en la escalabilidad, la separación de responsabilidades (Clean Code) y la semántica web:

- `/app/page.tsx`: Es el componente principal (`<main>`). Funciona como el "orquestador" de la página y maneja el estado global del formulario de contacto (técnica de *Lifting State Up*).
- `/components/`: Directorio que contiene todos los bloques modulares de la interfaz (`Hero`, `Navbar`, `Products`, `Catalog`, `ContactSidebar`, etc.).
- `/lib/mockApi.js`: Contiene la lógica asíncrona que simula el backend, la base de datos y los tiempos de latencia reales.
- `/public/images/`: Almacena todos los recursos estáticos optimizados.

### Criterios de Evaluación Cubiertos

1. **Semántica HTML5 (15%):** Sustitución de `<div>` genéricos por etiquetas con valor semántico (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
2. **Diseño Responsivo (15%):** Interfaz fluida sin desbordamientos horizontales. Incluye menú tipo "hamburguesa" y ocultamiento inteligente de elementos pesados en pantallas móviles.
3. **Usabilidad UX/UI (25%):** 
   - Etiquetas `<form>` con atributos `required` y `type` correctos.
   - Indicadores visuales de carga (spinners).
   - "Estados vacíos" descriptivos cuando no hay datos.
   - Alerta de confirmación nativa para acciones irreversibles (botón "Limpiar formulario").
4. **API Simulada (25%):** Implementación de Promesas para emular operaciones de red.

---

## 🔌 Documentación de la Mock API

Para cumplir con el requerimiento de consumo de datos dinámicos (fetch y carga en el DOM), se construyó un módulo que emula una API RESTful. Este módulo incluye latencia controlada (800ms) y fallos aleatorios.

### 1. Consultar Catálogo (GET)

Simula una petición `GET` para traer el listado de productos disponibles.

- **Método/Función:** `mockApi.getFruits()`
- **Comportamiento Técnico:** 
  - Retorna un arreglo de objetos representando el inventario.
  - Implementa un **15% de probabilidad de error** (simulando un fallo de red o error 500) para demostrar la robustez del frontend en el manejo de excepciones.
  
- **Ejemplo de Respuesta Exitosa:**
  ```json
  [
    { 
      "id": 1, 
      "name": "Manzana Roja", 
      "price": 2500, 
      "image": "/images/fruits/manzana.jpg" 
    }
  ]
  ```

### 2. Enviar Solicitud de Cotización (POST)

Simula una petición `POST` para enviar los datos capturados en el Sidebar de contacto hacia el backend.

- **Método/Función:** `mockApi.submitContact(formData)`
- **Payload Esperado:**
  ```json
  {
    "name": "Johan",
    "email": "johan@ejemplo.com",
    "phone": "3000000000",
    "message": "Solicito información sobre distribución."
  }
  ```
- **Comportamiento Técnico:** 
  - Valida la recepción de la información.
  - Genera una latencia artificial de 1.5 segundos para permitir al usuario ver el estado de "Procesando..." en el botón, finalizando con una respuesta de éxito (200 OK) que cierra automáticamente el panel.
