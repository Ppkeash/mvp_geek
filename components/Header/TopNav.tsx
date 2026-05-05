import Link from "next/link";

import InstagramLogo from "../../public/icons/InstagramLogo";
import FacebookLogo from "../../public/icons/FacebookLogo";
import { tenantConfig } from "../../lib/tenant.config";
import styles from "./Header.module.css";

const TopNav = () => {
  const { social, storeName } = tenantConfig;

  return (
    <div className="bg-dark-surface text-faded-concrete hidden lg:block border-b border-dark-border">
      <div className="flex justify-between app-max-width">
        <ul className={`flex ${styles.topLeftMenu}`}>
          <li>
            <a
              href={social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Página de Facebook de ${storeName}`}
            >
              <FacebookLogo />
            </a>
          </li>
          <li>
            <a
              href={social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Cuenta de Instagram de ${storeName}`}
            >
              <InstagramLogo />
            </a>
          </li>
          <li>
            <Link href="/coming-soon">
              <a className="hover:text-electric-lime transition-colors">
                Sobre Nosotros
              </a>
            </Link>
          </li>
          <li>
            <Link href="/coming-soon">
              <a className="hover:text-electric-lime transition-colors">
                Envíos
              </a>
            </Link>
          </li>
        </ul>
        <ul className={`flex ${styles.topRightMenu}`}>
          <li>
            <span className="text-electric-lime text-xs font-medium tracking-wider">
              🇨🇴 COP
            </span>
          </li>
          <li>
            <a
              href={social.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-electric-lime transition-colors"
            >
              📲 WhatsApp
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default TopNav;
