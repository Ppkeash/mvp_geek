import Link from "next/link";
import Image from "next/image";
import { GetStaticProps } from "next";

import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import LeftArrow from "../public/icons/LeftArrow";
import Button from "../components/Buttons/Button";
import GhostButton from "../components/Buttons/GhostButton";
import AnimatedTextReveal from "../components/Util/AnimatedTextReveal";
import { useWishlist } from "../context/wishlist/WishlistProvider";

const Wishlist = () => {
  const { wishlist, deleteWishlistItem, clearWishlist } = useWishlist();

  let subtotal = 0;

  return (
    <div>
      {/* ===== Head Section ===== */}
      <Header title="Favoritos - GEEK DROP" />

      <main id="main-content">
        {/* ===== Heading & Continue Shopping ===== */}
        <div className="app-max-width px-4 sm:px-8 md:px-20 w-full border-t border-dark-border">
          <AnimatedTextReveal
            as="h1"
            className="text-2xl sm:text-4xl text-center sm:text-left mt-6 mb-2 font-display uppercase tracking-tight text-white"
          >
            ❤️ Mis Favoritos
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

        {/* ===== Wishlist Table Section ===== */}
        <div className="app-max-width px-4 sm:px-8 md:px-20 mb-14 flex flex-col lg:flex-row">
          <div className="h-full w-full">
            <table className="w-full mb-6">
              <thead>
                <tr className="border-t border-b border-dark-border">
                  <th className="font-normal hidden md:table-cell text-left sm:text-center py-3 xl:w-72 text-faded-concrete text-sm uppercase tracking-wider">
                    Imagen
                  </th>
                  <th className="font-normal hidden md:table-cell text-left sm:text-center py-3 xl:w-72 text-faded-concrete text-sm uppercase tracking-wider">
                    Producto
                  </th>
                  <th className="font-normal md:hidden text-left sm:text-center py-3 xl:w-72 text-faded-concrete text-sm uppercase tracking-wider">
                    Detalles
                  </th>
                  <th
                    className={`font-normal py-3 text-faded-concrete text-sm uppercase tracking-wider ${
                      wishlist.length === 0 ? "text-center" : "text-right"
                    }`}
                  >
                    Precio
                  </th>
                  <th className="font-normal hidden sm:table-cell py-3 text-right w-10 whitespace-nowrap text-faded-concrete text-sm uppercase tracking-wider">
                    Eliminar
                  </th>
                  <th className="font-normal sm:hidden py-3 text-right w-10 text-faded-concrete text-sm uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {wishlist.length === 0 ? (
                  <tr className="w-full text-center h-60 border-b border-dark-border">
                    <td colSpan={5} className="text-faded-concrete">
                      <div className="flex flex-col items-center justify-center">
                        <span className="text-6xl mb-4">💔</span>
                        <p className="text-lg">
                          Tu lista de favoritos está vacía
                        </p>
                        <Link href="/product-category/all">
                          <a className="btn-pill-accent mt-4 text-sm">
                            Explorar catálogo
                          </a>
                        </Link>
                      </div>
                    </td>
                  </tr>
                ) : (
                  wishlist.map((item) => {
                    subtotal += item.price * item.qty!;
                    return (
                      <tr
                        className="border-b border-dark-border"
                        key={item.id}
                      >
                        <td className="my-3 flex justify-center flex-col items-start sm:items-center">
                          <Link
                            href={`/products/${encodeURIComponent(item.id)}`}
                          >
                            <a>
                              <Image
                                src={item.img1 as string}
                                alt={item.name}
                                width={95}
                                height={128}
                                className="h-32 xl:mr-4"
                              />
                            </a>
                          </Link>
                          <span className="text-xs md:hidden text-white">
                            {item.name}
                          </span>
                        </td>
                        <td className="text-center hidden md:table-cell text-white">
                          {item.name}
                        </td>
                        <td className="text-right text-electric-lime font-bold">
                          $ {item.price.toLocaleString("es-CO")}
                        </td>
                        <td
                          className="text-right pl-8"
                          style={{ minWidth: "3rem" }}
                        >
                          <button
                            onClick={() => deleteWishlistItem!(item)}
                            type="button"
                            className="outline-none text-gray300 hover:text-crimson-glare focus:outline-none text-2xl transition-colors"
                          >
                            &#10005;
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
            {wishlist.length > 0 && (
              <div>
                <button
                  onClick={clearWishlist}
                  className="text-sm text-gray300 hover:text-crimson-glare border border-dark-border px-4 py-2 transition-colors"
                >
                  Vaciar favoritos
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* ===== Footer Section ===== */}
      <Footer />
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

export default Wishlist;
