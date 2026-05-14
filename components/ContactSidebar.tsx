"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { mockApi } from "@/lib/mockApi";

interface ContactSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Componente de formulario lateral (Sidebar).
 * Implementa peticiones POST simuladas, validación de campos y estados de carga.
 */
export function ContactSidebar({ isOpen, onClose }: ContactSidebarProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  
  // Estado para manejar el ciclo de vida de la petición (idle, loading, success, error)
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      // Llamada al endpoint POST simulado
      await mockApi.submitContact(formData);
      setStatus("success");
      
      // Feedback visual antes de cerrar automáticamente
      setTimeout(() => {
        onClose();
        setStatus("idle");
        setFormData({ name: "", email: "", phone: "", message: "" });
      }, 2500);
    } catch (error) {
      setStatus("error");
      // Permitimos reintentar después de un error
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Fondo oscuro con desenfoque (Backdrop) */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={status === "loading" ? undefined : onClose}
            className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm cursor-pointer"
          />

          {/* Panel Lateral (Sidebar) */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl p-8 overflow-y-auto flex flex-col"
          >
            <div className="flex justify-between items-center mb-10">
              <div>
                <h2 className="text-3xl font-bold text-gray-800">Contacto</h2>
                <p className="text-green-600 font-medium">Solicita información personalizada</p>
              </div>
              <button 
                onClick={onClose} 
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-800"
                aria-label="Cerrar formulario"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 flex-grow">
              {/* Uso correcto de Labels y Semántica HTML5 */}
              <div className="space-y-1">
                <label htmlFor="form-name" className="text-sm font-bold text-gray-700 ml-1">Nombre Completo</label>
                <input 
                  type="text" 
                  id="form-name" 
                  name="name"
                  required
                  placeholder="Ej: Juan Pérez"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  disabled={status === "loading"}
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="form-email" className="text-sm font-bold text-gray-700 ml-1">Correo Electrónico</label>
                <input 
                  type="email" 
                  id="form-email" 
                  name="email"
                  required
                  placeholder="juan@ejemplo.com"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  disabled={status === "loading"}
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="form-phone" className="text-sm font-bold text-gray-700 ml-1">Teléfono / WhatsApp</label>
                <input 
                  type="tel" 
                  id="form-phone" 
                  name="phone"
                  required
                  placeholder="+57 300 000 0000"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  disabled={status === "loading"}
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="form-message" className="text-sm font-bold text-gray-700 ml-1">Mensaje o Interés</label>
                <textarea 
                  id="form-message" 
                  name="message"
                  rows={4}
                  required
                  placeholder="Cuéntanos qué productos te interesan..."
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  disabled={status === "loading"}
                />
              </div>

              {/* BOTONES DE ACCIÓN */}
              <div className="pt-4 space-y-3">
                <button 
                  type="submit" 
                  disabled={status === "loading" || status === "success"}
                  className={`w-full py-4 rounded-2xl font-bold text-lg text-white shadow-lg transition-all transform active:scale-95 flex items-center justify-center gap-2 ${
                    status === "loading" ? "bg-gray-400 cursor-not-allowed" : 
                    status === "success" ? "bg-emerald-500" : "bg-green-600 hover:bg-green-700"
                  }`}
                >
                  {status === "loading" ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Procesando...
                    </>
                  ) : status === "success" ? "¡Mensaje Enviado!" : "Enviar Solicitud"}
                </button>

                <button 
                  type="button"
                  onClick={() => {
                    if (window.confirm("¿Estás seguro de que deseas limpiar todos los campos del formulario? Esta acción no se puede deshacer.")) {
                      setFormData({ name: "", email: "", phone: "", message: "" });
                    }
                  }}
                  disabled={status === "loading"}
                  className="w-full py-2 text-gray-400 hover:text-red-500 text-sm font-medium transition-colors"
                >
                  Limpiar formulario
                </button>
              </div>

              {/* Feedback de error */}
              <AnimatePresence>
                {status === "error" && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-500 text-sm font-medium text-center bg-red-50 py-2 rounded-lg"
                  >
                    Error al enviar. Inténtalo nuevamente.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>

            <footer className="mt-8 text-center">
              <p className="text-xs text-gray-400">
                Tus datos están protegidos y serán usados únicamente para contacto comercial.
              </p>
            </footer>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
