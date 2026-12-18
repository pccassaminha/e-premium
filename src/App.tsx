import { useEffect, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Calculator,
  Check,
  ChevronDown,
  Compass,
  Globe2,
  Megaphone,
  PackageCheck,
  Search,
  Ship,
  ShoppingBag,
} from "lucide-react";

import { CheckoutModal } from "./components/CheckoutModal";
import { EbookMockup } from "./components/EbookMockup";
import { ImportPreviewSimulator } from "./components/ImportPreviewSimulator";
import {
  ESSENTIAL_FEATURES,
  PACKAGE_OFFERS,
  PREMIUM_EXTRAS,
  getHotmartCheckoutUrl,
  isHotmartCheckoutReady,
  type PackageId,
} from "./lib/offer-config";
import { initMetaPixel, trackPixelEvent } from "./lib/pixel";

const problemItems = [
  {
    number: "01",
    icon: Search,
    title: "Cansado de minerar sem retorno?",
    text: "Passas horas a procurar fornecedores na China sem ter certeza do que realmente tem saída em Angola.",
  },
  {
    number: "02",
    icon: ShoppingBag,
    title: "Medo de empatar capital?",
    text: "Uma única encomenda mal escolhida significa dezenas de milhares de Kwanzas parados em stock.",
  },
  {
    number: "03",
    icon: Ship,
    title: "Dúvidas na carga aérea ou marítima?",
    text: "Sem critério logístico, o custo do frete pode comer todo o lucro antes da primeira venda.",
  },
  {
    number: "04",
    icon: BookOpen,
    title: "Falta de tempo para testar do zero?",
    text: "Precisas de produtos prontos, números exatos e criativos para anunciar sem perder semanas.",
  },
];

const benefits = [
  {
    icon: Calculator,
    title: "Calculadora de lucros + Aula prática",
    description:
      "Ferramenta incluída nos dois pacotes com aula passo a passo ensinando como calcular custos, frete e margem antes de comprar.",
    span: "md:col-span-3",
    premiumOnly: false,
  },
  {
    icon: Ship,
    title: "Guia de transportadoras aéreas e marítimas",
    description:
      "Critérios práticos para trabalhares com envio aéreo e marítimo da China para Angola com mais previsibilidade.",
    span: "md:col-span-3",
    premiumOnly: false,
  },
  {
    icon: Compass,
    title: "Produtos físicos validados",
    description:
      "Seleção estruturada para evitares palpites na pesquisa de mercado (10 no Essencial).",
    span: "md:col-span-2",
    premiumOnly: false,
  },
  {
    icon: PackageCheck,
    title: "Mais de 20 produtos validados",
    description:
      "Catálogo ampliado com mais de 20 oportunidades físicas para escalar o teu negócio.",
    span: "md:col-span-2",
    premiumOnly: true,
  },
  {
    icon: Megaphone,
    title: "Vídeos prontos para anunciar",
    description:
      "Criativos em vídeo prontos a publicar para acelerares as tuas campanhas de venda.",
    span: "md:col-span-2",
    premiumOnly: true,
  },
];

