/**
 * Checkout Page — Redirects to WhatsApp checkout flow.
 * The old Stripe/traditional checkout is replaced by the WhatsApp modal.
 */
import { useEffect, useState } from "react";
import { GetStaticProps } from "next";
import { useRouter } from "next/router";

import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import WhatsAppCheckoutModal from "../components/Checkout/WhatsAppCheckoutModal";
import AnimatedTextReveal from "../components/Util/AnimatedTextReveal";
import { useCartStore } from "../store/cartStore";
import { formatPrice } from "../data/mockProducts";

const CheckoutPage = () => {
  const router = useRouter();
  const { items, getTotal, getItemCount } = useCartStore();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const total = mounted ? getTotal() : 0;
  const itemCount = mounted ? getItemCount() : 0;

  // Auto-open checkout modal if cart has items
  useEffect(() => {
    if (mounted && itemCount > 0) {
      setCheckoutOpen(true);
    }
  }, [mounted, itemCount]);

  const handleClose = () => {
    setCheckoutOpen(false);
    router.push("/");
  };

  return (
    <div>
      <Header title="Checkout - GEEK DROP" />

      <main id="main-content" className="min-h-screen flex items-center justify-center">
        <div className="app-max-width app-x-padding text-center py-20">
          {mounted && itemCount === 0 ? (
            <div>
              <span className="text-6xl block mb-4">🛍️</span>
              <AnimatedTextReveal
                as="h1"
                className="text-3xl font-display uppercase tracking-tight text-white mb-4"
              >
                Carrito vacío
              </AnimatedTextReveal>
              <p className="text-faded-concrete mb-6">
                No tienes productos en tu carrito.
              </p>
              <button
                onClick={() => router.push("/product-category/all")}
                className="btn-pill-accent"
              >
                Explorar catálogo
              </button>
            </div>
          ) : (
            <div>
              <AnimatedTextReveal
                as="h1"
                className="text-3xl font-display uppercase tracking-tight text-white mb-4"
              >
                Finalizar Pedido
              </AnimatedTextReveal>
              <p className="text-faded-concrete mb-6">
                {itemCount} producto{itemCount !== 1 ? "s" : ""} · Total:{" "}
                <span className="text-electric-lime font-bold">
                  {formatPrice(total)}
                </span>
              </p>
              <button
                onClick={() => setCheckoutOpen(true)}
                className="btn-pill-accent text-lg px-12 py-4"
              >
                📲 Pedir por WhatsApp
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />

      <WhatsAppCheckoutModal
        isOpen={checkoutOpen}
        onClose={handleClose}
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

export default CheckoutPage;
