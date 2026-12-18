import { useState } from "react";
import { Calculator, Lock, PackageCheck, Plane, Ship } from "lucide-react";

type PreviewTab = "ebook" | "shipping" | "calculator";

export function ImportPreviewSimulator() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("ebook");
  const [unitCostUsd, setUnitCostUsd] = useState<number>(6);
  const [quantity, setQuantity] = useState<number>(20);
  const [freightMode, setFreightMode] = useState<"air" | "sea">("air");
  const [resalePriceAoa, setResalePriceAoa] = useState<number>(14500);

  // Illustrative exchange & freight calculation for preview purposes
  const usdToAoa = 920;
  const freightPerUnitUsd = freightMode === "air" ? 3.2 : 1.1;
  const totalUnitCostAoa = Math.round((unitCostUsd + freightPerUnitUsd) * usdToAoa);
  const totalInvestmentAoa = totalUnitCostAoa * quantity;
  const grossRevenueAoa = resalePriceAoa * quantity;
  const estimatedProfitAoa = grossRevenueAoa - totalInvestmentAoa;
  const marginPercent =
    grossRevenueAoa > 0
      ? Math.round((estimatedProfitAoa / grossRevenueAoa) * 100)
      : 0;

  const formatAoa = (value: number) =>
    `${new Intl.NumberFormat("pt-AO").format(value)} Kz`;

  return (
    <div className="rounded-xl border border-white/10 bg-[#12141A] p-5 sm:p-7">
      <div
        className="flex flex-wrap gap-1.5 rounded-lg bg-[#0A0B0E] p-1 border border-white/10"
        role="tablist"
        aria-label="Prévia do conteúdo do material"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "ebook"}
          onClick={() => setActiveTab("ebook")}
          className={`flex-1 min-w-[130px] rounded-md px-3 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843] ${
            activeTab === "ebook"
              ? "bg-[#1B1E27] text-[#F4F4F5]"
              : "text-[#A1A6B3] hover:text-[#F4F4F5]"
          }`}
        >
          O eBook (10 Produtos)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "shipping"}
          onClick={() => setActiveTab("shipping")}
          className={`flex-1 min-w-[130px] rounded-md px-3 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843] ${
            activeTab === "shipping"
              ? "bg-[#1B1E27] text-[#F4F4F5]"
              : "text-[#A1A6B3] hover:text-[#F4F4F5]"
          }`}
        >
          Aéreo vs Marítimo
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "calculator"}
          onClick={() => setActiveTab("calculator")}
          className={`flex-1 min-w-[130px] rounded-md px-3 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A843] ${
            activeTab === "calculator"
              ? "bg-[#1B1E27] text-[#D4A843]"
              : "text-[#A1A6B3] hover:text-[#F4F4F5]"
          }`}
        >
          Prévia Calculadora
        </button>
      </div>

      {activeTab === "ebook" && (
        <div className="mt-6 space-y-4">
          <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <p className="text-xs font-medium text-[#D4A843]">
                Lista reservada aos compradores
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-[#F4F4F5]">
                Estrutura de cada produto no guia
              </h3>
            </div>
            <Lock className="size-4 shrink-0 text-[#A1A6B3] mt-1" aria-hidden="true" />
          </div>

          <div className="grid gap-3">
            {[
              {
                index: "01",
                title: "Seleção validada para revenda",
                desc: "Produtos físicos com procura real, evitando itens bloqueados ou sem saída.",
              },
              {
                index: "02",
                title: "Perfil de transporte recomendado",
                desc: "Indicação clara se o item compensa mais via carga aérea ou marítima.",
              },
              {
                index: "03",
                title: "Enquadramento para o mercado angolano",
                desc: "Notas práticas para avaliar concorrência e posicionamento antes de encomendar.",
              },
            ].map((row) => (
              <div
                key={row.index}
                className="flex items-start gap-3.5 rounded-lg border border-white/10 bg-[#0A0B0E]/70 p-3.5"
              >
                <span className="font-mono text-xs font-semibold text-[#D4A843] tabular-nums pt-0.5">
                  {row.index}.
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#F4F4F5]">{row.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A1A6B3]">
                    {row.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "shipping" && (
        <div className="mt-6 space-y-4">
          <div className="border-b border-white/10 pb-4">
            <p className="text-xs font-medium text-[#D4A843]">
              Incluído nos dois pacotes
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-[#F4F4F5]">
              Orientação sobre transportadoras
            </h3>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-[#0A0B0E]/70 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#F4F4F5]">
                <Plane className="size-4 text-[#D4A843]" aria-hidden="true" />
                <span>Via Aérea</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#A1A6B3]">
                Indicada para validar primeiros lotes com rapidez, peças leves e reposição ágil de stock.
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#0A0B0E]/70 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#F4F4F5]">
                <Ship className="size-4 text-[#D4A843]" aria-hidden="true" />
                <span>Via Marítima</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#A1A6B3]">
                Mais vantajosa para volumes maiores ou produtos mais pesados, reduzindo o custo unitário.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#0A0B0E]/40 px-4 py-3 text-xs text-[#A1A6B3]">
            <PackageCheck className="size-4 shrink-0 text-[#D4A843]" aria-hidden="true" />
            <span>
              Recebes indicações práticas para saberes o que perguntar antes de fechar qualquer envio.
            </span>
          </div>
        </div>
      )}

      {activeTab === "calculator" && (
        <div className="mt-6 space-y-4">
          <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <p className="text-xs font-medium text-[#D4A843]">
                Simulação ilustrativa · Incluída nos 2 pacotes com aula prática
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-[#F4F4F5]">
                Prévia da Calculadora de Lucros
              </h3>
            </div>
            <Calculator className="size-4 shrink-0 text-[#D4A843] mt-1" aria-hidden="true" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs text-[#A1A6B3]">Custo na China (USD / un.)</span>
              <input
                type="number"
                min={1}
                max={500}
                value={unitCostUsd}
                onChange={(e) => setUnitCostUsd(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0A0B0E] px-3 py-2 font-mono text-sm text-[#F4F4F5] tabular-nums focus:border-[#D4A843] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs text-[#A1A6B3]">Quantidade do lote</span>
              <input
                type="number"
                min={1}
                max={1000}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0A0B0E] px-3 py-2 font-mono text-sm text-[#F4F4F5] tabular-nums focus:border-[#D4A843] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs text-[#A1A6B3]">Preço de venda em Angola (Kz)</span>
              <input
                type="number"
                min={500}
                step={500}
                value={resalePriceAoa}
                onChange={(e) =>
                  setResalePriceAoa(Math.max(500, Number(e.target.value) || 500))
                }
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0A0B0E] px-3 py-2 font-mono text-sm text-[#F4F4F5] tabular-nums focus:border-[#D4A843] focus:outline-none"
              />
            </label>

            <div>
              <span className="block text-xs text-[#A1A6B3]">Modalidade simulada</span>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-lg border border-white/15 bg-[#0A0B0E] p-1">
                <button
                  type="button"
                  onClick={() => setFreightMode("air")}
                  className={`rounded-md py-1.5 text-xs font-medium transition-colors ${
                    freightMode === "air"
                      ? "bg-[#1B1E27] text-[#F4F4F5]"
                      : "text-[#A1A6B3] hover:text-[#F4F4F5]"
                  }`}
                >
                  Aéreo
                </button>
                <button
                  type="button"
                  onClick={() => setFreightMode("sea")}
                  className={`rounded-md py-1.5 text-xs font-medium transition-colors ${
                    freightMode === "sea"
                      ? "bg-[#1B1E27] text-[#F4F4F5]"
                      : "text-[#A1A6B3] hover:text-[#F4F4F5]"
                  }`}
                >
                  Marítimo
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 rounded-lg border border-white/10 bg-[#0A0B0E]/80 p-3.5">
            <div>
              <p className="text-[11px] text-[#A1A6B3]">Custo unitário</p>
              <p className="mt-1 font-mono text-sm font-semibold text-[#F4F4F5] tabular-nums">
                {formatAoa(totalUnitCostAoa)}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#A1A6B3]">Lucro bruto est.</p>
              <p
                className={`mt-1 font-mono text-sm font-semibold tabular-nums ${
                  estimatedProfitAoa >= 0 ? "text-[#D4A843]" : "text-rose-400"
                }`}
              >
                {formatAoa(estimatedProfitAoa)}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#A1A6B3]">Margem est.</p>
              <p className="mt-1 font-mono text-sm font-semibold text-[#F4F4F5] tabular-nums">
                {marginPercent}%
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