const questions = [
  {
    question: "O que recebo no Guia Essencial e no Pacote Premium?",
    answer:
      "O Guia Essencial (5.700 Kz) inclui o eBook com 10 produtos validados, o guia de transportadoras aéreas e marítimas, a ferramenta calculadora de lucros e a aula ensinando como fazer os cálculos. O Pacote Premium (12.200 Kz) inclui tudo isso mais de 20 produtos validados e vídeos prontos para anunciar.",
  },
  {
    question: "A calculadora de lucros e a aula estão incluídas nos dois pacotes?",
    answer:
      "Sim. Tanto o Guia Essencial como o Pacote Premium incluem a ferramenta calculadora de lucros e a aula prática ensinando como fazer todos os cálculos passo a passo.",
  },
  {
    question: "Qual é a diferença principal do Pacote Premium?",
    answer:
      "Além de todo o conteúdo do Guia Essencial, o Pacote Premium entrega mais de 20 produtos validados e vídeos prontos para anunciar, por apenas mais 6.500 Kz.",
  },
  {
    question: "O material é 100% digital?",
    answer:
      "Sim. Todos os conteúdos — eBook, guias de transportadoras, calculadora, aula e vídeos — são digitais para consulta imediata no telemóvel ou computador.",
  },
  {
    question: "Preciso de experiência prévia em importação?",
    answer:
      "Não. Os recursos e a aula de cálculos foram organizados para apoiar tanto quem está a começar como quem já vende e quer estruturar compras diretas da China.",
  },
  {
    question: "Como funciona o acesso após o pagamento?",
    answer:
      "Após confirmares o pedido na página oficial de checkout da ZukaniPay, recebes o acesso imediato aos materiais do pacote escolhido.",
  },
];

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState<PackageId>("premium");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [modalPackage, setModalPackage] = useState<PackageId | null>(null);

  useEffect(() => {
    initMetaPixel();
  }, []);

  const handleSelectPackage = (packageId: PackageId) => {
    setSelectedPackage(packageId);
    const offer = PACKAGE_OFFERS[packageId];
    trackPixelEvent("ViewContent", {
      content_name: offer.name,
      content_ids: [packageId],
      content_type: "product",
      value: offer.numericPrice,
      currency: offer.currency,
    });
  };

  const trackInitiateCheckout = (packageId: PackageId) => {
    const offer = PACKAGE_OFFERS[packageId];
    trackPixelEvent("InitiateCheckout", {
      content_name: offer.name,
      content_ids: [packageId],
      content_type: "product",
      value: offer.numericPrice,
      currency: offer.currency,
      num_items: 1,
    });
  };

  const handleCheckout = (packageId: PackageId) => {
    setSelectedPackage(packageId);

    // Clicking Essential always opens the +6.500 Kz upgrade pop-up first
    if (packageId === "essential") {
      setModalPackage("essential");
      return;
    }

    trackInitiateCheckout("premium");
    const url = getHotmartCheckoutUrl("premium");
    if (isHotmartCheckoutReady(url)) {
      window.location.assign(url);
      return;
    }
    setModalPackage("premium");
  };

  return (
    <div className="min-h-screen bg-[#0A0B0E] text-[#F4F4F5] pb-20 md:pb-0">
      {/* Top Bar: 3-zone contract */}
      <header className="md:sticky md:top-0 z-40 border-b border-white/10 bg-[#0A0B0E]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
          <a
            href="#inicio"
            className="font-display text-base font-bold tracking-tight text-[#F4F4F5] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4A843]"
          >
            Produtos Validados
          </a>

          <nav
            className="hidden items-center gap-7 text-sm font-medium text-[#A1A6B3] md:flex"
            aria-label="Navegação principal"
          >
            <a
              href="#ebook"
              className="transition-colors hover:text-[#F4F4F5] whitespace-nowrap shrink-0"
            >
              O eBook
            </a>
            <a
              href="#pacotes"
              className="transition-colors hover:text-[#F4F4F5] whitespace-nowrap shrink-0"
            >
              Pacotes
            </a>
            <a
              href="#beneficios"
              className="transition-colors hover:text-[#F4F4F5] whitespace-nowrap shrink-0"
            >
              Benefícios
            </a>
            <a
              href="#perguntas"
              className="transition-colors hover:text-[#F4F4F5] whitespace-nowrap shrink-0"
            >
              Dúvidas
            </a>
          </nav>

          <a
            href="#pacotes"
            className="hidden md:inline-flex items-center gap-2 rounded-lg bg-[#D4A843] px-4 py-2 text-xs font-bold text-[#0A0B0E] transition-colors hover:bg-[#E5BC5B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843]"
          >
            Escolher Pacote
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section
          id="inicio"
          className="mx-auto grid max-w-6xl items-center gap-7 px-5 pt-8 pb-14 sm:px-8 sm:pt-14 sm:pb-16 lg:grid-cols-12 lg:gap-10 lg:pt-20 lg:pb-24"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#D4A843]">
              <span>Guia Digital</span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span className="text-[#A1A6B3]">Importação China para Angola</span>
            </div>

            <h1 className="mt-3 sm:mt-4 font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#F4F4F5] sm:text-5xl lg:text-[3.35rem]">
              Para de perder tempo a{" "}
              <span className="text-[#D4A843]">minerar produtos</span>: importa da China o que já vende em Angola
            </h1>

            <p className="mt-5 hidden max-w-xl text-base leading-relaxed text-[#A1A6B3] sm:text-lg lg:block">
              Esquece as semanas cansativas de pesquisa às escuras. Acede a produtos físicos já validados, guia de transportadoras aéreas e marítimas, calculadora de lucros e aula prática para começares sem desperdiçar capital.
            </p>

            <div className="mt-7 hidden flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#F4F4F5] lg:flex">
              <span className="inline-flex items-center gap-2">
                <BadgeCheck className="size-4 text-[#D4A843]" aria-hidden="true" />
                Produtos já minerados e validados
              </span>
              <span className="inline-flex items-center gap-2">
                <Globe2 className="size-4 text-[#D4A843]" aria-hidden="true" />
                Rotas China → Angola
              </span>
              <span className="inline-flex items-center gap-2">
                <ShoppingBag className="size-4 text-[#D4A843]" aria-hidden="true" />
                Calculadora + aula de margem
              </span>
            </div>

            <div className="mt-9 hidden flex-wrap items-center gap-4 lg:flex">
              <a
                href={getHotmartCheckoutUrl("premium")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackInitiateCheckout("premium")}
                className="inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-[#D4A843] px-6 py-3 text-sm font-bold text-[#0A0B0E] transition-colors hover:bg-[#E5BC5B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843]"
              >
                Garantir Pacote Premium · {PACKAGE_OFFERS.premium.priceDisplay}
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#pacotes"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-[#F4F4F5] transition-colors hover:border-white/30 hover:bg-white/5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843]"
              >
                Comparar os dois pacotes
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center">
            <EbookMockup />
            <div className="mt-3 flex items-center gap-2 text-xs text-[#A1A6B3]">
              <BookOpen className="size-3.5 text-[#D4A843]" aria-hidden="true" />
              <span>Edição digital · Consulta imediata após compra</span>
            </div>

            {/* Mobile copy & fast checkout positioned right below the book cover */}
            <div className="mt-5 w-full space-y-4 sm:max-w-md lg:hidden">
              <p className="text-sm leading-relaxed text-[#A1A6B3]">
                Esquece as semanas cansativas de pesquisa às escuras. Acede a produtos físicos já validados, guia de transportadoras aéreas e marítimas, calculadora de lucros e aula prática para começares sem desperdiçar capital.
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#F4F4F5]">
                <span className="inline-flex items-center gap-2">
                  <BadgeCheck className="size-4 text-[#D4A843]" aria-hidden="true" />
                  Produtos já minerados e validados
                </span>
                <span className="inline-flex items-center gap-2">
                  <Globe2 className="size-4 text-[#D4A843]" aria-hidden="true" />
                  Rotas China → Angola
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShoppingBag className="size-4 text-[#D4A843]" aria-hidden="true" />
                  Calculadora + aula de margem
                </span>
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                <a
                  href={getHotmartCheckoutUrl("premium")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackInitiateCheckout("premium")}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#D4A843] px-5 py-3 text-sm font-bold text-[#0A0B0E] transition-colors hover:bg-[#E5BC5B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843]"
                >
                  Comprar Premium · {PACKAGE_OFFERS.premium.priceDisplay}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="#pacotes"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-[#F4F4F5] transition-colors hover:border-white/30 hover:bg-white/5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843]"
                >
                  Ver e comparar os 2 pacotes
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 4-column Problem / Fit Strip */}
        <section
          className="border-y border-white/10 bg-[#12141A]/50"
          aria-labelledby="problema-titulo"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D4A843]">
                Chega de tentar adivinhar
              </p>
              <h2
                id="problema-titulo"
                className="mt-3 font-display text-2xl font-bold leading-tight text-[#F4F4F5] sm:text-4xl"
              >
                Minerar produtos sozinho é cansativo — e um erro custa caro.
              </h2>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {problemItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.number}
                    className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#12141A] p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-semibold text-[#D4A843] tabular-nums">
                        {item.number}.
                      </span>
                      <Icon className="size-5 text-[#A1A6B3]" aria-hidden="true" />
                    </div>
                    <div className="mt-8">
                      <h3 className="font-display text-base font-bold text-[#F4F4F5]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A1A6B3]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Material Preview & Simulator */}
        <section
          id="ebook"
          className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
          aria-labelledby="ebook-titulo"
        >
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D4A843]">
                Atalho direto para o lucro
              </p>
              <h2
                id="ebook-titulo"
                className="mt-3 font-display text-3xl font-bold leading-tight text-[#F4F4F5] sm:text-4xl"
              >
                Em vez de semanas a minerar, recebe o trabalho pronto
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A1A6B3]">
                Já filtrámos o mercado por ti. A lista detalhada dos produtos fica reservada exclusivamente a quem adquire o guia, mas podes explorar ao lado como funciona a estrutura, o frete e a calculadora de lucros.
              </p>

              <div className="mt-7 rounded-xl border border-white/10 bg-[#12141A] p-5">
                <p className="text-sm font-semibold text-[#F4F4F5]">
                  Um guia, dois níveis de apoio
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A1A6B3]">
                  Os dois pacotes incluem transportadoras, calculadora de lucros e aula de cálculos. No <strong className="text-[#F4F4F5]">Essencial</strong> levas 10 produtos; no <strong className="text-[#D4A843]">Premium</strong> levas mais de 20 produtos e vídeos prontos para anunciar.
                </p>
              </div>

              <a
                href="#pacotes"
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#D4A843] transition-colors hover:text-[#E5BC5B]"
              >
                Comparar os dois pacotes
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-7">
              <ImportPreviewSimulator />
            </div>
          </div>
        </section>

        {/* Packages Comparison & Conversion Section */}
        <section
          id="pacotes"
          className="border-y border-white/10 bg-[#12141A]/50"
          aria-labelledby="pacotes-titulo"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D4A843]">
                Mais barato do que errar uma única encomenda
              </p>
              <h2
                id="pacotes-titulo"
                className="mt-3 font-display text-3xl font-bold leading-tight text-[#F4F4F5] sm:text-4xl"
              >
                Dois pacotes claros. Escolhe o ideal para o teu momento.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#A1A6B3]">
                Ambos incluem a calculadora de lucros, a aula prática e o guia de transportadoras. O Premium acrescenta mais de 20 produtos validados e vídeos prontos para anunciar.
              </p>
            </div>

            {/* Value Anchoring Strip */}
            <div className="mt-8 grid gap-4 rounded-xl border border-white/10 bg-[#0E1015] p-5 sm:grid-cols-3 sm:p-6">
              <div>
                <p className="text-xs font-medium text-[#A1A6B3]">
                  Semanas a minerar e testar errado
                </p>
                <p className="mt-1 font-mono text-base font-semibold text-[#F4F4F5] line-through tabular-nums">
                  +50.000 Kz em stock parado
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#A1A6B3]">
                  Produzir vídeos e planilhas do zero
                </p>
                <p className="mt-1 font-mono text-base font-semibold text-[#F4F4F5] line-through tabular-nums">
                  +26.500 Kz em tempo e testes
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#D4A843]">
                  O teu atalho pronto hoje
                </p>
                <p className="mt-1 font-mono text-base font-bold text-[#F4F4F5] tabular-nums">
                  A partir de 5.700 Kz · Premium 12.200 Kz
                </p>
              </div>
            </div>

            <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-2">
              {(["essential", "premium"] as PackageId[]).map((pkgId) => {
                const offer = PACKAGE_OFFERS[pkgId];
                const isPremium = pkgId === "premium";
                const isSelected = selectedPackage === pkgId;
                const checkoutUrl = getHotmartCheckoutUrl(pkgId);
                const checkoutReady = isHotmartCheckoutReady(checkoutUrl);

                return (
                  <article
                    key={pkgId}
                    onClick={() => handleSelectPackage(pkgId)}
                    className={`flex flex-col justify-between rounded-xl border p-6 sm:p-8 transition-colors ${
                      isPremium
                        ? "order-1 lg:order-2 border-[#D4A843]/60 bg-[#12141A]"
                        : isSelected
                          ? "order-2 lg:order-1 border-white/30 bg-[#12141A]"
                          : "order-2 lg:order-1 border-white/10 bg-[#0E1015] hover:border-white/20"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-medium text-[#A1A6B3]">
                            {offer.subtitle}
                          </p>
                          <h3 className="mt-1 font-display text-2xl font-bold text-[#F4F4F5]">
                            {offer.name}
                          </h3>
                        </div>
                        {offer.badgeText && (
                          <span className="text-xs font-bold tracking-[0.08em] uppercase text-[#D4A843] whitespace-nowrap">
                            {offer.badgeText}
                          </span>
                        )}
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#A1A6B3]">
                        {offer.description}
                      </p>

                      <div className="mt-6 border-y border-white/10 py-5">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                          <span className="font-mono text-[#A1A6B3] line-through tabular-nums">
                            Antes {offer.compareAtPrice}
                          </span>
                          <span aria-hidden="true" className="text-white/25">·</span>
                          <span className="font-semibold text-[#D4A843]">
                            {offer.savingsLabel}
                          </span>
                        </div>
                        <div className="mt-1.5 flex flex-wrap items-baseline gap-3">
                          <span className="font-mono text-3xl font-bold text-[#F4F4F5] tabular-nums sm:text-4xl">
                            Agora {offer.priceDisplay}
                          </span>
                          <span className="text-xs text-[#A1A6B3]">
                            {offer.priceNote}
                          </span>
                        </div>
                      </div>

                      <div className="mt-6 space-y-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#A1A6B3]">
                            {isPremium
                              ? "Inclui tudo do Pacote Essencial"
                              : "Conteúdo incluído"}
                          </p>
                          <ul className="mt-3 space-y-3">
                            {ESSENTIAL_FEATURES.map((feat) => (
                              <li
                                key={feat.id}
                                className="flex items-start gap-3 text-sm"
                              >
                                <Check
                                  className="mt-0.5 size-4 shrink-0 text-[#D4A843]"
                                  aria-hidden="true"
                                />
                                <div>
                                  <span className="font-medium text-[#F4F4F5]">
                                    {feat.label}
                                  </span>
                                  <p className="mt-0.5 text-xs leading-relaxed text-[#A1A6B3]">
                                    {feat.detail}
                                  </p>
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {isPremium && (
                          <div className="border-t border-white/10 pt-5">
                            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#D4A843]">
                              Exclusivos do Pacote Premium
                            </p>
                            <ul className="mt-3 space-y-3">
                              {PREMIUM_EXTRAS.map((feat) => (
                                <li
                                  key={feat.id}
                                  className="flex items-start gap-3 text-sm"
                                >
                                  <Check
                                    className="mt-0.5 size-4 shrink-0 text-[#D4A843]"
                                    aria-hidden="true"
                                  />
                                  <div>
                                    <span className="font-medium text-[#F4F4F5]">
                                      {feat.label}
                                    </span>
                                    <p className="mt-0.5 text-xs leading-relaxed text-[#A1A6B3]">
                                      {feat.detail}
                                    </p>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-8 pt-2">
                      {isPremium && checkoutReady ? (
                        <a
                          href={checkoutUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => {
                            e.stopPropagation();
                            trackInitiateCheckout(pkgId);
                          }}
                          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#D4A843] px-5 py-3 text-sm font-bold text-[#0A0B0E] transition-colors hover:bg-[#E5BC5B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843]"
                        >
                          {offer.ctaLabel}
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCheckout(pkgId);
                          }}
                          className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843] ${
                            isPremium
                              ? "bg-[#D4A843] text-[#0A0B0E] hover:bg-[#E5BC5B]"
                              : "border border-white/20 bg-white/5 text-[#F4F4F5] hover:bg-white/10"
                          }`}
                        >
                          {offer.ctaLabel}
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Benefits Bento Grid */}
        <section
          id="beneficios"
          className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
          aria-labelledby="beneficios-titulo"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D4A843]">
              Mais do que uma lista
            </p>
            <h2
              id="beneficios-titulo"
              className="mt-3 font-display text-3xl font-bold leading-tight text-[#F4F4F5] sm:text-4xl"
            >
              Recursos pensados para tirares a ideia do papel
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A1A6B3]">
              Cada módulo apoia uma etapa prática da tua pesquisa, importação e divulgação.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-6">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article
                  key={benefit.title}
                  className={`${benefit.span} flex flex-col justify-between rounded-xl border border-white/10 bg-[#12141A] p-6`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex size-10 items-center justify-center rounded-lg border border-white/10 bg-[#0A0B0E] text-[#D4A843]">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    {benefit.premiumOnly && (
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#D4A843]">
                        Exclusivo Premium
                      </span>
                    )}
                  </div>
                  <div className="mt-6">
                    <h3 className="font-display text-lg font-bold text-[#F4F4F5]">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A6B3]">
                      {benefit.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* FAQ */}
        <section
          id="perguntas"
          className="border-t border-white/10 bg-[#12141A]/30"
          aria-labelledby="perguntas-titulo"
        >
          <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D4A843]">
                Perguntas frequentes
              </p>
              <h2
                id="perguntas-titulo"
                className="mt-3 font-display text-3xl font-bold leading-tight text-[#F4F4F5] sm:text-4xl"
              >
                Dúvidas antes de avançar?
              </h2>
              <p className="mt-3 text-base text-[#A1A6B3]">
                Respostas diretas sobre o formato digital, o conteúdo e os dois pacotes.
              </p>
            </div>

            <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {questions.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-base font-semibold text-[#F4F4F5] transition-colors hover:text-[#D4A843] sm:text-lg focus-visible:outline-2 focus-visible:outline-[#D4A843]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`size-5 shrink-0 text-[#A1A6B3] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#D4A843]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 pr-8 text-sm leading-relaxed text-[#A1A6B3]">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final Conversion Banner */}
        <section
          className="border-t border-white/10 bg-[#0A0B0E]"
          aria-labelledby="fecho-titulo"
        >
          <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 sm:py-24">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D4A843]">
              Importação China → Angola
            </p>
            <h2
              id="fecho-titulo"
              className="mt-3 font-display text-3xl font-bold leading-tight text-[#F4F4F5] sm:text-4xl"
            >
              A tua próxima oportunidade de negócio começa com a informação certa.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#A1A6B3]">
              Seleciona o pacote que melhor acompanha os teus objetivos e acede aos produtos e recursos preparados para o mercado angolano.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {isHotmartCheckoutReady(getHotmartCheckoutUrl("premium")) ? (
                <a
                  href={getHotmartCheckoutUrl("premium")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackInitiateCheckout("premium")}
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#D4A843] px-6 py-3 text-sm font-bold text-[#0A0B0E] transition-colors hover:bg-[#E5BC5B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843]"
                >
                  {PACKAGE_OFFERS.premium.ctaLabel}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleCheckout("premium")}
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#D4A843] px-6 py-3 text-sm font-bold text-[#0A0B0E] transition-colors hover:bg-[#E5BC5B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843]"
                >
                  {PACKAGE_OFFERS.premium.ctaLabel}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => handleCheckout("essential")}
                className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-sm font-bold text-[#F4F4F5] transition-colors hover:bg-white/10 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843]"
              >
                {PACKAGE_OFFERS.essential.ctaLabel}
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-5 text-xs text-[#A1A6B3]">
              Pacote Premium: <span className="line-through font-mono tabular-nums">{PACKAGE_OFFERS.premium.compareAtPrice}</span>{" "}
              <strong className="font-mono text-[#D4A843] tabular-nums">{PACKAGE_OFFERS.premium.priceDisplay}</strong>
              <span aria-hidden="true" className="mx-2 text-white/25">·</span>
              Guia Essencial: <span className="line-through font-mono tabular-nums">{PACKAGE_OFFERS.essential.compareAtPrice}</span>{" "}
              <strong className="font-mono text-[#F4F4F5] tabular-nums">{PACKAGE_OFFERS.essential.priceDisplay}</strong>
            </p>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-white/10 bg-[#0A0B0E]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-7 text-xs text-[#A1A6B3] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span className="font-display text-sm font-bold text-[#F4F4F5]">
            Produtos Validados
          </span>
          <span>
            Recursos digitais para explorar oportunidades de importação da China para Angola.
          </span>
          <a
            href="#inicio"
            className="inline-flex items-center gap-1.5 text-[#F4F4F5] transition-colors hover:text-[#D4A843] whitespace-nowrap"
          >
            Voltar ao início
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>

      {/* Mobile fixed bottom 1-tap checkout bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0A0B0E]/95 px-3 py-2.5 backdrop-blur-md md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2">
          <button
            type="button"
            onClick={() => handleCheckout("essential")}
            className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-xs font-bold text-[#F4F4F5] transition-colors hover:bg-white/10 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843]"
          >
            Essencial {PACKAGE_OFFERS.essential.priceDisplay}
          </button>
          <a
            href={getHotmartCheckoutUrl("premium")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackInitiateCheckout("premium")}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#D4A843] px-3 py-2.5 text-xs font-bold text-[#0A0B0E] transition-colors hover:bg-[#E5BC5B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843]"
          >
            Premium {PACKAGE_OFFERS.premium.priceDisplay}
            <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>

      <CheckoutModal
        packageId={modalPackage}
        onClose={() => setModalPackage(null)}
        onTrackCheckout={trackInitiateCheckout}
      />
    </div>
  );
}
