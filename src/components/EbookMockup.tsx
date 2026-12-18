const EBOOK_COVER_SRC =
  "/assets/aistudio/Produtos_Validados__Segredo_Revelado_na_China_e_Angola_1de60f7a.png";

export function EbookMockup({ compact = false }: { compact?: boolean }) {
  return (
    <div className="ebook-perspective flex items-center justify-center py-4 select-none">
      <div
        className={`ebook-volume relative ${
          compact ? "w-[200px] sm:w-[250px]" : "w-[210px] sm:w-[275px] lg:w-[310px]"
        } aspect-[2/3] rounded-r-md bg-[#111319] border border-[#D4A843]/45 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.85)]`}
      >
        <span className="ebook-spine" aria-hidden="true" />
        <span className="ebook-pages-edge" aria-hidden="true" />

        <div className="relative h-full w-full overflow-hidden rounded-r-md bg-[#111319]">
          <img
            src={EBOOK_COVER_SRC}
            alt="Capa do eBook Produtos de Milhões — Produtos Validados: Segredo Revelado na China e Angola."
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
            width={1024}
            height={1536}
          />
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/45 to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}
