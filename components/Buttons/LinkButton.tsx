import { FC } from "react";
import Link from "next/link";

type Props = {
  extraClass?: string;
  href: string;
  aria_label?: string;
  size?: "sm" | "normal" | "xl";
  inverted?: boolean;
  noBorder?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

const LinkButton: FC<Props> = ({
  href,
  extraClass,
  size,
  aria_label,
  children,
  noBorder = true,
  inverted = true,
}) => {
  let btnSize = "";
  if (size === "sm") {
    btnSize = "py-2 sm:py-1 px-5";
  } else if (size === "xl") {
    btnSize = "py-4 sm:py-3 px-7  text-xl";
  } else {
    btnSize = "py-3 sm:py-2 px-6";
  }

  return (
    <Link href={href}>
      <a
        role="button"
        aria-label={aria_label}
        className={`bg-electric-lime text-black font-bold uppercase tracking-wider text-sm group text-center inline-block cursor-pointer hover:shadow-neon-lime transition-all duration-200 ${
          !noBorder && "border border-electric-lime"
        } ${btnSize} ${extraClass}`}
      >
        {children}
      </a>
    </Link>
  );
};

export default LinkButton;
