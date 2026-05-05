/**
 * ProductCard — Chainzoku-styled product card for the storefront.
 * ProductCard — Chainzoku product card for grids using the relational data model.
 */
import { FC, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";

import { Producto, getTotalStock, formatPrice } from "../../data/mockProducts";
import { useCartStore } from "../../store/cartStore";

type Props = {
  product: Producto;
};

const ProductCard: FC<Props> = ({ product }) => {
  const addItem = useCartStore((state) => state.addItem);
  const [isHovered, setIsHovered] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const totalStock = getTotalStock(product);
  const isOutOfStock = totalStock === 0;
  const isLowStock = totalStock > 0 && totalStock <= 5;

  const productLink = `/products/${product.slug}`;

  const handleQuickAdd = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();

      if (isOutOfStock) return;

      // Find the first available talla with stock
      const availableVariante = product.variantes?.find((v) => v.stock > 0);
      if (!availableVariante) return;

      addItem({
        productoId: product.id,
        nombre: product.nombre,
        precio: product.precio,
        talla: availableVariante.talla,
        cantidad: 1,
        imagen: product.imagenes[0] || "/bg-img/banner_minipage2.jpg",
        franquicia: product.franquicia,
        slug: product.slug,
        varianteId: availableVariante.id,
      });

      setAddedFeedback(true);
      setTimeout(() => setAddedFeedback(false), 1500);
    },
    [product, addItem, isOutOfStock]
  );

  return (
    <div className="product-card group relative flex flex-col">
      {/* Image Container */}
      <div
        className="relative overflow-hidden bg-dark-card border border-dark-border"
        style={{ borderRadius: "var(--radius-cards)" }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Link href={productLink}>
          <a tabIndex={-1} className="block">
            <div className="relative aspect-[3/4]">
              <Image
                src={
                  isHovered && product.imagenes[1]
                    ? product.imagenes[1]
                    : product.imagenes[0] || "/bg-img/banner_minipage2.jpg"
                }
                alt={product.nombre}
                layout="fill"
                objectFit="cover"
                className={`transition-transform duration-700 ${
                  isHovered ? "scale-110" : "scale-100"
                }`}
              />
            </div>
          </a>
        </Link>

        {/* Stock Badge */}
        {isLowStock && (
          <span className="absolute top-2 left-2 bg-crimson-glare text-white text-xs font-bold px-2 py-1 uppercase tracking-wider z-10"
            style={{ borderRadius: "2px" }}
          >
            🔥 Últimas {totalStock}
          </span>
        )}
        {isOutOfStock && (
          <span className="absolute top-2 left-2 bg-gray300 text-white text-xs font-bold px-2 py-1 uppercase tracking-wider z-10"
            style={{ borderRadius: "2px" }}
          >
            Agotado
          </span>
        )}

        {/* Franchise Badge */}
        <span className="absolute top-2 right-2 bg-dark-surface bg-opacity-80 text-electric-lime text-xs font-medium px-2 py-1 z-10"
          style={{ borderRadius: "2px" }}
        >
          {product.franquicia}
        </span>

        {/* Quick Add Button */}
        <button
          type="button"
          onClick={handleQuickAdd}
          disabled={isOutOfStock}
          className={`absolute bottom-0 left-0 right-0 py-3 text-center text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
            isOutOfStock
              ? "bg-gray300 text-gray400 cursor-not-allowed"
              : addedFeedback
              ? "bg-cyber-pink text-white translate-y-0"
              : "bg-electric-lime text-black translate-y-full group-hover:translate-y-0"
          }`}
        >
          {addedFeedback ? "✓ Añadido" : isOutOfStock ? "Sin Stock" : "Agregar al Carrito"}
        </button>
      </div>

      {/* Product Info */}
      <div className="mt-3 flex flex-col gap-1">
        <Link href={productLink}>
          <a className="text-white text-sm font-medium leading-tight hover:text-electric-lime transition-colors line-clamp-2">
            {product.nombre}
          </a>
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-electric-lime font-bold text-base">
            {formatPrice(product.precio)}
          </span>
          <span className="text-gray300 text-xs">
            {product.tipo_prenda}
          </span>
        </div>

        {/* Mobile quick add */}
        <button
          type="button"
          onClick={handleQuickAdd}
          disabled={isOutOfStock}
          className="sm:hidden mt-1 text-electric-lime text-xs font-bold uppercase tracking-wider"
        >
          {addedFeedback ? "✓ Añadido" : isOutOfStock ? "Sin Stock" : "+ Agregar"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
