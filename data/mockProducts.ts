/**
 * Mock Products & Variants — Replicates exactly the relational schema
 * from ecosistema_ecommerce_docs.md (Section 5: productos + variantes).
 * Uses anime franchises coherent with the Chainzoku/Streetwear theme.
 */

// ── Types matching the DB schema ──

export type Variante = {
  id: string;
  producto_id: string;
  talla: "XS" | "S" | "M" | "L" | "XL" | "XXL";
  stock: number;
};

export type Producto = {
  id: string;
  tenant_id: string;
  nombre: string;
  slug: string;
  descripcion: string;
  precio: number; // Integer in COP
  franquicia: string;
  tipo_prenda: string;
  imagenes: string[]; // URLs array
  activo: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  variantes?: Variante[];
};

// ── Default Tenant ID ──
const TENANT_ID = "a1b2c3d4-e5f6-7890-abcd-ef1234567890";

// ── Helper to generate UUID-like IDs ──
const uid = (n: number) => `prod-${String(n).padStart(4, "0")}`;
const vid = (prodN: number, i: number) => `var-${String(prodN).padStart(4, "0")}-${i}`;

// ── MOCK VARIANTES ──
export const mockVariantes: Variante[] = [];

// ── MOCK PRODUCTOS ──
export const mockProductos: Producto[] = [
  // ═══════════════════════════════════════
  // JUJUTSU KAISEN
  // ═══════════════════════════════════════
  {
    id: uid(1),
    tenant_id: TENANT_ID,
    nombre: "Camiseta Itadori Sukuna",
    slug: "camiseta-itadori-sukuna",
    descripcion: "Camiseta oversize con estampado de Sukuna en la espalda. Algodón 100%, estilo streetwear pesado. Diseño exclusivo con efecto de sello maldito.",
    precio: 65000,
    franquicia: "Jujutsu Kaisen",
    tipo_prenda: "Camiseta",
    imagenes: ["/bg-img/banner_minipage2.jpg", "/bg-img/banner_minipage3.jpg"],
    activo: true,
    deleted_at: null,
    created_at: "2026-04-20T10:00:00Z",
    updated_at: "2026-04-20T10:00:00Z",
  },
  {
    id: uid(2),
    tenant_id: TENANT_ID,
    nombre: "Hoodie Gojo Satoru Infinity",
    slug: "hoodie-gojo-satoru-infinity",
    descripcion: "Hoodie premium con diseño de Gojo y el Infinito. Tela gruesa con capucha doble. Estampado reflectivo en la oscuridad.",
    precio: 120000,
    franquicia: "Jujutsu Kaisen",
    tipo_prenda: "Hoodie",
    imagenes: ["/bg-img/banner_minipage1.jpg", "/bg-img/banner_minipage2.jpg"],
    activo: true,
    deleted_at: null,
    created_at: "2026-04-21T10:00:00Z",
    updated_at: "2026-04-21T10:00:00Z",
  },

  // ═══════════════════════════════════════
  // STUDIO GHIBLI
  // ═══════════════════════════════════════
  {
    id: uid(3),
    tenant_id: TENANT_ID,
    nombre: "Camiseta Totoro Forest Spirit",
    slug: "camiseta-totoro-forest-spirit",
    descripcion: "Camiseta con estampado minimalista de Totoro entre el bosque. Corte regular, algodón orgánico. Perfecta para el vibes chill.",
    precio: 55000,
    franquicia: "Studio Ghibli",
    tipo_prenda: "Camiseta",
    imagenes: ["/bg-img/banner_minipage3.jpg", "/bg-img/banner_minipage1.jpg"],
    activo: true,
    deleted_at: null,
    created_at: "2026-04-22T10:00:00Z",
    updated_at: "2026-04-22T10:00:00Z",
  },
  {
    id: uid(4),
    tenant_id: TENANT_ID,
    nombre: "Hoodie Sin Cara No Face",
    slug: "hoodie-sin-cara-no-face",
    descripcion: "Hoodie con bordado artesanal de Sin Cara (No Face) de Spirited Away. Tela fleece premium, color negro profundo.",
    precio: 130000,
    franquicia: "Studio Ghibli",
    tipo_prenda: "Hoodie",
    imagenes: ["/bg-img/banner_minipage2.jpg", "/bg-img/banner_minipage3.jpg"],
    activo: true,
    deleted_at: null,
    created_at: "2026-04-23T10:00:00Z",
    updated_at: "2026-04-23T10:00:00Z",
  },

  // ═══════════════════════════════════════
  // NARUTO
  // ═══════════════════════════════════════
  {
    id: uid(5),
    tenant_id: TENANT_ID,
    nombre: "Camiseta Akatsuki Cloud",
    slug: "camiseta-akatsuki-cloud",
    descripcion: "Camiseta negra con nubes rojas de Akatsuki estampadas en técnica sublimación. El clásico que nunca pasa de moda.",
    precio: 60000,
    franquicia: "Naruto",
    tipo_prenda: "Camiseta",
    imagenes: ["/bg-img/banner_minipage1.jpg", "/bg-img/banner_minipage3.jpg"],
    activo: true,
    deleted_at: null,
    created_at: "2026-04-24T10:00:00Z",
    updated_at: "2026-04-24T10:00:00Z",
  },
  {
    id: uid(6),
    tenant_id: TENANT_ID,
    nombre: "Jogger Konoha Village",
    slug: "jogger-konoha-village",
    descripcion: "Jogger streetwear con símbolo de Konoha bordado. Tela jogger premium, bolsillos con cierre. Ideal para el fit completo.",
    precio: 95000,
    franquicia: "Naruto",
    tipo_prenda: "Jogger",
    imagenes: ["/bg-img/banner_minipage2.jpg", "/bg-img/banner_minipage1.jpg"],
    activo: true,
    deleted_at: null,
    created_at: "2026-04-25T10:00:00Z",
    updated_at: "2026-04-25T10:00:00Z",
  },

  // ═══════════════════════════════════════
  // DEMON SLAYER
  // ═══════════════════════════════════════
  {
    id: uid(7),
    tenant_id: TENANT_ID,
    nombre: "Camiseta Tanjiro Water Breathing",
    slug: "camiseta-tanjiro-water-breathing",
    descripcion: "Camiseta con arte de Tanjiro ejecutando la respiración del agua. Estampado con efecto acuarela sobre tela negra.",
    precio: 62000,
    franquicia: "Demon Slayer",
    tipo_prenda: "Camiseta",
    imagenes: ["/bg-img/banner_minipage3.jpg", "/bg-img/banner_minipage2.jpg"],
    activo: true,
    deleted_at: null,
    created_at: "2026-04-26T10:00:00Z",
    updated_at: "2026-04-26T10:00:00Z",
  },
  {
    id: uid(8),
    tenant_id: TENANT_ID,
    nombre: "Saco Haori Rengoku",
    slug: "saco-haori-rengoku",
    descripcion: "Saco abierto inspirado en el haori de Rengoku. Patrón de llamas en degradado. Material liviano para capas de streetwear.",
    precio: 110000,
    franquicia: "Demon Slayer",
    tipo_prenda: "Saco",
    imagenes: ["/bg-img/banner_minipage1.jpg", "/bg-img/banner_minipage2.jpg"],
    activo: true,
    deleted_at: null,
    created_at: "2026-04-27T10:00:00Z",
    updated_at: "2026-04-27T10:00:00Z",
  },

  // ═══════════════════════════════════════
  // EVANGELION
  // ═══════════════════════════════════════
  {
    id: uid(9),
    tenant_id: TENANT_ID,
    nombre: "Camiseta EVA Unit 01",
    slug: "camiseta-eva-unit-01",
    descripcion: "Camiseta con silueta del EVA Unit 01 en verde y morado. Diseño retrofuturista con tipografía NERV. Para los que saben.",
    precio: 68000,
    franquicia: "Evangelion",
    tipo_prenda: "Camiseta",
    imagenes: ["/bg-img/banner_minipage2.jpg", "/bg-img/banner_minipage1.jpg"],
    activo: true,
    deleted_at: null,
    created_at: "2026-04-28T10:00:00Z",
    updated_at: "2026-04-28T10:00:00Z",
  },
  {
    id: uid(10),
    tenant_id: TENANT_ID,
    nombre: "Gorra NERV Tactical",
    slug: "gorra-nerv-tactical",
    descripcion: "Gorra dad-cap con logo de NERV bordado. Ajuste de hebilla metálica. Estilo militar-futurista para completar el fit.",
    precio: 45000,
    franquicia: "Evangelion",
    tipo_prenda: "Gorra",
    imagenes: ["/bg-img/banner_minipage3.jpg", "/bg-img/banner_minipage2.jpg"],
    activo: true,
    deleted_at: null,
    created_at: "2026-04-29T10:00:00Z",
    updated_at: "2026-04-29T10:00:00Z",
  },

  // ═══════════════════════════════════════
  // DRAGON BALL
  // ═══════════════════════════════════════
  {
    id: uid(11),
    tenant_id: TENANT_ID,
    nombre: "Hoodie Capsule Corp",
    slug: "hoodie-capsule-corp",
    descripcion: "Hoodie con logo retro de Capsule Corp. Estilo Trunks del futuro. Tela gruesa, capucha con cordón metálico.",
    precio: 115000,
    franquicia: "Dragon Ball",
    tipo_prenda: "Hoodie",
    imagenes: ["/bg-img/banner_minipage1.jpg", "/bg-img/banner_minipage3.jpg"],
    activo: true,
    deleted_at: null,
    created_at: "2026-04-30T10:00:00Z",
    updated_at: "2026-04-30T10:00:00Z",
  },
  {
    id: uid(12),
    tenant_id: TENANT_ID,
    nombre: "Camiseta Vegeta Pride",
    slug: "camiseta-vegeta-pride",
    descripcion: "Camiseta con Vegeta en modo Ultra Ego. Estampado DTF premium con detalles en foil plateado. El orgullo Saiyan.",
    precio: 62000,
    franquicia: "Dragon Ball",
    tipo_prenda: "Camiseta",
    imagenes: ["/bg-img/banner_minipage2.jpg", "/bg-img/banner_minipage3.jpg"],
    activo: true,
    deleted_at: null,
    created_at: "2026-05-01T10:00:00Z",
    updated_at: "2026-05-01T10:00:00Z",
  },

  // ═══════════════════════════════════════
  // ONE PIECE
  // ═══════════════════════════════════════
  {
    id: uid(13),
    tenant_id: TENANT_ID,
    nombre: "Camiseta Luffy Gear 5",
    slug: "camiseta-luffy-gear-5",
    descripcion: "Camiseta con arte exclusivo de Luffy en Gear 5 / Nika. Estampado con efecto distorsión. El despertar definitivo.",
    precio: 70000,
    franquicia: "One Piece",
    tipo_prenda: "Camiseta",
    imagenes: ["/bg-img/banner_minipage1.jpg", "/bg-img/banner_minipage2.jpg"],
    activo: true,
    deleted_at: null,
    created_at: "2026-05-02T10:00:00Z",
    updated_at: "2026-05-02T10:00:00Z",
  },
  {
    id: uid(14),
    tenant_id: TENANT_ID,
    nombre: "Hoodie Zoro Three Swords",
    slug: "hoodie-zoro-three-swords",
    descripcion: "Hoodie con estampado de Zoro y las tres katanas. Diseño en tinta japonesa sobre tela negra premium.",
    precio: 125000,
    franquicia: "One Piece",
    tipo_prenda: "Hoodie",
    imagenes: ["/bg-img/banner_minipage3.jpg", "/bg-img/banner_minipage1.jpg"],
    activo: true,
    deleted_at: null,
    created_at: "2026-05-03T10:00:00Z",
    updated_at: "2026-05-03T10:00:00Z",
  },

  // ═══════════════════════════════════════
  // ATTACK ON TITAN
  // ═══════════════════════════════════════
  {
    id: uid(15),
    tenant_id: TENANT_ID,
    nombre: "Camiseta Survey Corps",
    slug: "camiseta-survey-corps",
    descripcion: "Camiseta con las alas de la libertad del Survey Corps. Estampado minimalista, perfecto para el daily wear.",
    precio: 58000,
    franquicia: "Attack on Titan",
    tipo_prenda: "Camiseta",
    imagenes: ["/bg-img/banner_minipage2.jpg", "/bg-img/banner_minipage3.jpg"],
    activo: true,
    deleted_at: null,
    created_at: "2026-05-04T10:00:00Z",
    updated_at: "2026-05-04T10:00:00Z",
  },
  {
    id: uid(16),
    tenant_id: TENANT_ID,
    nombre: "Gorra Rumbling Era",
    slug: "gorra-rumbling-era",
    descripcion: "Gorra snapback con bordado del Rumbling. Diseño conceptual con siluetas de titanes. Edición limitada.",
    precio: 48000,
    franquicia: "Attack on Titan",
    tipo_prenda: "Gorra",
    imagenes: ["/bg-img/banner_minipage1.jpg", "/bg-img/banner_minipage2.jpg"],
    activo: true,
    deleted_at: null,
    created_at: "2026-05-05T10:00:00Z",
    updated_at: "2026-05-05T10:00:00Z",
  },
];

