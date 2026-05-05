/**
 * Tenant Configuration — Centralized config for the storefront.
 * These values are configurable per client in the multi-tenant SaaS model.
 * All UI text that references contact/store info should consume from here.
 */
export const tenantConfig = {
  /** Store display name */
  storeName: process.env.NEXT_PUBLIC_TIENDA_NOMBRE || "GEEK DROP",

  /** Tenant ID in the database */
  tenantId: process.env.NEXT_PUBLIC_TENANT_ID || "default-tenant-id",

  /** WhatsApp number with country code (no '+') */
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMERO || "573000000000",

  /** Public storefront URL */
  storefrontUrl: process.env.NEXT_PUBLIC_STOREFRONT_URL || "https://geekdrop.store",

  /** Currency symbol */
  currency: "$",

  /** Currency code (COP, USD, etc.) */
  currencyCode: "COP",

  /** Shipping note */
  shippingNote: "📦 + Envío a coordinar",

  /** Social media URLs */
  social: {
    instagram: "https://www.instagram.com/geekdrop.co",
    facebook: "https://www.facebook.com/geekdrop.co",
    whatsappLink: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMERO || "573000000000"}`,
  },

  /** Contact info */
  contact: {
    email: "hola@geekdrop.store",
    phone: "+57 300 000 0000",
    city: "Colombia",
  },

  /** Footer navigation links */
  footerLinks: {
    tienda: [
      { label: "Catálogo", href: "/product-category/all" },
      { label: "Camisetas", href: "/product-category/camisetas" },
      { label: "Hoodies", href: "/product-category/hoodies" },
      { label: "Novedades", href: "/product-category/new-arrivals" },
    ],
    ayuda: [
      { label: "Envíos", href: "/coming-soon" },
      { label: "Preguntas Frecuentes", href: "/coming-soon" },
      { label: "Términos y Condiciones", href: "/coming-soon" },
      { label: "Política de Privacidad", href: "/coming-soon" },
    ],
    empresa: [
      { label: "Sobre Nosotros", href: "/coming-soon" },
      { label: "Contacto", href: "/coming-soon" },
    ],
  },
} as const;
