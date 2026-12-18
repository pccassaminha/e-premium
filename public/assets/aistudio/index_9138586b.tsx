import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Calculator,
  Check,
  Compass,
  Globe2,
  Megaphone,
  PackageCheck,
  Plane,
  Search,
  Ship,
  ShoppingBag,
  Sparkles,
  Video,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import ebookCover from "@/assets/produtos-validados-capa.png.asset.json";
import {
  ESSENTIAL_FEATURES,
  PACKAGE_OFFERS,
  PREMIUM_EXTRAS,
  getConfiguredPrice,
  getHotmartCheckoutUrl,
  getPackageContents,
  isHotmartCheckoutReady,
  type PackageId,
  type PackageFeature,
} from "@/lib/offer-config";

const problemItems = [
  {
    number: "01",
    icon: Search,
    text: "Não sabes quais os produtos que vale a pena investigar.",
  },
  {
    number: "02",
    icon: ShoppingBag,
    text: "Não sabes onde encontrar oportunidades de negócio.",
  },
  {
    number: "03",
    icon: Ship,
    text: "Tens dúvidas sobre transportadoras aéreas e marítimas.",
  },
  {
    number: "04",
    icon: BookOpen,
    text: "Queres começar a vender, mas precisas de orientação e recursos.",
  },
];

const benefits = [
  {
    icon: Compass,
    title: "Descoberta de oportunidades",
    description: "Uma seleção de produtos para despertar a tua pesquisa de mercado.",
  },
  {
    icon: Ship,
    title: "Orientação sobre transportadoras",
    description: "Informações de apoio para transporte aéreo e marítimo.",
  },
  {
    icon: PackageCheck,
    title: "Recursos para preparar o negócio",
    description: "Conteúdos reunidos para organizares os próximos passos.",
  },
  {
    icon: Megaphone,
    title: "Criativos publicitários",
    description: "Materiais prontos a publicar, incluídos apenas no Premium.",
    premiumOnly: true,
  },
  {
    icon: Calculator,
    title: "Calculadora bónus",
    description: "Um recurso de apoio aos cálculos do negócio, exclusivo Premium.",
    premiumOnly: true,
  },
];

