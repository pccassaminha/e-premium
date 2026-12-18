import { useEffect, useState } from "react";
import { ArrowRight, Check, ShieldCheck, Sparkles, X } from "lucide-react";
import {
  PACKAGE_OFFERS,
  PREMIUM_EXTRAS,
  UPGRADE_DIFFERENCE_DISPLAY,
  getHotmartCheckoutUrl,
  getPackageContents,
  isHotmartCheckoutReady,
  type PackageId,
} from "../lib/offer-config";

interface CheckoutModalProps {
  packageId: PackageId | null;
  onClose: () => void;
  onTrackCheckout: (packageId: PackageId) => void;
}

export function CheckoutModal({
  packageId,
  onClose,
  onTrackCheckout,
}: CheckoutModalProps) {
  const [awaitingLinkFor, setAwaitingLinkFor] = useState<PackageId | null>(null);

  useEffect(() => {
    setAwaitingLinkFor(null);
  }, [packageId]);

  useEffect(() => {
    if (!packageId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [packageId, onClose]);

  if (!packageId) return null;

  const essentialUrl = getHotmartCheckoutUrl("essential");
  const premiumUrl = getHotmartCheckoutUrl("premium");
  const essentialReady = isHotmartCheckoutReady(essentialUrl);
  const premiumReady = isHotmartCheckoutReady(premiumUrl);

  const summaryId = awaitingLinkFor ?? (packageId === "premium" ? "premium" : null);

  if (summaryId) {
    const offer = PACKAGE_OFFERS[summaryId];
    const contents = getPackageContents(summaryId);
    const allItems = [...contents.included, ...contents.premiumExtras];

    return (
      <div
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-3 backdrop-blur-sm sm:items-center sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-modal-title"
        onClick={onClose}
      >
        <div
          className="w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-2xl border border-white/15 bg-[#12141A] p-5 shadow-2xl sm:rounded-xl sm:p-7"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3.5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D4A843]">
                Resumo do pedido
              </p>
              <h3
                id="checkout-modal-title"
                className="mt-1 font-display text-xl font-bold text-[#F4F4F5] sm:text-2xl"
              >
                {offer.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar resumo do pedido"
              className="shrink-0 rounded-lg p-2 text-[#A1A6B3] transition-colors hover:bg-white/5 hover:text-[#F4F4F5] focus-visible:outline-2 focus-visible:outline-[#D4A843]"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="mt-4 flex items-baseline justify-between rounded-lg border border-white/10 bg-[#0A0B0E] px-4 py-3">
            <span className="text-xs text-[#A1A6B3] sm:text-sm">{offer.priceNote}</span>
            <span className="font-mono text-xl font-bold text-[#F4F4F5] tabular-nums sm:text-2xl">
              {offer.priceDisplay}
            </span>
          </div>

          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#A1A6B3]">
              Incluído neste pacote
            </p>
            <ul className="mt-2.5 space-y-2">
              {allItems.map((item) => (
                <li key={item.id} className="flex items-start gap-2.5 text-xs text-[#F4F4F5] sm:text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#D4A843]" aria-hidden="true" />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs text-[#A1A6B3]">
              <ShieldCheck className="size-4 text-[#D4A843]" aria-hidden="true" />
              <span>Checkout seguro</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#D4A843] px-5 py-2.5 text-sm font-bold text-[#0A0B0E] transition-colors hover:bg-[#E5BC5B] whitespace-nowrap sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843]"
            >
              Fechar <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Essential -> Premium upgrade pop-up
  const essentialOffer = PACKAGE_OFFERS.essential;
  const premiumOffer = PACKAGE_OFFERS.premium;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-3 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upsell-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-2xl border border-[#D4A843]/50 bg-[#12141A] p-5 shadow-2xl sm:rounded-xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3.5">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#D4A843]">
              <Sparkles className="size-3.5 shrink-0" aria-hidden="true" />
              Oferta especial antes do pagamento
            </p>
            <h3
              id="upsell-modal-title"
              className="mt-1 font-display text-xl font-bold leading-snug text-[#F4F4F5] sm:text-2xl"
            >
              Leva o Premium por só +{UPGRADE_DIFFERENCE_DISPLAY}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="shrink-0 rounded-lg p-2 text-[#A1A6B3] transition-colors hover:bg-white/5 hover:text-[#F4F4F5] focus-visible:outline-2 focus-visible:outline-[#D4A843]"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Clean Price Anchor Box */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#D4A843]/30 bg-[#0A0B0E] px-3.5 py-3">
          <div>
            <p className="text-[11px] text-[#A1A6B3]">
              Em vez de {essentialOffer.priceDisplay} no Essencial
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#F4F4F5]">
              Fica com o pacote completo por:
            </p>
          </div>
          <div className="text-right">
            <span className="block font-mono text-[11px] text-[#A1A6B3] line-through tabular-nums">
              Antes {premiumOffer.compareAtPrice}
            </span>
            <span className="font-mono text-lg font-bold text-[#D4A843] tabular-nums sm:text-xl">
              {premiumOffer.priceDisplay}
            </span>
          </div>
        </div>

        <p className="mt-3.5 text-xs leading-relaxed text-[#A1A6B3] sm:text-sm">
          Manténs a previsão de lucro dos 10 primeiros produtos, a calculadora, a aula de cálculos e as transportadoras, e desbloqueias imediatamente:
        </p>

        <div className="mt-3 space-y-2.5 rounded-lg border border-white/10 bg-[#0A0B0E] p-3.5 sm:p-4">
          {PREMIUM_EXTRAS.map((extra) => (
            <div key={extra.id} className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-[#D4A843]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#F4F4F5] sm:text-sm">
                  {extra.label}
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-[#A1A6B3] sm:text-xs">
                  {extra.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-5 flex flex-col gap-2.5">
          {premiumReady ? (
            <a
              href={premiumUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                onTrackCheckout("premium");
                onClose();
              }}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#D4A843] px-4 py-3 text-xs font-bold text-[#0A0B0E] transition-colors hover:bg-[#E5BC5B] whitespace-nowrap sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843]"
            >
              <span>Sim, quero o Premium · {premiumOffer.priceDisplay}</span>
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                onTrackCheckout("premium");
                setAwaitingLinkFor("premium");
              }}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#D4A843] px-4 py-3 text-xs font-bold text-[#0A0B0E] transition-colors hover:bg-[#E5BC5B] whitespace-nowrap sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843]"
            >
              <span>Sim, quero o Premium · {premiumOffer.priceDisplay}</span>
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </button>
          )}

          {essentialReady ? (
            <a
              href={essentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                onTrackCheckout("essential");
                onClose();
              }}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-white/15 bg-transparent px-4 py-2.5 text-center text-xs font-semibold text-[#A1A6B3] transition-colors hover:border-white/30 hover:text-[#F4F4F5] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#D4A843]"
            >
              Continuar só com o Essencial · {essentialOffer.priceDisplay}
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                onTrackCheckout("essential");
                setAwaitingLinkFor("essential");
              }}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-white/15 bg-transparent px-4 py-2.5 text-center text-xs font-semibold text-[#A1A6B3] transition-colors hover:border-white/30 hover:text-[#F4F4F5] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#D4A843]"
            >
              Continuar só com o Essencial · {essentialOffer.priceDisplay}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
