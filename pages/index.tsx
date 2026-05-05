import React, { useState, useEffect, useRef } from "react";
import { GetStaticProps } from "next";
import Image from "next/image";
import { useTranslations } from "next-intl";
import Link from "next/link";

import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import HeroCyberpunk from "../components/HeroSection/HeroCyberpunk";
import OverlayContainer from "../components/OverlayContainer/OverlayContainer";
import ProductCard from "../components/Card/ProductCard";
import TestiSlider from "../components/TestiSlider/TestiSlider";
import AnimatedSection from "../components/Util/AnimatedSection";
import AnimatedTextReveal from "../components/Util/AnimatedTextReveal";
import { gsap, ScrollTrigger, prefersReducedMotion, refreshScrollTrigger } from "../components/Util/gsapUtils";
import LinkButton from "../components/Buttons/LinkButton";
import { fetchProductos, fetchProductosDestacados, Producto } from "../lib/productService";
import { formatPrice } from "../data/mockProducts";

// /bg-img/ourshop.png
import ourShop from "../public/bg-img/ourshop.png";

type Props = {
  products: Producto[];
};

const Home: React.FC<Props> = ({ products }) => {
  const t = useTranslations("Index");
  const categoryRef = useRef<HTMLDivElement>(null);

  // ── Refresh ScrollTrigger when images load ──
  useEffect(() => {
    const images = document.querySelectorAll("img");
    let loadedCount = 0;
    const totalImages = images.length;

    const onImageLoad = () => {
      loadedCount++;
      if (loadedCount >= totalImages) {
        refreshScrollTrigger();
      }
    };

    images.forEach((img) => {
      if (img.complete) {
        loadedCount++;
      } else {
        img.addEventListener("load", onImageLoad);
      }
    });

    if (loadedCount >= totalImages) {
      refreshScrollTrigger();
    }

    return () => {
      images.forEach((img) => {
        img.removeEventListener("load", onImageLoad);
      });
    };
  }, [products]);

  // ── Category banners stagger animation ──
  useEffect(() => {
    if (!categoryRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const banners = categoryRef.current!.children;
      if (banners.length === 0) return;

      gsap.fromTo(
        banners,
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: "power4.out",
          scrollTrigger: {
            trigger: categoryRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }, categoryRef);

    return () => ctx.revert();
  }, []);

  // Slice products for different sections
  const bestSelling = products.slice(0, 4);
  const featured = products.slice(0, 8);

  return (
    <>
      {/* ===== Header Section ===== */}
      <Header />

      {/* ===== Hero Cyberpunk Section (Chainzoku) ===== */}
      <HeroCyberpunk />

      <main id="main-content">
        {/* ===== Category Section ===== */}
        <section className="w-full h-auto py-10 border-b border-dark-border" style={{ backgroundColor: "var(--color-deep-shadow)" }}>
          <div
            ref={categoryRef}
            className="app-max-width app-x-padding h-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <div className="w-full sm:col-span-2 lg:col-span-2">
              <OverlayContainer
                imgSrc="/bg-img/banner_minipage1.jpg"
                imgSrc2="/bg-img/banner_minipage1-tablet.jpg"
                imgAlt="Novedades"
              >
                <LinkButton
                  href="/product-category/new-arrivals"
                  extraClass="absolute bottom-10-per sm:right-10-per z-20"
                >
                  Novedades
                </LinkButton>
              </OverlayContainer>
            </div>
            <div className="w-full">
              <OverlayContainer
                imgSrc="/bg-img/banner_minipage2.jpg"
                imgAlt="Camisetas"
              >
                <LinkButton
                  href="/product-category/camisetas"
                  extraClass="absolute bottom-10-per z-20"
                >
                  Camisetas
                </LinkButton>
              </OverlayContainer>
            </div>
            <div className="w-full">
              <OverlayContainer
                imgSrc="/bg-img/banner_minipage3.jpg"
                imgAlt="Hoodies"
              >
                <LinkButton
                  href="/product-category/hoodies"
                  extraClass="absolute bottom-10-per z-20"
                >
                  Hoodies
                </LinkButton>
              </OverlayContainer>
            </div>
          </div>
        </section>

        {/* ===== Best Selling Section ===== */}
        <section className="app-max-width w-full h-full flex flex-col justify-center mt-16 mb-20">
          <div className="flex justify-center">
            <div className="w-3/4 sm:w-1/2 md:w-1/3 text-center mb-8">
              <AnimatedTextReveal as="h2" className="text-3xl mb-4 font-display uppercase tracking-tight text-white">
                Lo Más Vendido
              </AnimatedTextReveal>
              <AnimatedTextReveal as="span" className="text-faded-concrete" delay={0.2}>
                Los favoritos de la comunidad Chainzoku. Piezas que se agotan rápido.
              </AnimatedTextReveal>
            </div>
          </div>
          <AnimatedSection
            className="grid grid-cols-2 md:grid-cols-4 gap-x-4 lg:gap-x-12 gap-y-6 mb-10 app-x-padding"
            stagger={0.12}
            yOffset={50}
          >
            {bestSelling.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatedSection>
        </section>

        {/* ===== Testimonial Section ===== */}
        <section className="w-full hidden h-full py-16 md:flex flex-col items-center" style={{ backgroundColor: "var(--color-midnight-ink)" }}>
          <AnimatedTextReveal as="h2" className="text-3xl font-display uppercase tracking-tight text-white">
            {t("testimonial")}
          </AnimatedTextReveal>
          <TestiSlider />
        </section>

        {/* ===== Featured Products Section ===== */}
        <section className="app-max-width app-x-padding my-16 flex flex-col">
          <div className="text-center mb-6">
            <AnimatedTextReveal as="h2" className="text-3xl font-display uppercase tracking-tight text-white">
              Catálogo
            </AnimatedTextReveal>
          </div>
          <AnimatedSection
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-4 gap-y-10 sm:gap-y-6 mb-10"
            stagger={0.08}
            yOffset={50}
          >
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatedSection>
          <div className="flex justify-center">
            <Link href="/product-category/all">
              <a className="btn-pill-accent">
                Ver Todo el Catálogo →
              </a>
            </Link>
          </div>
        </section>

        {/* ── Section Divider ── */}
        <div className="section-divider"></div>

        {/* ===== Our Shop Section */}
        <section className="app-max-width mt-16 mb-20 flex flex-col justify-center items-center text-center">
          <div className="textBox w-3/4 md:w-2/4 lg:w-2/5 mb-6">
            <AnimatedTextReveal as="h2" className="text-3xl mb-6 font-display uppercase tracking-tight text-white">
              Nuestra Tienda
            </AnimatedTextReveal>
            <AnimatedTextReveal as="span" className="w-full text-faded-concrete" delay={0.2}>
              Streetwear anime de edición limitada. Cada pieza cuenta una historia. Síguenos en Instagram para las nuevas drops.
            </AnimatedTextReveal>
          </div>
          <AnimatedSection className="w-full app-x-padding flex justify-center" yOffset={30}>
            <Image src={ourShop} alt="Our Shop" />
          </AnimatedSection>
        </section>
      </main>

      {/* ===== Footer Section ===== */}
      <Footer />
    </>
  );
};

export const getServerSideProps = async ({ locale }: any) => {
  // Fetch from Supabase (or fallback to mock)
  const products = await fetchProductos();

  return {
    props: {
      messages: {
        ...require(`../messages/common/${locale}.json`),
      },
      products,
    },
  };
};

export default Home;
