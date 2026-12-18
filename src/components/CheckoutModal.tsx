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
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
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
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-modal-title"
        onClick={onClose}
      >
        <div
          className="w-full max-w-lg rounded-xl border border-white/15 bg-[#12141A] p-6 sm:p-8 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D4A843]">
                Resumo do pedido
              </p>
              <h3
                id="checkout-modal-title"
                className="mt-1 font-display text-2xl font-bold text-[#F4F4F5]"
              >
                {offer.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar resumo do pedido"
              className="rounded-lg p-2 text-[#A1A6B3] transition-colors hover:bg-white/5 hover:text-[#F4F4F5] focus-visible:outline-2 focus-visible:outline-[#D4A843]"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="mt-5 flex items-baseline justify-between rounded-lg border border-white/10 bg-[#0A0B0E] px-4 py-3.5">
            <span className="text-sm text-[#A1A6B3]">{offer.priceNote}</span>
            <span className="font-mono text-2xl font-bold text-[#F4F4F5] tabular-nums">
              {offer.priceDisplay}
            </span>
          </div>

          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#A1A6B3]">
              Incluído neste pacote
            </p>
            <ul className="mt-3 space-y-2.5">
              {allItems.map((item) => (
                <li key={item.id} className="flex items-start gap-2.5 text-sm text-[#F4F4F5]">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#D4A843]" aria-hidden="true" />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs text-[#A1A6B3]">
              <ShieldCheck className="size-4 text-[#D4A843]" aria-hidden="true" />
              <span>Checkout seguro</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D4A843] px-5 py-2.5 text-sm font-bold text-[#0A0B0E] transition-colors hover:bg-[#E5BC5B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843]"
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upsell-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-[#D4A843]/50 bg-[#12141A] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#D4A843]">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Oferta especial de atualização
            </p>
            <h3
              id="upsell-modal-title"
              className="mt-1.5 font-display text-2xl font-bold leading-snug text-[#F4F4F5]"
            >
              Por mais {UPGRADE_DIFFERENCE_DISPLAY}, leva o Pacote Premium completo
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="rounded-lg p-2 text-[#A1A6B3] transition-colors hover:bg-white/5 hover:text-[#F4F4F5] focus-visible:outline-2 focus-visible:outline-[#D4A843]"
          >
            <X className="size-5" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#A1A6B3]">
          Escolheste o <strong className="text-[#F4F4F5]">{essentialOffer.name} ({essentialOffer.priceDisplay})</strong>.
          O <strong className="text-[#F4F4F5]">{premiumOffer.name}</strong> que antes custava{" "}
          <span className="font-mono line-through tabular-nums">{premiumOffer.compareAtPrice}</span>{" "}
          fica por apenas <strong className="font-mono text-[#D4A843] tabular-nums">{premiumOffer.priceDisplay}</strong>{" "}
          (só mais <strong className="text-[#F4F4F5]">{UPGRADE_DIFFERENCE_DISPLAY}</strong>) — manténs a calculadora de lucros, a aula prática e as transportadoras, e desbloqueias imediatamente:
        </p>

        <div className="mt-5 space-y-3 rounded-lg border border-white/10 bg-[#0A0B0E] p-4">
          {PREMIUM_EXTRAS.map((extra) => (
            <div key={extra.id} className="flex items-start gap-3">
              <Check className="mt-0.5 size-4 shrink-0 text-[#D4A843]" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#F4F4F5]">{extra.label}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#A1A6B3]">
                  {extra.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3">
          {premiumReady ? (
            <a
              href={premiumUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                onTrackCheckout("premium");
                onClose();
              }}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#D4A843] px-5 py-3 text-sm font-bold text-[#0A0B0E] transition-colors hover:bg-[#E5BC5B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843]"
            >
              Sim, quero o Premium por {premiumOffer.priceDisplay} (+{UPGRADE_DIFFERENCE_DISPLAY})
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                onTrackCheckout("premium");
                setAwaitingLinkFor("premium");
              }}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#D4A843] px-5 py-3 text-sm font-bold text-[#0A0B0E] transition-colors hover:bg-[#E5BC5B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843]"
            >
              Sim, quero o Premium por {premiumOffer.priceDisplay} (+{UPGRADE_DIFFERENCE_DISPLAY})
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
              className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-white/15 bg-transparent px-4 py-2.5 text-xs font-semibold text-[#A1A6B3] transition-colors hover:border-white/30 hover:text-[#F4F4F5] focus-visible:outline-2 focus-visible:outline-[#D4A843]"
            >
              Não, obrigado. Continuar só com o Guia Essencial ({essentialOffer.priceDisplay})
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                onTrackCheckout("essential");
                setAwaitingLinkFor("essential");
              }}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-white/15 bg-transparent px-4 py-2.5 text-xs font-semibold text-[#A1A6B3] transition-colors hover:border-white/30 hover:text-[#F4F4F5] focus-visible:outline-2 focus-visible:outline-[#D4A843]"
            >
              Não, obrigado. Continuar só com o Guia Essencial ({essentialOffer.priceDisplay})
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
