import { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { gsap, prefersReducedMotion } from "../Util/gsapUtils";

import TopNav from "./TopNav";
import WhistlistIcon from "../../public/icons/WhistlistIcon";
import UserIcon from "../../public/icons/UserIcon";
import AuthForm from "../Auth/AuthForm";
import SearchForm from "../SearchForm/SearchForm";
import CartSidebar from "../CartItem/CartSidebar";
import Menu from "../Menu/Menu";
import AppHeader from "./AppHeader";
import { useWishlist } from "../../context/wishlist/WishlistProvider";

import styles from "./Header.module.css";

type Props = {
  title?: string;
};

const Header: React.FC<Props> = ({ title }) => {
  const t = useTranslations("Navigation");
  const { wishlist } = useWishlist();
  const [animate, setAnimate] = useState("");
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [didMount, setDidMount] = useState<boolean>(false);

  const navRef = useRef<HTMLElement>(null);
  const navItemsRef = useRef<HTMLDivElement>(null);

  let noOfWishlist = wishlist.length;

  const handleAnimate = useCallback(() => {
    if (noOfWishlist === 0) return;
    setAnimate("animate__animated animate__headShake");
  }, [noOfWishlist, setAnimate]);

  useEffect(() => {
    handleAnimate();
    setTimeout(() => {
      setAnimate("");
    }, 1000);
  }, [handleAnimate]);

  const handleScroll = useCallback(() => {
    const offset = window.scrollY;
    if (offset > 30) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  }, [setScrolled]);

  useEffect(() => {
    setDidMount(true);
    window.addEventListener("scroll", handleScroll);
    return () => {
      setDidMount(false);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  // ── GSAP: Nav items stagger entrance ──
  useEffect(() => {
    if (!didMount || !navItemsRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const leftItems = navItemsRef.current!.querySelectorAll(`.${styles.leftMenu} li`);
      const rightItems = navItemsRef.current!.querySelectorAll(`.${styles.rightMenu} li`);

      // Stagger left nav items
      if (leftItems.length > 0) {
        gsap.fromTo(
          leftItems,
          { y: -15, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: "power4.out",
            delay: 0.3,
          }
        );
      }

      // Stagger right nav items
      if (rightItems.length > 0) {
        gsap.fromTo(
          rightItems,
          { y: -15, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: "power4.out",
            delay: 0.5,
          }
        );
      }
    }, navItemsRef);

    return () => ctx.revert();
  }, [didMount]);

  if (!didMount) {
    return null;
  }
  return (
    <>
      <AppHeader title={title} />

      <a
        href="#main-content"
        className="whitespace-nowrap absolute z-50 left-4 opacity-90 rounded-md bg-electric-lime text-black px-4 py-3 font-bold transform -translate-y-40 focus:translate-y-0 transition-all duration-300"
      >
        {t("skip_to_main_content")}
      </a>

      <TopNav />

      <nav
        ref={navRef}
        className={`${
          scrolled
            ? "bg-dark-surface bg-opacity-95 backdrop-filter backdrop-blur-sm sticky top-0 shadow-neon-lime z-50 border-b border-dark-border"
            : "bg-transparent"
        } w-full z-50 h-20 relative transition-all duration-300`}
      >
        <div className="app-max-width w-full">
          <div
            ref={navItemsRef}
            className={`flex justify-between align-baseline app-x-padding ${styles.mainMenu}`}
          >
            <div className="flex-1 lg:flex-0 lg:hidden">
              <Menu />
            </div>

            <ul className={`flex-0 lg:flex-1 flex ${styles.leftMenu}`}>
              <li>
                <Link href={`/product-category/all`}>
                  <a className="text-faded-concrete hover:text-electric-lime transition-colors duration-200 uppercase tracking-wider text-sm font-medium">
                    Catálogo
                  </a>
                </Link>
              </li>
              <li>
                <Link href={`/product-category/camisetas`}>
                  <a className="text-faded-concrete hover:text-electric-lime transition-colors duration-200 uppercase tracking-wider text-sm font-medium">
                    Camisetas
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/product-category/hoodies">
                  <a className="text-faded-concrete hover:text-electric-lime transition-colors duration-200 uppercase tracking-wider text-sm font-medium">
                    Hoodies
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/product-category/new-arrivals">
                  <a className="text-faded-concrete hover:text-electric-lime transition-colors duration-200 uppercase tracking-wider text-sm font-medium">
                    Novedades
                  </a>
                </Link>
              </li>
            </ul>

            <div className="flex-1 flex justify-center items-center cursor-pointer">
              <div className="w-32 h-auto">
                <Link href="/">
                  <a>
                    <span className="font-display text-3xl text-white tracking-tight">
                      GEEK<span className="text-electric-lime">DROP</span>
                    </span>
                  </a>
                </Link>
              </div>
            </div>

            <ul className={`flex-1 flex justify-end ${styles.rightMenu}`}>
              <li>
                <SearchForm />
              </li>
              <li>
                <AuthForm>
                  <UserIcon />
                </AuthForm>
              </li>
              <li>
                <Link href="/wishlist" passHref>
                  <button
                    type="button"
                    className="relative text-faded-concrete hover:text-electric-lime transition-colors"
                    aria-label="Wishlist"
                  >
                    <WhistlistIcon />
                    {noOfWishlist > 0 && (
                      <span
                        className={`${animate} absolute text-xs -top-3 -right-3 bg-electric-lime text-black py-1 px-2 rounded-full font-bold`}
                      >
                        {noOfWishlist}
                      </span>
                    )}
                  </button>
                </Link>
              </li>
              <li>
                <CartSidebar />
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
