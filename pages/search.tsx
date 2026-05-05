import { GetServerSideProps } from "next";
import Link from "next/link";

import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import ProductCard from "../components/Card/ProductCard";
import AnimatedSection from "../components/Util/AnimatedSection";
import { searchProductos, Producto } from "../lib/productService";

type Props = {
  items: Producto[];
  searchWord: string;
};

const Search: React.FC<Props> = ({ items, searchWord }) => {
  return (
    <div>
      {/* ===== Head Section ===== */}
      <Header title={`Buscar: ${searchWord} - GEEK DROP`} />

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
              / <span className="text-white">Resultados de búsqueda</span>
            </div>
          </div>
        </div>

        {/* ===== Heading & Filter Section ===== */}
        <div className="app-x-padding app-max-width w-full mt-8">
          <AnimatedTextReveal
            as="h1"
            className="text-3xl mb-2 font-display uppercase tracking-tight text-white"
          >
            Resultados: &quot;{searchWord}&quot;
          </AnimatedTextReveal>
          {items.length > 0 && (
            <div className="flex justify-between mt-6">
              <span className="text-faded-concrete">
                Mostrando {items.length} producto
                {items.length !== 1 ? "s" : ""}
              </span>
            </div>
          )}
        </div>

        {/* ===== Main Content Section ===== */}
        <div className="app-x-padding app-max-width mt-3 mb-14">
          {items.length < 1 ? (
            <div className="flex flex-col justify-center items-center h-72">
              <span className="text-4xl mb-4">🔍</span>
              <p className="text-faded-concrete text-lg">
                No se encontraron productos para &quot;{searchWord}&quot;
              </p>
              <Link href="/product-category/all">
                <a className="btn-pill-accent mt-4">Ver todo el catálogo</a>
              </Link>
            </div>
          ) : (
            <AnimatedSection
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-10 sm:gap-y-6 mb-10"
              stagger={0.08}
              yOffset={40}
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
  locale,
  query: { q = "" },
}) => {
  const searchTerm = (q as string).trim();

  // Search from Supabase (or fallback to mock)
  const items = searchTerm ? await searchProductos(searchTerm) : [];

  return {
    props: {
      messages: (await import(`../messages/common/${locale}.json`)).default,
      items,
      searchWord: q as string,
    },
  };
};

export default Search;
