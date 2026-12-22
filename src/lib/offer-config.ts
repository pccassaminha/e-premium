export type PackageId = "essential" | "premium";

export interface PackageFeature {
  id: string;
  label: string;
  detail: string;
}

export interface PackageOffer {
  id: PackageId;
  name: string;
  subtitle: string;
  description: string;
  badgeText?: string;
  compareAtPrice: string;
  priceDisplay: string;
  savingsLabel: string;
  numericPrice: number;
  currency: string;
  priceNote: string;
  hotmartUrl: string;
  ctaLabel: string;
}

export const UPGRADE_DIFFERENCE_DISPLAY = "1.000 Kz";

/**
 * Links oficiais de checkout configurados para os dois pacotes.
 */
export const PACKAGE_OFFERS: Record<PackageId, PackageOffer> = {
  essential: {
    id: "essential",
    name: "Guia Essencial",
    subtitle: "Base completa para começar",
    description:
      "Inclui o guia inicial com 10 produtos validados, transportadoras, calculadora de lucros e aula prática de cálculos.",
    compareAtPrice: "5.000 Kz",
    priceDisplay: "2.500 Kz",
    savingsLabel: "Poupas 2.500 Kz (50% OFF)",
    numericPrice: 2500,
    currency: "AOA",
    priceNote: "Pagamento único · Acesso digital",
    hotmartUrl: "https://pay.zukanipay.com/escencial-e-book-produtos-validados",
    ctaLabel: "Garantir Guia Essencial",
  },
  premium: {
    id: "premium",
    name: "Pacote Premium",
    subtitle: "Catálogo ampliado + vídeos prontos",
    description:
      "Tudo do Guia Essencial, elevado para mais de 20 produtos validados e vídeos prontos para anunciar.",
    badgeText: "Mais completo",
    compareAtPrice: "10.000 Kz",
    priceDisplay: "3.500 Kz",
    savingsLabel: "Poupas 6.500 Kz (65% OFF)",
    numericPrice: 3500,
    currency: "AOA",
    priceNote: "Pagamento único · +1.000 Kz sobre o Essencial",
    hotmartUrl: "https://pay.zukanipay.com/premium-e-book-produtos-validados",
    ctaLabel: "Garantir Pacote Premium",
  },
};

export const ESSENTIAL_FEATURES: PackageFeature[] = [
  {
    id: "ebook-produtos",
    label: "eBook com 10 produtos físicos validados",
    detail:
      "Seleção reservada de oportunidades com procura real para importar da China e vender em Angola.",
  },
  {
    id: "transportadoras",
    label: "Guia de transportadoras aéreas e marítimas",
    detail:
      "Critérios claros para escolher entre carga aérea e marítima conforme o tipo de produto e lote.",
  },
  {
    id: "calculadora-lucros",
    label: "Ferramenta calculadora de lucros",
    detail:
      "Calcula custo na China, frete e margem líquida antes de fechares qualquer encomenda.",
  },
  {
    id: "aula-calculos",
    label: "Aula ensinando como fazer os cálculos",
    detail:
      "Explicação prática passo a passo para usares a calculadora sem errar na precificação.",
  },
  {
    id: "previsao-lucro-10-produtos",
    label: "Cálculo de previsão de lucro dos primeiros 10 produtos",
    detail:
      "Projeção detalhada de investimento, custos e lucro estimado dos 10 primeiros produtos para tomares decisões seguras.",
  },
];

export const PREMIUM_EXTRAS: PackageFeature[] = [
  {
    id: "mais-de-20-produtos",
    label: "Mais de 20 produtos físicos validados",
    detail:
      "Acesso ao catálogo alargado com mais de 20 oportunidades para diversificar e escalar vendas.",
  },
  {
    id: "videos-prontos-anunciar",
    label: "Vídeos prontos para anunciar",
    detail:
      "Criativos em vídeo preparados para publicares diretamente nas tuas campanhas e redes sociais.",
  },
];

export function getPackageContents(packageId: PackageId) {
  return {
    included: ESSENTIAL_FEATURES,
    premiumExtras: packageId === "premium" ? PREMIUM_EXTRAS : [],
  };
}

export function isHotmartCheckoutReady(url: string): boolean {
  const trimmed = url.trim();
  return trimmed.startsWith("https://") || trimmed.startsWith("http://");
}

export function getHotmartCheckoutUrl(packageId: PackageId): string {
  return PACKAGE_OFFERS[packageId].hotmartUrl.trim();
}