// ── Generate variantes for each product ──
const tallas: Variante["talla"][] = ["XS", "S", "M", "L", "XL", "XXL"];

mockProductos.forEach((prod, pIdx) => {
  tallas.forEach((talla, tIdx) => {
    // Simulate realistic stock: M and L have more, XS/XXL have less
    let stock = 0;
    if (talla === "M" || talla === "L") stock = Math.floor(Math.random() * 10) + 5;
    else if (talla === "S" || talla === "XL") stock = Math.floor(Math.random() * 6) + 2;
    else stock = Math.floor(Math.random() * 3); // XS, XXL → might be 0

    mockVariantes.push({
      id: vid(pIdx + 1, tIdx),
      producto_id: prod.id,
      talla,
      stock,
    });
  });
});

// ── Attach variantes to products for convenience ──
mockProductos.forEach((prod) => {
  prod.variantes = mockVariantes.filter((v) => v.producto_id === prod.id);
});

// ── Utility: Get franquicias list ──
export const franquicias = [...new Set(mockProductos.map((p) => p.franquicia))].sort();

// ── Utility: Get tipos de prenda list ──
export const tiposPrenda = [...new Set(mockProductos.map((p) => p.tipo_prenda))].sort();

// ── Utility: Get total stock for a product ──
export function getTotalStock(producto: Producto): number {
  if (!producto.variantes) return 0;
  return producto.variantes.reduce((sum, v) => sum + v.stock, 0);
}

// ── Utility: Get stock for a specific talla ──
export function getStockForTalla(producto: Producto, talla: string): number {
  if (!producto.variantes) return 0;
  const variante = producto.variantes.find((v) => v.talla === talla);
  return variante ? variante.stock : 0;
}

// ── Utility: Format price in COP ──
export function formatPrice(precio: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(precio);
}
