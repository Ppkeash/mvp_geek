import Link from "next/link";
import { GetServerSideProps } from "next";
import { useRouter } from "next/router";
import { Menu } from "@headlessui/react";
import { useTranslations } from "next-intl";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import ProductCard from "../../components/Card/ProductCard";
import AnimatedSection from "../../components/Util/AnimatedSection";
import AnimatedTextReveal from "../../components/Util/AnimatedTextReveal";
import DownArrow from "../../public/icons/DownArrow";
import {
  fetchProductos,
  fetchProductosByTipo,
  fetchFranquicias,
  Producto,
} from "../../lib/productService";
import { franquicias as fallbackFranquicias } from "../../data/mockProducts";

type OrderType = "latest" | "price" | "price-desc";

type Props = {
  items: Producto[];
  category: string;
  franquiciaFilter: string;
  orderby: OrderType;
};

// ── Map of category slugs to display names ──
const categoryNames: Record<string, string> = {
  all: "Todo el Catálogo",
  "new-arrivals": "Novedades",
  camisetas: "Camisetas",
  hoodies: "Hoodies",
  sacos: "Sacos",
  joggers: "Joggers",
  gorras: "Gorras",
  accesorios: "Accesorios",
};

const ProductCategory: React.FC<Props> = ({
  items,
  category,
  franquiciaFilter,
  orderby,
}) => {
  const t = useTranslations("Category");
  const router = useRouter();

  const displayName = categoryNames[category] || category;

  return (
    <div>
      {/* ===== Head Section ===== */}
      <Header title={`${displayName} - GEEK DROP`} />

      <main id="main-content">
        {/* ===== Breadcrumb Section ===== */}
        <div className="bg-dark-surface h-16 w-full flex items-center border-b border-dark-border">
          <div className="app-x-padding app-max-width w-full">
            <div className="breadcrumb text-faded-concrete">
              <Link href="/">
                <a className="text-faded-concrete hover:text-electric-lime transition-colors">
                  Inicio
                </a>
              </Link>{" "}
              /{" "}
              <span className="capitalize text-white">{displayName}</span>
            </div>
          </div>
        </div>

        {/* ===== Heading & Filter Section ===== */}
        <div className="app-x-padding app-max-width w-full mt-8">
          <AnimatedTextReveal
            as="h1"
            className="text-4xl mb-2 capitalize text-white font-display uppercase tracking-tight"
          >
            {displayName}
          </AnimatedTextReveal>
          <div className="flex flex-col-reverse sm:flex-row gap-4 sm:gap-0 justify-between mt-4 sm:mt-6">
            <span className="text-faded-concrete">
              Mostrando {items.length} producto{items.length !== 1 ? "s" : ""}
            </span>
            <div className="flex gap-4">
              {/* Franchise Filter */}
              <FranquiciaFilter
                currentFranquicia={franquiciaFilter}
                category={category}
              />
              {/* Sort Menu */}
              <SortMenu orderby={orderby} category={category} />
            </div>
          </div>
        </div>

        {/* ===== Main Content Section ===== */}
        <div className="app-x-padding app-max-width mt-6 mb-14">
          {items.length === 0 ? (
            <div className="text-center py-20">
              <span className="text-6xl block mb-4">🔍</span>
              <p className="text-faded-concrete text-lg">
                No se encontraron productos en esta categoría
              </p>
              <Link href="/product-category/all">
                <a className="btn-pill-accent mt-6 inline-block">
                  Ver todo el catálogo
                </a>
              </Link>
            </div>
          ) : (
            <AnimatedSection
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-4 gap-y-10 sm:gap-y-6 mb-10"
              stagger={0.08}
              yOffset={50}
            >
              {items.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </AnimatedSection>
          )}
        </div>
      </main>

      {/* ===== Footer Section ===== */}
      <Footer />
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async ({
  params,
  locale,
  query: { page = 1, orderby = "latest", franquicia = "" },
}) => {
  const category = params!.category as string;

  // Fetch products from Supabase (or fallback to mock)
  let filtered: Producto[];

  if (category === "all" || category === "new-arrivals") {
    filtered = await fetchProductos();
  } else {
    const categoryMap: Record<string, string> = {
      camisetas: "Camiseta",
      hoodies: "Hoodie",
      sacos: "Saco",
      joggers: "Jogger",
      gorras: "Gorra",
      accesorios: "Accesorios",
    };
    const tipoPrenda = categoryMap[category];
    if (tipoPrenda) {
      filtered = await fetchProductosByTipo(tipoPrenda);
    } else {
      filtered = await fetchProductos();
    }
  }

  // Filter by franquicia
  if (franquicia && typeof franquicia === "string" && franquicia !== "") {
    filtered = filtered.filter(
      (p) => p.franquicia.toLowerCase() === franquicia.toLowerCase()
    );
  }

  // Sort
  if (orderby === "price") {
    filtered.sort((a, b) => a.precio - b.precio);
  } else if (orderby === "price-desc") {
    filtered.sort((a, b) => b.precio - a.precio);
  } else {
    filtered.sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }

  // Limit new-arrivals to latest 8
  if (category === "new-arrivals") {
    filtered = filtered.slice(0, 8);
  }

  return {
    props: {
      messages: (await import(`../../messages/common/${locale}.json`)).default,
      items: filtered,
      category,
      franquiciaFilter: (franquicia as string) || "",
      orderby: orderby as string,
    },
  };
};

// ── Franchise Filter Component ──
const FranquiciaFilter: React.FC<{
  currentFranquicia: string;
  category: string;
}> = ({ currentFranquicia, category }) => {
  const router = useRouter();

  return (
    <Menu as="div" className="relative">
      <Menu.Button
        as="a"
        href="#"
        className="flex items-center capitalize text-cyber-pink text-sm"
      >
        {currentFranquicia || "Franquicia"} <DownArrow />
      </Menu.Button>
      <Menu.Items className="flex flex-col z-10 items-start text-xs sm:text-sm w-auto right-0 absolute p-1 border border-dark-border bg-dark-card mt-2 outline-none max-h-60 overflow-y-auto">
        <Menu.Item>
          {({ active }) => (
            <button
              type="button"
              onClick={() =>
                router.push(`/product-category/${category}?orderby=latest`)
              }
              className={`${
                active
                  ? "bg-dark-surface text-electric-lime"
                  : "bg-dark-card text-faded-concrete"
              } py-2 px-4 text-left w-full focus:outline-none whitespace-nowrap ${
                !currentFranquicia && "bg-electric-lime text-black"
              }`}
            >
              Todas
            </button>
          )}
        </Menu.Item>
        {fallbackFranquicias.map((f) => (
          <Menu.Item key={f}>
            {({ active }) => (
              <button
                type="button"
                onClick={() =>
                  router.push(
                    `/product-category/${category}?franquicia=${encodeURIComponent(
                      f
                    )}`
                  )
                }
                className={`${
                  active
                    ? "bg-dark-surface text-electric-lime"
                    : "bg-dark-card text-faded-concrete"
                } py-2 px-4 text-left w-full focus:outline-none whitespace-nowrap ${
                  currentFranquicia === f && "bg-electric-lime text-black"
                }`}
              >
                {f}
              </button>
            )}
          </Menu.Item>
        ))}
      </Menu.Items>
    </Menu>
  );
};

// ── Sort Menu Component ──
const SortMenu: React.FC<{ orderby: OrderType; category: string }> = ({
  orderby,
  category,
}) => {
  const router = useRouter();

  let currentOrder: string;
  if (orderby === "price") currentOrder = "Precio: menor a mayor";
  else if (orderby === "price-desc") currentOrder = "Precio: mayor a menor";
  else currentOrder = "Más recientes";

  return (
    <Menu as="div" className="relative">
      <Menu.Button
        as="a"
        href="#"
        className="flex items-center capitalize text-electric-lime text-sm"
      >
        {currentOrder} <DownArrow />
      </Menu.Button>
      <Menu.Items className="flex flex-col z-10 items-start text-xs sm:text-sm w-auto sm:right-0 absolute p-1 border border-dark-border bg-dark-card mt-2 outline-none">
        {[
          { key: "latest", label: "Más recientes" },
          { key: "price", label: "Precio: menor a mayor" },
          { key: "price-desc", label: "Precio: mayor a menor" },
        ].map((option) => (
          <Menu.Item key={option.key}>
            {({ active }) => (
              <button
                type="button"
                onClick={() =>
                  router.push(
                    `/product-category/${category}?orderby=${option.key}`
                  )
                }
                className={`${
                  active
                    ? "bg-dark-surface text-electric-lime"
                    : "bg-dark-card text-faded-concrete"
                } py-2 px-4 text-left w-full focus:outline-none whitespace-nowrap ${
                  orderby === option.key && "bg-electric-lime text-black"
                }`}
              >
                {option.label}
              </button>
            )}
          </Menu.Item>
        ))}
      </Menu.Items>
    </Menu>
  );
};

export default ProductCategory;
