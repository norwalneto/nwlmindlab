import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { useLocation } from "@tanstack/react-router";
import {
  GUIDE_CONTENT_NAME,
  GUIDE_CURRENCY,
  GUIDE_PRICE_VALUE,
  getCheckoutUrl,
  getClientCheckoutUrl,
} from "@/lib/checkout";

type BuyLinkProps = {
  children: ReactNode;
  fullWidth?: boolean;
  position: "header" | "hero" | "offer" | "mobile_sticky";
};

export function BuyLink({ children, fullWidth = false, position }: BuyLinkProps) {
  const search = useLocation({ select: (location) => location.searchStr });
  const [href, setHref] = useState(() => getCheckoutUrl(search));

  useEffect(() => {
    setHref(getClientCheckoutUrl(search));
  }, [search]);

  function trackCheckoutButton(event: MouseEvent<HTMLAnchorElement>) {
    try {
      event.currentTarget.href = getClientCheckoutUrl(window.location.search);
      // Cakto fires InitiateCheckout on checkout visit; keep a custom click event here.
      const { fbq } = window as Window & { fbq?: (...args: unknown[]) => void };
      fbq?.("trackSingleCustom", "1159090566977884", "CheckoutButtonClick", {
        button_position: position,
        content_name: GUIDE_CONTENT_NAME,
        value: GUIDE_PRICE_VALUE,
        currency: GUIDE_CURRENCY,
      });
    } catch {
      // Analytics must never stop a customer from opening the checkout.
    }
  }

  return (
    <a
      href={href}
      onClick={trackCheckoutButton}
      className={`inline-flex h-12 items-center justify-center rounded-lg bg-orange px-6 font-display text-base font-semibold tracking-wide text-paper transition-colors duration-200 hover:bg-orange-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange ${fullWidth ? "w-full" : ""}`}
    >
      {children}
    </a>
  );
}
