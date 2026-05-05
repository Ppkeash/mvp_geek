import Image from "next/image";
import Link from "next/link";

import AppHeader from "../components/Header/AppHeader";
import { GetStaticProps } from "next";

const Custom404 = () => {
  return (
    <>
      <AppHeader title="Página No Encontrada - GEEK DROP" />
      <div
        className="flex flex-col h-screen justify-center items-center"
        style={{ backgroundColor: "var(--color-deep-shadow)" }}
      >
        <span className="text-6xl mb-4">🔍</span>
        <h1 className="text-3xl text-white font-display uppercase mb-2">
          Página No Encontrada
        </h1>
        <p className="text-faded-concrete mb-6 text-center px-4">
          Lo sentimos, la página que buscas no existe o fue movida.
        </p>
        <Link href="/">
          <a className="btn-pill-accent">Volver al Inicio</a>
        </Link>
      </div>
    </>
  );
};

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      messages: (await import(`../messages/common/${locale}.json`)).default,
    },
  };
};

export default Custom404;
