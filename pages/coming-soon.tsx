import Link from "next/link";

import AppHeader from "../components/Header/AppHeader";
import { GetStaticProps } from "next";

const ComingSoon = () => {
  return (
    <>
      <AppHeader title="Próximamente - GEEK DROP" />
      <div
        className="flex flex-col h-screen justify-center items-center"
        style={{ backgroundColor: "var(--color-deep-shadow)" }}
      >
        <span className="text-6xl mb-4">🚧</span>
        <h1 className="text-3xl text-white font-display uppercase mb-2">
          Próximamente
        </h1>
        <p className="text-faded-concrete mb-6 text-center px-4 max-w-md">
          Esta sección está en construcción. Estamos trabajando para traerte
          algo increíble muy pronto.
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

export default ComingSoon;
