import type { ReactNode } from "react";
import { CHECKOUT_URL } from "@/lib/checkout";

type BuyLinkProps = {
  children: ReactNode;
  fullWidth?: boolean;
};

export function BuyLink({ children, fullWidth = false }: BuyLinkProps) {
  return (
    <a
      href={CHECKOUT_URL}
      className={`inline-flex h-12 items-center justify-center bg-orange px-6 font-display text-base font-semibold tracking-wide text-paper transition-colors duration-200 hover:bg-orange-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange ${fullWidth ? "w-full" : ""}`}
    >
      {children}
    </a>
  );
}
