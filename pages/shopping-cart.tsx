import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { GetStaticProps } from "next";

import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import LeftArrow from "../public/icons/LeftArrow";
import WhatsAppCheckoutModal from "../components/Checkout/WhatsAppCheckoutModal";
import AnimatedTextReveal from "../components/Util/AnimatedTextReveal";
import { useCartStore } from "../store/cartStore";
import { formatPrice } from "../data/mockProducts";

const ShoppingCartPage = () => {
  const { items, addItem, removeItem, deleteItem, clearCart, getTotal } =
    useCartStore();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const subtotal = mounted ? getTotal() : 0;

  const handleAddOne = (item: typeof items[0]) => {
    addItem({ ...item, cantidad: 1 });
  };

  const handleRemoveOne = (item: typeof items[0]) => {
    removeItem(item.productoId, item.talla);
  };

  const handleDeleteItem = (item: typeof items[0]) => {
    deleteItem(item.productoId, item.talla);
  };

  return (
    <div>
      {/* ===== Head Section ===== */}
      <Header title="Carrito - GEEK DROP" />

      <main id="main-content">
        {/* ===== Heading & Continue Shopping ===== */}
        <div className="app-max-width px-4 sm:px-8 md:px-20 w-full border-t border-dark-border">
          <AnimatedTextReveal
            as="h1"
            className="text-2xl sm:text-4xl text-center sm:text-left mt-6 mb-2 font-display uppercase tracking-tight text-white"
          >
            🛒 Carrito de Compras
          </AnimatedTextReveal>
          <div className="mt-6 mb-3">
            <Link href="/">
              <a className="inline-flex items-center gap-2 text-faded-concrete hover:text-electric-lime transition-colors">
                <LeftArrow size="sm" extraClass="inline-block" />
                Seguir comprando
              </a>
            </Link>
          </div>
        </div>

        {/* ===== Cart Table Section ===== */}
        <div className="app-max-width px-4 sm:px-8 md:px-20 mb-14 flex flex-col lg:flex-row">
          <div className="h-full w-full lg:w-4/6 mr-4">
            {/* Table */}
            <table className="w-full mb-6">
              <thead>
                <tr className="border-t border-b border-dark-border">
                  <th className="font-normal text-left sm:text-center py-3 text-faded-concrete text-sm uppercase tracking-wider">
                    Producto
                  </th>
                  <th className="font-normal py-3 hidden sm:table-cell text-right text-faded-concrete text-sm uppercase tracking-wider">
                    Precio
                  </th>
                  <th className="font-normal py-3 text-faded-concrete text-sm uppercase tracking-wider">
                    Cantidad
                  </th>
                  <th className="font-normal py-3 text-right text-faded-concrete text-sm uppercase tracking-wider">
                    Total
                  </th>
                  <th className="font-normal py-3 text-right" style={{ minWidth: "3rem" }}></th>
                </tr>
              </thead>
              <tbody>
                {(!mounted || items.length === 0) ? (
                  <tr className="w-full text-center h-60 border-b border-dark-border">
                    <td colSpan={5} className="text-faded-concrete">
                      <div className="flex flex-col items-center justify-center">
                        <span className="text-6xl mb-4">🛍️</span>
                        <p className="text-lg">Tu carrito está vacío</p>
                        <Link href="/product-category/all">
                          <a className="btn-pill-accent mt-4 text-sm">
                            Explorar catálogo
                          </a>
                        </Link>
                      </div>
                    </td>
                  </tr>
                ) : (
                  items.map((item) => (
                    <tr
                      className="border-b border-dark-border"
                      key={`${item.productoId}-${item.talla}`}
                    >
                      <td className="py-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                        <Link href={`/products/${item.slug}`}>
                          <a className="flex-shrink-0">
                            <div
                              className="w-20 h-24 relative overflow-hidden"
                              style={{ borderRadius: "var(--radius-cards)" }}
                            >
                              <Image
                                src={item.imagen}
                                alt={item.nombre}
                                layout="fill"
                                objectFit="cover"
                              />
                            </div>
                          </a>
                        </Link>
                        <div>
                          <Link href={`/products/${item.slug}`}>
                            <a className="text-white hover:text-electric-lime transition-colors font-medium">
                              {item.nombre}
                            </a>
                          </Link>
                          <p className="text-gray300 text-xs mt-1">
                            {item.franquicia} · Talla {item.talla}
                          </p>
                        </div>
                      </td>
                      <td className="text-right text-gray400 hidden sm:table-cell">
                        {formatPrice(item.precio)}
                      </td>
                      <td>
                        <div className="w-auto mx-auto flex border border-dark-border divide-x divide-dark-border">
                          <button
                            onClick={() => handleRemoveOne(item)}
                            className="w-10 h-10 flex items-center justify-center text-faded-concrete hover:bg-dark-card hover:text-electric-lime transition-colors"
                            aria-label="Reducir cantidad"
                          >
                            −
                          </button>
                          <span className="w-10 h-10 flex items-center justify-center text-white">
                            {item.cantidad}
                          </span>
                          <button
                            onClick={() => handleAddOne(item)}
                            className="w-10 h-10 flex items-center justify-center text-faded-concrete hover:bg-dark-card hover:text-electric-lime transition-colors"
                            aria-label="Aumentar cantidad"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="text-right">
                        <span className="text-electric-lime font-bold">
                          {formatPrice(item.precio * item.cantidad)}
                        </span>
                      </td>
                      <td className="text-right" style={{ minWidth: "3rem" }}>
                        <button
                          onClick={() => handleDeleteItem(item)}
                          type="button"
                          className="text-gray300 hover:text-crimson-glare focus:outline-none text-xl transition-colors"
                          aria-label={`Eliminar ${item.nombre}`}
                        >
                          &#10005;
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            {mounted && items.length > 0 && (
              <button
                onClick={clearCart}
                className="text-sm text-gray300 hover:text-crimson-glare border border-dark-border px-4 py-2 transition-colors"
              >
                Vaciar carrito
              </button>
            )}
          </div>

          {/* Cart Totals Sidebar */}
          {mounted && items.length > 0 && (
            <div className="h-full w-full lg:w-4/12 mt-10 lg:mt-0">
              <div
                className="border border-dark-border p-6 space-y-4"
                style={{ borderRadius: "var(--radius-cards)" }}
              >
                <h2 className="text-xl font-display uppercase tracking-tight text-white">
                  Resumen
                </h2>

                <div className="border-t border-dark-border pt-4 flex justify-between">
                  <span className="text-faded-concrete uppercase text-sm">Subtotal</span>
                  <span className="text-white">{formatPrice(subtotal)}</span>
                </div>

                <div className="pt-2">
                  <span className="text-faded-concrete uppercase text-sm">Envío</span>
                  <p className="text-gray300 text-xs mt-1">
                    📦 A coordinar por WhatsApp
                  </p>
                </div>

                <div className="border-t border-dark-border pt-4 flex justify-between">
                  <span className="text-white font-bold text-lg">Total</span>
                  <span className="text-electric-lime font-bold text-xl">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <button
                  onClick={() => setCheckoutOpen(true)}
                  className="w-full btn-pill-accent justify-center text-center py-4 text-base"
                  disabled={items.length < 1}
                >
                  📲 Pedir por WhatsApp
                </button>

                <p className="text-gray300 text-xs text-center">
                  Tu pedido se enviará formateado a nuestro WhatsApp
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ===== Footer Section ===== */}
      <Footer />

      {/* ===== WhatsApp Checkout Modal ===== */}
      <WhatsAppCheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </div>
  );
};

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      messages: (await import(`../messages/common/${locale}.json`)).default,
    },
  };
};

export default ShoppingCartPage;
