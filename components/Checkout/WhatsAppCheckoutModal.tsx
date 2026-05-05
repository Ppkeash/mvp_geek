/**
 * WhatsApp Checkout Modal — FR-1.4
 * Simple modal form that collects name & city, then generates the WhatsApp link.
 */
import { Fragment, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { useCartStore, CartItem } from "../../store/cartStore";
import {
  CheckoutFormData,
  validateCheckoutForm,
  openWhatsAppOrder,
} from "../../lib/whatsappCheckout";
import { formatPrice } from "../../data/mockProducts";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function WhatsAppCheckoutModal({ isOpen, onClose }: Props) {
  const { items, getTotal, clearCart } = useCartStore();
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [nota, setNota] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [orderSent, setOrderSent] = useState(false);

  const total = getTotal();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formData: CheckoutFormData = { nombre, ciudad, nota };
    const validationError = validateCheckoutForm(formData);

    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    openWhatsAppOrder(items, formData);
    setOrderSent(true);
    clearCart();
  };

  const handleClose = () => {
    setOrderSent(false);
    setNombre("");
    setCiudad("");
    setNota("");
    setError(null);
    onClose();
  };

  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="fixed inset-0 z-50 overflow-y-auto"
        onClose={handleClose}
      >
        <div className="min-h-screen flex items-center justify-center px-4">
          {/* Overlay */}
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Dialog.Overlay className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm" />
          </Transition.Child>

          {/* Modal Content */}
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <div className="relative w-full max-w-md bg-deep-shadow border border-dark-border p-6 mx-auto"
              style={{ borderRadius: "var(--radius-cards)" }}
            >
              {!orderSent ? (
                <>
                  {/* Header */}
                  <div className="flex justify-between items-center mb-6">
                    <Dialog.Title className="text-xl font-display uppercase tracking-tight text-white">
                      Confirmar Pedido
                    </Dialog.Title>
                    <button
                      onClick={handleClose}
                      className="text-gray300 hover:text-white text-2xl"
                      aria-label="Cerrar"
                    >
                      &#10005;
                    </button>
                  </div>

                  {/* Order Summary */}
                  <div className="border border-dark-border p-4 mb-6" style={{ borderRadius: "var(--radius-cards)" }}>
                    <p className="text-faded-concrete text-sm mb-2">Resumen del pedido:</p>
                    {items.map((item) => (
                      <div
                        key={`${item.productoId}-${item.talla}`}
                        className="flex justify-between text-sm mb-1"
                      >
                        <span className="text-white">
                          {item.cantidad}x {item.nombre}{" "}
                          <span className="text-gray300">({item.talla})</span>
                        </span>
                        <span className="text-electric-lime">
                          {formatPrice(item.precio * item.cantidad)}
                        </span>
                      </div>
                    ))}
                    <div className="border-t border-dark-border mt-3 pt-3 flex justify-between font-bold">
                      <span className="text-white">Total</span>
                      <span className="text-electric-lime text-lg">
                        {formatPrice(total)}
                      </span>
                    </div>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                      <div className="bg-crimson-glare bg-opacity-20 border border-crimson-glare text-crimson-glare text-sm p-3"
                        style={{ borderRadius: "var(--radius-cards)" }}
                      >
                        {error}
                      </div>
                    )}

                    <div>
                      <label htmlFor="checkout-nombre" className="block text-sm text-faded-concrete mb-1">
                        Nombre completo *
                      </label>
                      <input
                        id="checkout-nombre"
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        placeholder="Tu nombre"
                        className="w-full bg-dark-card border border-dark-border text-white px-4 py-3 outline-none focus:border-electric-lime transition-colors"
                        style={{ borderRadius: "var(--radius-cards)" }}
                        required
                        minLength={3}
                      />
                    </div>

                    <div>
                      <label htmlFor="checkout-ciudad" className="block text-sm text-faded-concrete mb-1">
                        Ciudad de envío *
                      </label>
                      <input
                        id="checkout-ciudad"
                        type="text"
                        value={ciudad}
                        onChange={(e) => setCiudad(e.target.value)}
                        placeholder="Ej: Bogotá, Medellín..."
                        className="w-full bg-dark-card border border-dark-border text-white px-4 py-3 outline-none focus:border-electric-lime transition-colors"
                        style={{ borderRadius: "var(--radius-cards)" }}
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="checkout-nota" className="block text-sm text-faded-concrete mb-1">
                        Nota adicional (opcional)
                      </label>
                      <textarea
                        id="checkout-nota"
                        value={nota}
                        onChange={(e) => setNota(e.target.value)}
                        placeholder="Instrucciones especiales..."
                        rows={2}
                        className="w-full bg-dark-card border border-dark-border text-white px-4 py-3 outline-none focus:border-electric-lime transition-colors resize-none"
                        style={{ borderRadius: "var(--radius-cards)" }}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full btn-pill-accent justify-center text-center py-4 text-lg"
                    >
                      📲 Pedir por WhatsApp
                    </button>

                    <p className="text-gray300 text-xs text-center">
                      Se abrirá WhatsApp con tu pedido pre-llenado
                    </p>
                  </form>
                </>
              ) : (
                /* ── Order Confirmation ── */
                <div className="text-center py-8">
                  <div className="text-6xl mb-4">🎉</div>
                  <h3 className="text-2xl font-display uppercase text-electric-lime mb-4">
                    ¡Pedido Enviado!
                  </h3>
                  <p className="text-faded-concrete mb-6 leading-relaxed">
                    Tu pedido se ha abierto en WhatsApp. <br />
                    <strong className="text-white">Envía el mensaje</strong> para que
                    nuestro equipo lo procese.
                  </p>
                  <div className="bg-dark-card border border-dark-border p-4 mb-6 text-left"
                    style={{ borderRadius: "var(--radius-cards)" }}
                  >
                    <p className="text-sm text-faded-concrete mb-2">📋 Próximos pasos:</p>
                    <ol className="text-sm text-white space-y-1 list-decimal list-inside">
                      <li>Envía el mensaje en WhatsApp</li>
                      <li>Nuestro equipo confirmará disponibilidad</li>
                      <li>Te indicamos opciones de pago y envío</li>
                    </ol>
                  </div>
                  <button
                    onClick={handleClose}
                    className="btn-pill-accent px-8"
                  >
                    Cerrar
                  </button>
                </div>
              )}
            </div>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}
