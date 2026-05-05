import { useEffect, useState } from "react";
import { GetServerSideProps } from "next";
import Link from "next/link";
import Image from "next/image";
import { Disclosure } from "@headlessui/react";
import { useTranslations } from "next-intl";

import DownArrow from "../../public/icons/DownArrow";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import ProductCard from "../../components/Card/ProductCard";
import AnimatedSection from "../../components/Util/AnimatedSection";
import AnimatedTextReveal from "../../components/Util/AnimatedTextReveal";
import {
  fetchProductBySlug,
  fetchProductosByFranquicia,
  fetchProductos,
  Producto,
  Variante,
} from "../../lib/productService";
import { formatPrice, getTotalStock, getStockForTalla } from "../../data/mockProducts";
import { useCartStore } from "../../store/cartStore";

// swiperjs
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Pagination } from "swiper/core";
SwiperCore.use([Pagination]);

type Props = {
  product: Producto;
  relatedProducts: Producto[];
};

const ProductDetailPage: React.FC<Props> = ({ product, relatedProducts }) => {
  const addItem = useCartStore((state) => state.addItem);
  const [selectedTalla, setSelectedTalla] = useState<string>("");
  const [currentQty, setCurrentQty] = useState(1);
  const [mainImgIdx, setMainImgIdx] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const t = useTranslations("Category");

  const totalStock = getTotalStock(product);
  const isOutOfStock = totalStock === 0;
  const isLowStock = totalStock > 0 && totalStock <= 5;

  // Set default talla to first available
  useEffect(() => {
    if (product.variantes && product.variantes.length > 0) {
      const firstAvailable = product.variantes.find((v) => v.stock > 0);
      setSelectedTalla(firstAvailable ? firstAvailable.talla : product.variantes[0].talla);
    }
    setMainImgIdx(0);
    setCurrentQty(1);
  }, [product]);

  const selectedStock = getStockForTalla(product, selectedTalla);

  const handleAddToCart = () => {
    if (!selectedTalla || selectedStock === 0) return;

    const variante = product.variantes?.find((v) => v.talla === selectedTalla);
    if (!variante) return;

    addItem({
      productoId: product.id,
      nombre: product.nombre,
      precio: product.precio,
      talla: selectedTalla,
      cantidad: currentQty,
      imagen: product.imagenes[0] || "/bg-img/banner_minipage2.jpg",
      franquicia: product.franquicia,
      slug: product.slug,
      varianteId: variante.id,
    });

    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  const tallas: string[] = ["XS", "S", "M", "L", "XL", "XXL"];

  return (
    <div>
      {/* ===== Head Section ===== */}
      <Header title={`${product.nombre} - GEEK DROP`} />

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
              <Link href="/product-category/all">
                <a className="text-faded-concrete hover:text-electric-lime transition-colors capitalize">
                  Catálogo
                </a>
              </Link>{" "}
              / <span className="text-white">{product.nombre}</span>
            </div>
          </div>
        </div>

        {/* ===== Main Content Section ===== */}
        <div className="itemSection app-max-width app-x-padding flex flex-col md:flex-row py-8">
          {/* Image Section */}
          <div className="imgSection w-full md:w-1/2 h-full flex">
            {/* Thumbnails */}
            <div className="hidden sm:flex flex-col w-1/4 gap-3 mr-4">
              {product.imagenes.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => setMainImgIdx(idx)}
                  className={`cursor-pointer border-2 transition-all overflow-hidden ${
                    mainImgIdx === idx
                      ? "border-electric-lime opacity-100"
                      : "border-dark-border opacity-50 hover:opacity-75"
                  }`}
                  style={{ borderRadius: "var(--radius-cards)" }}
                >
                  <Image
                    src={img}
                    alt={`${product.nombre} - vista ${idx + 1}`}
                    width={200}
                    height={260}
                    layout="responsive"
                    objectFit="cover"
                  />
                </div>
              ))}
            </div>

            {/* Main Image */}
            <div className="w-full sm:w-3/4">
              {/* Mobile Swiper */}
              <Swiper
                slidesPerView={1}
                spaceBetween={0}
                loop={true}
                pagination={{ clickable: true }}
                className="mySwiper sm:hidden"
              >
                {product.imagenes.map((img, idx) => (
                  <SwiperSlide key={idx}>
                    <Image
                      src={img}
                      width={500}
                      height={650}
                      alt={product.nombre}
                      layout="responsive"
                      objectFit="cover"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Desktop Main Image */}
              <div
                className="hidden sm:block overflow-hidden border border-dark-border"
                style={{ borderRadius: "var(--radius-cards)" }}
              >
                <Image
                  src={product.imagenes[mainImgIdx] || product.imagenes[0]}
                  width={500}
                  height={650}
                  alt={product.nombre}
                  layout="responsive"
                  objectFit="cover"
                />
              </div>
            </div>
          </div>

          {/* Info Section */}
          <div className="infoSection w-full md:w-1/2 h-auto py-4 sm:pl-8 flex flex-col">
            {/* Franchise badge */}
            <span className="inline-block bg-dark-card border border-dark-border text-electric-lime text-xs font-medium px-3 py-1 w-fit mb-3"
              style={{ borderRadius: "9999px" }}
            >
              {product.franquicia}
            </span>

            <AnimatedTextReveal as="h1" className="text-3xl mb-2 text-white font-display uppercase tracking-tight">
              {product.nombre}
            </AnimatedTextReveal>

            <span className="text-2xl text-electric-lime font-bold mb-4">
              {formatPrice(product.precio)}
            </span>

            <p className="mb-4 text-faded-concrete text-justify leading-relaxed">
              {product.descripcion}
            </p>

            {/* Stock Status */}
            <div className="mb-4">
              {isOutOfStock ? (
                <span className="text-crimson-glare font-bold">⛔ Agotado</span>
              ) : isLowStock ? (
                <span className="text-yellow font-bold">🔥 ¡Últimas {totalStock} unidades!</span>
              ) : (
                <span className="text-forest-fern">✓ Disponible</span>
              )}
            </div>

            {/* Type */}
            <span className="mb-2 text-faded-concrete text-sm">
              Tipo: <span className="text-white">{product.tipo_prenda}</span>
            </span>

            {/* Talla Selector */}
            <span className="mb-2 text-faded-concrete text-sm">
              Talla: <span className="text-white font-bold">{selectedTalla}</span>
            </span>
            <div className="sizeContainer flex flex-wrap gap-2 mb-6">
              {tallas.map((talla) => {
                const stock = getStockForTalla(product, talla);
                const isSelected = selectedTalla === talla;
                const isAvailable = stock > 0;

                return (
                  <button
                    key={talla}
                    onClick={() => isAvailable && setSelectedTalla(talla)}
                    disabled={!isAvailable}
                    className={`w-12 h-12 flex items-center justify-center border text-sm font-medium transition-all ${
                      isSelected
                        ? "border-electric-lime bg-electric-lime text-black"
                        : isAvailable
                        ? "border-dark-border text-faded-concrete hover:border-electric-lime hover:text-electric-lime"
                        : "border-dark-border text-gray300 opacity-30 cursor-not-allowed line-through"
                    }`}
                  >
                    {talla}
                  </button>
                );
              })}
            </div>

            {/* Stock for selected talla */}
            {selectedTalla && selectedStock > 0 && selectedStock <= 5 && (
              <p className="text-yellow text-xs mb-4">
                Solo quedan {selectedStock} en talla {selectedTalla}
              </p>
            )}

            {/* Quantity + Add to Cart */}
            <div className="addToCart flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex border border-dark-border h-12">
                <button
                  onClick={() => setCurrentQty((q) => Math.max(1, q - 1))}
                  className="w-12 flex items-center justify-center text-faded-concrete hover:bg-dark-card hover:text-electric-lime transition-colors"
                  aria-label="Reducir cantidad"
                >
                  −
                </button>
                <span className="w-12 flex items-center justify-center text-white border-x border-dark-border">
                  {currentQty}
                </span>
                <button
                  onClick={() => setCurrentQty((q) => q + 1)}
                  className="w-12 flex items-center justify-center text-faded-concrete hover:bg-dark-card hover:text-electric-lime transition-colors"
                  aria-label="Aumentar cantidad"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock || selectedStock === 0}
                className={`flex-grow h-12 font-bold uppercase tracking-wider text-sm transition-all ${
                  addedFeedback
                    ? "bg-cyber-pink text-white border border-cyber-pink"
                    : isOutOfStock || selectedStock === 0
                    ? "bg-dark-card text-gray300 cursor-not-allowed border border-dark-border"
                    : "bg-electric-lime text-black border border-electric-lime hover:shadow-neon-lime"
                }`}
              >
                {addedFeedback
                  ? "✓ ¡Añadido al carrito!"
                  : isOutOfStock || selectedStock === 0
                  ? "Sin Stock"
                  : "Agregar al Carrito"}
              </button>
            </div>

            {/* Details Accordion */}
            <Disclosure>
              {({ open }) => (
                <>
                  <Disclosure.Button className="py-3 focus:outline-none text-left border-b border-dark-border flex items-center justify-between text-white">
                    <span>Detalles del producto</span>
                    <DownArrow
                      extraClass={`${
                        open ? "" : "transform rotate-180"
                      } w-5 h-5 text-electric-lime`}
                    />
                  </Disclosure.Button>
                  <Disclosure.Panel className="text-faded-concrete py-3 text-sm leading-relaxed">
                    <p>{product.descripcion}</p>
                    <ul className="mt-3 space-y-1">
                      <li>• Franquicia: {product.franquicia}</li>
                      <li>• Tipo: {product.tipo_prenda}</li>
                      <li>• Material: Algodón premium 100%</li>
                      <li>• Estampado: DTF / Sublimación de alta resolución</li>
                    </ul>
                  </Disclosure.Panel>
                </>
              )}
            </Disclosure>
          </div>
        </div>

        {/* ===== Divider ===== */}
        <div className="section-divider"></div>

        {/* ===== Related Products ===== */}
        <div className="recSection my-12 app-max-width app-x-padding">
          <AnimatedTextReveal as="h2" className="text-3xl mb-8 font-display uppercase tracking-tight text-white">
            También te puede gustar
          </AnimatedTextReveal>

          {/* Mobile Swiper */}
          <Swiper
            slidesPerView={2}
            spaceBetween={10}
            loop={true}
            grabCursor={true}
            pagination={{ clickable: true, type: "bullets" }}
            className="mySwiper card-swiper sm:hidden"
          >
            {relatedProducts.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="mb-6">
                  <ProductCard product={item} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Desktop Grid */}
          <AnimatedSection
            className="hidden sm:grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-4 gap-y-10 sm:gap-y-6 mb-10"
            stagger={0.08}
            yOffset={40}
          >
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </AnimatedSection>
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
}) => {
  const paramSlug = params!.id as string;

  // Find product by slug from Supabase (or fallback to mock)
  const product = await fetchProductBySlug(paramSlug);

  if (!product) {
    return { notFound: true };
  }

  // Get related products from same franquicia (excluding current)
  const franquiciaProducts = await fetchProductosByFranquicia(product.franquicia);
  let related = franquiciaProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 5);

  // If not enough, fill with other products
  if (related.length < 5) {
    const allProducts = await fetchProductos();
    const others = allProducts
      .filter(
        (p) =>
          p.id !== product.id &&
          !related.find((r) => r.id === p.id)
      )
      .sort(() => 0.5 - Math.random())
      .slice(0, 5 - related.length);
    related.push(...others);
  }

  return {
    props: {
      product,
      relatedProducts: related,
      messages: (await import(`../../messages/common/${locale}.json`)).default,
    },
  };
};

export default ProductDetailPage;
