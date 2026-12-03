import { CHECKOUT_URL } from "@/lib/checkout";

type BuyLinkProps = {
  className?: string;
  children?: string;
};

export function BuyLink({
  className = "",
  children = "Comprar agora",
}: BuyLinkProps) {
  const url = CHECKOUT_URL.trim();
  const ready = url.length > 0;

  return (
    <a
      href={ready ? url : "#comprar"}
      onClick={
        ready
          ? undefined
          : (event) => {
              event.preventDefault();
            }
      }
      className={`inline-flex h-12 items-center justify-center bg-orange px-6 font-display text-base font-semibold tracking-wide text-paper transition-colors duration-200 hover:bg-orange-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange ${className}`}
    >
      {children}
    </a>
  );
}
