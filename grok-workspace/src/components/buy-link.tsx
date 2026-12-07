import type { ReactNode } from "react";
import { useLocation } from "@tanstack/react-router";
import { getCheckoutUrl } from "@/lib/checkout";

type BuyLinkProps = {
  children: ReactNode;
  fullWidth?: boolean;
  position: "header" | "hero" | "offer" | "mobile_sticky";
};

export function BuyLink({ children, fullWidth = false, position }: BuyLinkProps) {
  const search = useLocation({ select: (location) => location.searchStr });

  function trackCheckoutButton() {
    try {
      // The checkout itself owns InitiateCheckout and Purchase.
      const { fbq } = window as Window & { fbq?: (...args: unknown[]) => void };
      fbq?.("trackSingleCustom", "1159090566977884", "CheckoutButtonClick", {
        button_position: position,
      });
    } catch {
      // Analytics must never stop a customer from opening the checkout.
    }
  }

  return (
    <a
      href={getCheckoutUrl(search)}
      onClick={trackCheckoutButton}
      className={`inline-flex h-12 items-center justify-center bg-orange px-6 font-display text-base font-semibold tracking-wide text-paper transition-colors duration-200 hover:bg-orange-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange ${fullWidth ? "w-full" : ""}`}
    >
      {children}
    </a>
  );
}
