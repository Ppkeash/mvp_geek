/**
 * CartSidebar — Zustand-powered slide-out cart panel.
 * Replaces the old CartItem component with a dark-themed Chainzoku design.
 */
import { Dialog, Transition } from "@headlessui/react";
import { Fragment, useCallback, useEffect, useState } from "react";
import Image from "next/image";

import BagIcon from "../../public/icons/BagIcon";
import { useCartStore } from "../../store/cartStore";
import { formatPrice } from "../../data/mockProducts";
import WhatsAppCheckoutModal from "../Checkout/WhatsAppCheckoutModal";

export default function CartSidebar() {
  const { items, removeItem, addItem, deleteItem, getTotal, getItemCount } = useCartStore();
  const [open, setOpen] = useState(false);
  const [animate, setAnimate] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch since Zustand uses localStorage
  useEffect(() => {
    setMounted(true);
  }, []);

  const noOfItems = mounted ? getItemCount() : 0;
  const subtotal = mounted ? getTotal() : 0;

  const handleAnimate = useCallback(() => {
    if (noOfItems === 0) return;
    setAnimate("animate__animated animate__headShake");
  }, [noOfItems]);

  useEffect(() => {
    handleAnimate();
    const timer = setTimeout(() => setAnimate(""), 1000);
    return () => clearTimeout(timer);
  }, [handleAnimate]);

  const handleAddOne = (item: typeof items[0]) => {
    addItem({ ...item, cantidad: 1 });
  };

  const handleRemoveOne = (item: typeof items[0]) => {
    removeItem(item.productoId, item.talla);
  };

  const handleDelete = (item: typeof items[0]) => {
    deleteItem(item.productoId, item.talla);
  };

  const handleCheckout = () => {
    setOpen(false);
    setCheckoutOpen(true);
  };

  return (
    <>
      {/* Cart Icon Button */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Carrito de compras"
          className="text-faded-concrete hover:text-electric-lime transition-colors"
        >
          <BagIcon extraClass="h-8 w-8 sm:h-6 sm:w-6" />
          {noOfItems > 0 && (
            <span
              className={`${animate} absolute text-xs -top-3 -right-3 bg-electric-lime text-black py-1 px-2 rounded-full font-bold`}
            >
              {noOfItems}
            </span>
          )}
        </button>
      </div>

      {/* Slide-out Panel */}
      <Transition show={open} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 z-50 overflow-y-auto"
          onClose={() => setOpen(false)}
        >
          <div className="min-h-screen text-right">
            {/* Backdrop */}
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Dialog.Overlay className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm" />
            </Transition.Child>

            {/* Panel */}
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="translate-x-full"
              enterTo="translate-x-0"
              leave="ease-in duration-200"
              leaveFrom="translate-x-0"
              leaveTo="translate-x-full"
            >
              <div
                className="fixed right-0 top-0 h-full w-full max-w-md bg-deep-shadow border-l border-dark-border shadow-xl flex flex-col"
              >
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-dark-border">
                  <h3 className="text-xl font-display uppercase tracking-tight text-white">
                    🛒 Carrito ({noOfItems})
                  </h3>
                  <button
                    type="button"
                    className="text-gray300 hover:text-white text-2xl outline-none focus:outline-none"
                    onClick={() => setOpen(false)}
                    aria-label="Cerrar carrito"
                  >
                    &#10005;
                  </button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto px-4 py-4">
                  {items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center">
                      <span className="text-6xl mb-4">🛍️</span>
                      <p className="text-faded-concrete text-lg">Tu carrito está vacío</p>
                      <p className="text-gray300 text-sm mt-2">
                        Explora el catálogo y agrega productos
                      </p>
                    </div>
                  ) : (
                    items.map((item) => (
                      <div
                        key={`${item.productoId}-${item.talla}`}
                        className="flex gap-3 py-4 border-b border-dark-border"
                      >
                        {/* Image */}
                        <div className="w-20 h-24 relative flex-shrink-0 overflow-hidden"
                          style={{ borderRadius: "var(--radius-cards)" }}
                        >
                          <Image
                            src={item.imagen}
                            alt={item.nombre}
                            layout="fill"
                            objectFit="cover"
                          />
                        </div>

                        {/* Info */}
                        <div className="flex-grow min-w-0">
                          <p className="text-white text-sm font-medium truncate">
                            {item.nombre}
                          </p>
                          <p className="text-gray300 text-xs mt-0.5">
                            {item.franquicia} · Talla {item.talla}
                          </p>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2 mt-2">
                            <div className="flex border border-dark-border divide-x divide-dark-border">
                              <button
                                onClick={() => handleRemoveOne(item)}
                                className="w-8 h-8 flex items-center justify-center text-faded-concrete hover:bg-dark-card hover:text-electric-lime transition-colors"
                                aria-label="Reducir cantidad"
                              >
                                −
                              </button>
                              <span className="w-8 h-8 flex items-center justify-center text-white text-sm">
                                {item.cantidad}
                              </span>
                              <button
                                onClick={() => handleAddOne(item)}
                                className="w-8 h-8 flex items-center justify-center text-faded-concrete hover:bg-dark-card hover:text-electric-lime transition-colors"
                                aria-label="Aumentar cantidad"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Price & Delete */}
                        <div className="flex flex-col items-end justify-between flex-shrink-0">
                          <button
                            onClick={() => handleDelete(item)}
                            type="button"
                            className="text-gray300 hover:text-crimson-glare text-lg transition-colors"
                            aria-label={`Eliminar ${item.nombre}`}
                          >
                            &#10005;
                          </button>
                          <span className="text-electric-lime font-bold text-sm">
                            {formatPrice(item.precio * item.cantidad)}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                  <div className="border-t border-dark-border p-6 space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-faded-concrete uppercase text-sm tracking-wider">
                        Subtotal
                      </span>
                      <span className="text-electric-lime font-bold text-xl">
                        {formatPrice(subtotal)}
                      </span>
                    </div>

                    <button
                      onClick={handleCheckout}
                      className="w-full btn-pill-accent justify-center text-center py-4 text-base"
                    >
                      📲 Pedir por WhatsApp
                    </button>

                    <p className="text-gray300 text-xs text-center">
                      Envío a coordinar por WhatsApp
                    </p>
                  </div>
                )}
              </div>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>

      {/* WhatsApp Checkout Modal */}
      <WhatsAppCheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </>
  );
}
