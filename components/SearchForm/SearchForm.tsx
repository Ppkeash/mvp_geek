import React, { Fragment, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { useRouter } from "next/router";

import SearchIcon from "../../public/icons/SearchIcon";
import ProductCard from "../Card/ProductCard";
import { mockProductos, Producto } from "../../data/mockProducts";

export default function SearchForm() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchItems, setSearchItems] = useState<Producto[]>([]);
  const [noResult, setNoResult] = useState(false);
  const [moreThanFour, setMoreThanFour] = useState(false);

  function closeModal() {
    setOpen(false);
    setSearchItems([]);
    setNoResult(false);
    setMoreThanFour(false);
  }

  function openModal() {
    setOpen(true);
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const term = searchValue.toLowerCase().trim();
    if (!term) return;

    const results = mockProductos.filter(
      (p) =>
        p.activo &&
        !p.deleted_at &&
        (p.nombre.toLowerCase().includes(term) ||
          p.descripcion.toLowerCase().includes(term) ||
          p.franquicia.toLowerCase().includes(term) ||
          p.tipo_prenda.toLowerCase().includes(term))
    );

    if (results.length < 1) {
      setNoResult(true);
      setSearchItems([]);
    } else {
      setNoResult(false);
      setSearchItems(results.slice(0, 4));
      setMoreThanFour(results.length > 4);
    }
  };

  const handleChange = (e: React.FormEvent<HTMLInputElement>) => {
    setSearchValue((e.target as HTMLInputElement).value);
    setSearchItems([]);
    setNoResult(false);
    setMoreThanFour(false);
  };

  return (
    <>
      <div className="">
        <button type="button" aria-label="Buscar" onClick={openModal}>
          <SearchIcon />
        </button>
      </div>
      <Transition show={open} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 overflow-y-auto"
          style={{ zIndex: 99999 }}
          static
          open={open}
          onClose={closeModal}
        >
          <div className="min-h-screen text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Dialog.Overlay className="fixed inset-0 bg-black opacity-60" />
            </Transition.Child>
            <Transition.Child
              as={Fragment}
              enter="ease-linear duration-400"
              enterFrom="-translate-y-full"
              enterTo="translate-y-0"
              leave="ease-linear duration-300"
              leaveFrom="translate-y-0"
              leaveTo="-translate-y-full"
            >
              <div
                className="relative translate-y inline-block w-full pt-6 pb-12 overflow-hidden text-left align-middle transition-all transform shadow-xl"
                style={{ backgroundColor: "var(--color-midnight-ink)" }}
              >
                <div className="app-max-width app-x-padding">
                  <div className="w-full sm:w-3/5 m-auto">
                    <div className="flex justify-end mb-8">
                      <button
                        type="button"
                        className="outline-none focus:outline-none text-2xl text-faded-concrete hover:text-electric-lime transition-colors"
                        onClick={closeModal}
                      >
                        &#10005;
                      </button>
                    </div>
                    <form
                      className="mt-2 flex items-center"
                      onSubmit={handleSubmit}
                    >
                      <SearchIcon extraClass="text-faded-concrete w-8 h-8" />
                      <input
                        type="search"
                        placeholder="Buscar productos..."
                        className="px-4 py-2 w-full focus:outline-none text-2xl bg-transparent text-white placeholder-faded-concrete"
                        onChange={handleChange}
                      />
                    </form>
                    <div className="border-t border-dark-border mt-2"></div>
                  </div>
                  {noResult ? (
                    <div className="flex flex-col items-center justify-center mt-8">
                      <span className="text-4xl mb-2">🔍</span>
                      <span className="text-faded-concrete">
                        No se encontraron productos
                      </span>
                    </div>
                  ) : (
                    <div className="text-center">
                      <div
                        className="grid gap-x-4 gap-y-6 justify-center my-8"
                        style={{
                          gridTemplateColumns:
                            "repeat( auto-fit, minmax(140px, 200px) )",
                        }}
                      >
                        {searchItems.map((item) => (
                          <div key={item.id} onClick={closeModal}>
                            <ProductCard product={item} />
                          </div>
                        ))}
                      </div>
                      {moreThanFour && (
                        <button
                          onClick={() => {
                            closeModal();
                            router.push(`/search?q=${searchValue}`);
                          }}
                          className="btn-pill-accent text-sm"
                        >
                          Ver todos los resultados
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
