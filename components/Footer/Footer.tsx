import Link from "next/link";
import FacebookLogo from "../../public/icons/FacebookLogo";
import InstagramLogo from "../../public/icons/InstagramLogo";
import { tenantConfig } from "../../lib/tenant.config";
import styles from "./Footer.module.css";

export default function Footer() {
  const { footerLinks, social, contact, storeName } = tenantConfig;

  return (
    <>
      <div className={styles.footerContainer}>
        <div className={`app-max-width app-x-padding ${styles.footerContents}`}>
          {/* Tienda */}
          <div>
            <h3 className={styles.footerHead}>TIENDA</h3>
            <div className={styles.column}>
              {footerLinks.tienda.map((link) => (
                <Link href={link.href} key={link.label}>
                  <a>{link.label}</a>
                </Link>
              ))}
            </div>
          </div>

          {/* Ayuda */}
          <div>
            <h3 className={styles.footerHead}>AYUDA</h3>
            <div className={styles.column}>
              {footerLinks.ayuda.map((link) => (
                <Link href={link.href} key={link.label}>
                  <a>{link.label}</a>
                </Link>
              ))}
            </div>
          </div>

          {/* Empresa */}
          <div>
            <h3 className={styles.footerHead}>EMPRESA</h3>
            <div className={styles.column}>
              {footerLinks.empresa.map((link) => (
                <Link href={link.href} key={link.label}>
                  <a>{link.label}</a>
                </Link>
              ))}
            </div>
          </div>

          {/* Contacto */}
          <div>
            <h3 className={styles.footerHead}>CONTACTO</h3>
            <div className={styles.column}>
              <span>{contact.city}</span>
              <span>{contact.phone}</span>
              <a
                href={social.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-electric-lime hover:underline"
              >
                📲 WhatsApp
              </a>
              <span>{contact.email}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Footer ── */}
      <div className={styles.bottomFooter}>
        <div className="app-max-width app-x-padding w-full flex justify-between">
          <span className="">
            @{new Date().getFullYear()} {storeName}. Todos los derechos
            reservados.
          </span>
          <span className="flex items-center">
            <span className="hidden sm:block">Síguenos en redes:</span>{" "}
            <a
              href={social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Página de Facebook de ${storeName}`}
            >
              <FacebookLogo />
            </a>
            <a
              href={social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Cuenta de Instagram de ${storeName}`}
            >
              <InstagramLogo />
            </a>
          </span>
        </div>
      </div>
    </>
  );
}