const questions = [
  {
    question: "O que recebo depois da compra?",
    answer:
      "Recebes os conteúdos correspondentes ao pacote selecionado. O Essencial inclui o eBook e os dois bónus de transporte; o Premium inclui esses mesmos conteúdos e os extras apresentados nesta página. Consulta as indicações de acesso apresentadas na oferta Hotmart.",
  },
  {
    question: "Qual é a diferença entre Essencial e Premium?",
    answer:
      "O Essencial inclui o eBook com 10 produtos validados e informações sobre transportadoras aéreas e marítimas. O Premium inclui tudo isso, mais produtos bónus adicionais, vídeos exclusivos, criativos publicitários e uma calculadora bónus.",
  },
  {
    question: "O material é digital?",
    answer: "Sim. Os conteúdos apresentados são materiais digitais.",
  },
  {
    question: "Preciso de experiência em importação?",
    answer:
      "Não é indicada experiência prévia como requisito para consultar o material. Os recursos foram reunidos para apoiar quem procura explorar oportunidades de importação e venda.",
  },
  {
    question: "O Premium inclui tudo o que existe no Essencial?",
    answer:
      "Sim. O Premium inclui todos os conteúdos do Essencial. Os produtos bónus adicionais, vídeos, criativos publicitários e calculadora são exclusivos do Premium.",
  },
  {
    question: "Como posso aceder ao material?",
    answer:
      "O método e as indicações de acesso devem ser consultados na oferta Hotmart. Esta página não define um prazo ou método de entrega.",
  },
];

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Produtos para importar da China e vender em Angola | Cassaminha Grupo" },
      {
        name: "description",
        content:
          "Conhece dois pacotes digitais com produtos validados e recursos de apoio para explorar oportunidades de importação da China e venda em Angola.",
      },
      {
        property: "og:title",
        content: "Produtos para importar da China e vender em Angola | Cassaminha Grupo",
      },
      {
        property: "og:description",
        content:
          "Conhece dois pacotes digitais com produtos validados e recursos de apoio para explorar oportunidades de importação da China e venda em Angola.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  const [selectedPackage, setSelectedPackage] = useState<PackageId>("premium");
  const currentOffer = PACKAGE_OFFERS[selectedPackage];
  const currentContents = getPackageContents(selectedPackage);
  const currentPrice = getConfiguredPrice(selectedPackage);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="site-header">
        <div className="page-width flex h-[4.5rem] items-center justify-between gap-5">
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex" aria-label="Navegação principal">
            <a className="transition-colors hover:text-foreground" href="#ebook">O eBook</a>
            <a className="transition-colors hover:text-foreground" href="#beneficios">Benefícios</a>
            <a className="transition-colors hover:text-foreground" href="#perguntas">Perguntas frequentes</a>
          </nav>
          <Button asChild size="sm" className="shrink-0 rounded-sm font-bold">
            <a href="#pacotes">ESCOLHER PACOTE <ArrowRight aria-hidden="true" /></a>
          </Button>
        </div>
      </header>

      <main>
        <section id="inicio" className="page-width hero-grid">
          <div className="reveal-on-load">
            <p className="eyebrow mb-5 flex items-center gap-2">
              <span className="inline-block h-px w-8 bg-gold" />
              Guia digital · China para Angola
            </p>
            <h1 className="hero-title text-4xl sm:text-5xl xl:text-6xl">
              DESCOBRE PRODUTOS <span className="hero-highlight">FÍSICOS PARA IMPORTAR DA CHINA</span> E VENDER EM ANGOLA
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              Acede a produtos validados, descobre oportunidades de negócio e encontra os recursos necessários para começares a importar e vender com mais estratégia.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
              <HeroPoint icon={BadgeCheck} label="Produtos físicos validados" />
              <HeroPoint icon={Globe2} label="Importação da China" />
              <HeroPoint icon={ShoppingBag} label="Venda em Angola" />
            </div>
            <Button asChild size="lg" className="mt-8 min-h-12 rounded-sm px-6 font-bold">
              <a href="#pacotes">
                QUERO DESCOBRIR OS PRODUTOS <ArrowDownRight aria-hidden="true" />
              </a>
            </Button>
          </div>

          <figure className="hero-visual reveal-on-load reveal-delay">
            <div className="hero-book-stage" aria-label="Capa do eBook apresentada como um livro">
              <div className="hero-book-mockup">
                <span className="hero-book-spine" aria-hidden="true" />
                <img
                  className="hero-book-cover"
                  src={ebookCover.url}
                  alt="Capa do eBook Produtos Validados — Segredo Revelado na China e Angola."
                  fetchPriority="high"
                  width="1024"
                  height="1536"
                />
              </div>
            </div>
            <figcaption className="visual-caption">
              <span className="flex items-center gap-2 text-sm font-semibold">
                <BookOpen className="size-4 text-gold" aria-hidden="true" />
                Guia digital de importação
              </span>
              <span className="text-xs uppercase text-muted-foreground">China → Angola</span>
            </figcaption>
          </figure>
        </section>

        <div className="page-width proof-ribbon" aria-label="Temas abordados">
          <ProofItem icon={PackageCheck} label="Produtos validados" />
          <ProofItem icon={Globe2} label="Importação da China" />
          <ProofItem icon={ShoppingBag} label="Oportunidades em Angola" />
        </div>

        <section className="page-width section-space" aria-labelledby="problema-titulo">
          <SectionHeading
            eyebrow="Um caminho mais organizado"
            title="ESTÁS A PROCURAR PRODUTOS PARA COMEÇAR A IMPORTAR?"
            description="Começar pode trazer dúvidas sobre o que investigar, onde procurar e como organizar o processo."
            id="problema-titulo"
          />
          <div className="problem-grid mt-8">
            {problemItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.number} className="problem-item">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-semibold text-gold">{item.number}</span>
                    <Icon className="size-5 text-muted-foreground" aria-hidden="true" />
                  </div>
                  <p className="mt-8 max-w-xs text-base leading-6">{item.text}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
            Este material foi preparado para ajudar a organizar a pesquisa de produtos e reunir recursos de apoio ao processo de importação.
          </p>
        </section>

        <section id="ebook" className="border-y border-border bg-card/30" aria-labelledby="ebook-titulo">
          <div className="page-width ebook-grid section-space">
            <div className="book-stage" aria-label="Mockup 3D do eBook de importação">
              <div className="book-mockup">
                <div className="book-spine" aria-hidden="true" />
                <img
                  className="book-cover-image"
                  src={ebookCover.url}
                  alt="Capa do eBook Produtos Validados — Segredo Revelado na China e Angola."
                  width="1024"
                  height="1536"
                  loading="lazy"
                />
              </div>
            </div>
            <div>
              <p className="eyebrow mb-4">O ponto de partida</p>
              <h2 id="ebook-titulo" className="font-display text-3xl font-bold leading-tight sm:text-4xl">
                CONHECE OS PRODUTOS QUE PREPARÁMOS PARA TI
              </h2>
              <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">
                O eBook reúne uma seleção de 10 produtos validados para importação e revenda. Nesta página, mantemos a lista reservada ao material para que possas conhecer o conteúdo sem revelar os produtos individualmente.
              </p>
              <div className="mt-7 border-l-2 border-gold pl-5">
                <p className="font-semibold">Um guia, dois caminhos de apoio.</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Escolhe o Essencial para aceder ao eBook e aos recursos de transporte, ou o Premium para acrescentar materiais exclusivos.
                </p>
              </div>
              <a href="#pacotes" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-gold transition-colors hover:text-accent">
                VER OS PACOTES <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section id="pacotes" className="page-width section-space" aria-labelledby="pacotes-titulo">
          <SectionHeading
            eyebrow="Escolhe o teu pacote"
            title="DOIS PACOTES. ESCOLHE OS RECURSOS CERTOS PARA TI."
            description="Compara o conteúdo de cada opção. O Premium inclui tudo o que está no Essencial e acrescenta recursos exclusivos."
            id="pacotes-titulo"
          />

          <div className="offer-grid mt-8" role="group" aria-label="Seleciona um pacote">
            <PackageChoice
              id="essential"
              selected={selectedPackage === "essential"}
              onSelect={() => setSelectedPackage("essential")}
            />
            <PackageChoice
              id="premium"
              selected={selectedPackage === "premium"}
              onSelect={() => setSelectedPackage("premium")}
            />
          </div>

          <div className="offer-detail" aria-live="polite" aria-atomic="true">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <p className="eyebrow">Conteúdo selecionado</p>
                {selectedPackage === "premium" ? (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold">
                    <Sparkles className="size-3.5" aria-hidden="true" />
                    INCLUI TUDO DO ESSENCIAL
                  </span>
                ) : null}
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold">{currentOffer.name}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{currentOffer.description}</p>

              <div className="mt-6 grid gap-4">
                <div>
                  <h4 className="mb-4 text-xs font-bold uppercase text-muted-foreground">
                    {selectedPackage === "premium" ? "Tudo o que está no Essencial" : "Incluído no Essencial"}
                  </h4>
                  <div className="grid gap-4">
                    {currentContents.included.map((feature) => (
                      <FeatureRow key={feature.id} feature={feature} />
                    ))}
                  </div>
                </div>
                {currentContents.premiumExtras.length > 0 ? (
                  <div className="mt-2 border-t border-border pt-5">
                    <h4 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase text-gold">
                      <Sparkles className="size-4" aria-hidden="true" /> Exclusivo do Premium
                    </h4>
                    <div className="grid gap-4">
                      {currentContents.premiumExtras.map((feature) => (
                        <FeatureRow key={feature.id} feature={feature} />
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>

            <aside className="flex flex-col justify-center border-t border-border pt-6 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0" aria-label={`Preço e compra: ${currentOffer.name}`}>
              <p className="eyebrow">Investimento</p>
              <p className="mt-3 font-display text-3xl font-bold">
                {currentPrice === "[INSERIR PREÇO]" ? "Preço a definir" : currentPrice}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">Preço do {currentOffer.name}</p>
              <CheckoutAction packageId={selectedPackage} className="mt-6 w-full" />
              {!isHotmartCheckoutReady(getHotmartCheckoutUrl(selectedPackage)) ? (
                <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">
                  Link Hotmart por configurar para esta opção.
                </p>
              ) : null}
            </aside>
          </div>
        </section>

        <section id="beneficios" className="border-y border-border bg-card/30" aria-labelledby="beneficios-titulo">
          <div className="page-width section-space">
            <SectionHeading
              eyebrow="Mais do que uma lista de produtos"
              title="MAIS DO QUE UMA LISTA DE PRODUTOS, RECURSOS PARA TE AJUDAR A COMEÇAR."
              description="Cada pacote reúne materiais para diferentes etapas da tua pesquisa e preparação."
              id="beneficios-titulo"
            />
            <div className="benefit-list mt-8">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <article className="benefit-item" key={benefit.title}>
                    <span className="benefit-icon"><Icon className="size-5" aria-hidden="true" /></span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold">{benefit.title}</h3>
                        {benefit.premiumOnly ? <span className="text-[0.65rem] font-bold uppercase text-gold">Premium</span> : null}
                      </div>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">{benefit.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="perguntas" className="page-width section-space" aria-labelledby="perguntas-titulo">
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              eyebrow="Perguntas frequentes"
              title="TENS DÚVIDAS?"
              description="Encontra aqui respostas sobre o conteúdo e os pacotes."
              id="perguntas-titulo"
            />
            <div className="faq-list mt-8">
              {questions.map((item, index) => (
                <details className="faq-item group" key={item.question} open={index === 0}>
                  <summary className="text-base sm:text-lg">{item.question}</summary>
                  <p className="max-w-2xl pb-5 pr-8 text-sm leading-6 text-muted-foreground">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="closing-section" aria-labelledby="fecho-titulo">
          <div className="page-width section-space">
            <div className="mx-auto max-w-4xl text-center">
              <p className="eyebrow mb-4">Cassaminha Grupo · China → Angola</p>
              <h2 id="fecho-titulo" className="font-display text-3xl font-bold leading-tight sm:text-4xl">
                A TUA PRÓXIMA OPORTUNIDADE DE NEGÓCIO PODE COMEÇAR AQUI.
              </h2>
              <p className="mx-auto mt-5 max-w-2xl leading-7 text-muted-foreground">
                Escolhe o pacote que melhor se adapta aos teus objetivos e descobre os recursos que preparámos para te ajudar a explorar oportunidades de importação e venda.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <CheckoutAction packageId="essential" />
                <CheckoutAction packageId="premium" />
              </div>
              {(!isHotmartCheckoutReady(getHotmartCheckoutUrl("essential")) ||
                !isHotmartCheckoutReady(getHotmartCheckoutUrl("premium"))) ? (
                <p className="mt-4 text-xs text-muted-foreground">Os links de compra serão ativados quando os destinos Hotmart estiverem configurados.</p>
              ) : null}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="page-width flex flex-col gap-3 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span className="font-display font-semibold uppercase">Cassaminha Grupo</span>
          <span>Recursos digitais para explorar oportunidades de importação e venda.</span>
          <a href="#inicio" className="inline-flex items-center gap-1 transition-colors hover:text-foreground">
            Voltar ao início <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}

function HeroPoint({ icon: Icon, label }: { icon: typeof BadgeCheck; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-medium">
      <Icon className="size-4 text-gold" aria-hidden="true" /> {label}
    </span>
  );
}

function ProofItem({ icon: Icon, label }: { icon: typeof BadgeCheck; label: string }) {
  return (
    <span className="proof-item">
      <Icon className="size-4 text-gold" aria-hidden="true" /> {label}
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow: string;
  title: string;
  description: string;
  id: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 id={id} className="font-display text-3xl font-bold leading-tight sm:text-4xl">{title}</h2>
      <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}

function PackageChoice({
  id,
  selected,
  onSelect,
}: {
  id: PackageId;
  selected: boolean;
  onSelect: () => void;
}) {
  const offer = PACKAGE_OFFERS[id];
  const isPremium = id === "premium";

  return (
    <Button
      type="button"
      variant="outline"
      className="offer-choice"
      data-selected={selected}
      data-premium={isPremium}
      aria-pressed={selected}
      onClick={onSelect}
    >
      <span className="flex w-full items-start justify-between gap-3">
        <span>
          <span className="block font-display text-xl font-bold">{offer.name}</span>
          <span className="mt-2 block max-w-sm text-sm font-normal leading-6 text-muted-foreground">{offer.description}</span>
        </span>
        {isPremium ? (
          <span className="shrink-0 border border-gold/60 px-2 py-1 text-[0.62rem] font-bold uppercase text-gold">Mais completo</span>
        ) : null}
      </span>
      <span className="flex items-center gap-2 text-xs font-bold uppercase text-gold">
        {selected ? <Check className="size-4" aria-hidden="true" /> : <ArrowRight className="size-4" aria-hidden="true" />}
        {selected ? "Selecionado" : "Ver conteúdo"}
      </span>
    </Button>
  );
}

function FeatureRow({ feature }: { feature: PackageFeature }) {
  return (
    <div className="feature-row">
      <span className="feature-check"><Check className="size-3.5" aria-hidden="true" /></span>
      <div>
        <p className="text-sm font-semibold">{feature.label}</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">{feature.detail}</p>
      </div>
    </div>
  );
}

function CheckoutAction({
  packageId,
  className,
}: {
  packageId: PackageId;
  className?: string;
}) {
  const offer = PACKAGE_OFFERS[packageId];
  const checkoutUrl = getHotmartCheckoutUrl(packageId);
  const checkoutReady = isHotmartCheckoutReady(checkoutUrl);

  if (checkoutReady) {
    return (
      <Button asChild size="lg" className={className}>
        <a href={checkoutUrl} aria-label={`Comprar ${offer.name} pela Hotmart`}>
          COMPRAR {offer.name} <ArrowRight aria-hidden="true" />
        </a>
      </Button>
    );
  }

  return (
    <Button type="button" size="lg" disabled className={className} aria-label={`Checkout do ${offer.name} por configurar`}>
      LINK HOTMART A CONFIGURAR
    </Button>
  );
}
