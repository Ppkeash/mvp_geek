import { Fragment, useState } from "react";
import Link from "next/link";
import { Dialog, Transition } from "@headlessui/react";
import { useRouter } from "next/router";

import MenuIcon from "../../public/icons/MenuIcon";
import SearchIcon from "../../public/icons/SearchIcon";
import InstagramLogo from "../../public/icons/InstagramLogo";
import FacebookLogo from "../../public/icons/FacebookLogo";
import { tenantConfig } from "../../lib/tenant.config";

export default function Menu() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const { social, storeName, footerLinks } = tenantConfig;

  function closeModal() {
    setOpen(false);
  }

  function openModal() {
    setOpen(true);
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setOpen(false);
    router.push(`/search?q=${searchValue}`);
  };

  const handleChange = (e: React.FormEvent<HTMLInputElement>) => {
    setSearchValue((e.target as HTMLInputElement).value);
  };

  const navLinks = [
    { label: "Catálogo", href: "/product-category/all" },
    { label: "Camisetas", href: "/product-category/camisetas" },
    { label: "Hoodies", href: "/product-category/hoodies" },
    { label: "Novedades", href: "/product-category/new-arrivals" },
    { label: "Sobre Nosotros", href: "/coming-soon" },
    { label: "Contacto", href: "/coming-soon" },
  ];

  return (
    <>
      <div className="relative">
        <button
          type="button"
          aria-label="Menú de navegación"
          onClick={openModal}
          className="focus:outline-none"
        >
          <MenuIcon />
        </button>
      </div>
      <Transition show={open} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 z-10 overflow-y-auto"
          style={{ zIndex: 99999 }}
          static
          open={open}
          onClose={closeModal}
        >
          <div className="min-h-screen">
            <Transition.Child as={Fragment}>
              <Dialog.Overlay className="fixed inset-0 bg-black opacity-60" />
            </Transition.Child>
            <Transition.Child
              as={Fragment}
              enter="ease-linear duration-600"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-linear duration-300"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <div
                style={{ height: "100vh" }}
                className="relative opacity-95 overflow-y-auto inline-block h-screen w-full max-w-md overflow-hidden text-left align-middle transition-all transform shadow-xl"
              >
                {/* Dark background matching Chainzoku theme */}
                <div className="h-full" style={{ backgroundColor: "var(--color-midnight-ink)" }}>
                  <div className="flex justify-between items-center p-6 pb-0">
                    <Link href="/">
                      <a onClick={closeModal}>
                        <span className="font-display text-2xl text-white tracking-tight">
                          GEEK<span className="text-electric-lime">DROP</span>
                        </span>
                      </a>
                    </Link>
                    <button
                      type="button"
                      className="outline-none focus:outline-none text-3xl sm:text-2xl text-faded-concrete hover:text-electric-lime transition-colors"
                      onClick={closeModal}
                    >
                      &#10005;
                    </button>
                  </div>

                  <div className="mb-10">
                    <div className="itemContainer px-6 w-full flex flex-col justify-around items-center">
                      {/* Search */}
                      <form
                        className="flex w-full justify-between items-center mt-5 mb-5 border-dark-border border-b"
                        onSubmit={handleSubmit}
                      >
                        <SearchIcon extraClass="text-faded-concrete w-6 h-6" />
                        <input
                          type="search"
                          placeholder="Buscar productos..."
                          className="px-4 py-2 w-full focus:outline-none text-xl bg-transparent text-white placeholder-faded-concrete"
                          onChange={handleChange}
                        />
                      </form>

                      {/* Nav links */}
                      {navLinks.map((link) => (
                        <Link href={link.href} key={link.label}>
                          <a
                            className="w-full text-xl text-faded-concrete hover:text-electric-lime hover:bg-dark-card text-left py-3 px-2 transition-colors"
                            onClick={closeModal}
                          >
                            {link.label}
                          </a>
                        </Link>
                      ))}

                      <hr className="border border-dark-border w-full mt-4" />

                      {/* WhatsApp CTA */}
                      <a
                        href={social.whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full text-center py-3 mt-4 bg-electric-lime text-black font-bold uppercase tracking-wider text-sm hover:shadow-neon-lime transition-shadow"
                      >
                        📲 Escríbenos por WhatsApp
                      </a>

                      {/* Currency indicator */}
                      <div className="w-full text-center py-3 mt-4">
                        <span className="text-electric-lime text-sm font-medium tracking-wider">
                          🇨🇴 Precios en COP
                        </span>
                      </div>

                      {/* Social */}
                      <div className="flex my-8 w-2/5 space-x-6 justify-center">
                        <a
                          href={social.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-faded-concrete w-10 h-10 py-1 px-auto flex justify-center rounded-md active:bg-dark-card hover:text-electric-lime transition-colors"
                          aria-label={`Página de Facebook de ${storeName}`}
                        >
                          <FacebookLogo extraClass="h-8" />
                        </a>
                        <a
                          href={social.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-faded-concrete w-10 h-10 py-1 px-auto flex justify-center rounded-md active:bg-dark-card hover:text-electric-lime transition-colors"
                          aria-label={`Cuenta de Instagram de ${storeName}`}
                        >
                          <InstagramLogo extraClass="h-8" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
