export function NotFoundPage(): JSX.Element {
  return (
    <main className="flex-grow flex items-center justify-center relative monolith-gradient overflow-hidden">
      {/* Environmental Depth Layers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]"></div>
        <div className="absolute bottom-[-5%] right-[-5%] w-[30%] h-[30%] rounded-full bg-primary-container/5 blur-[100px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-4xl px-8 flex flex-col items-center text-center">
        {/* Kinetic Monolith Content */}
        <div className="mb-2">
          <span className="text-primary font-headline text-[0.75rem] tracking-[0.2em] uppercase font-medium">HATA</span>
        </div>

        {/* Large 404 Text - The Focal Point */}
        <h1 className="text-[clamp(8rem,20vw,16rem)] font-black leading-none tracking-tighter text-on-surface text-glow select-none">
          404
        </h1>

        <div className="mt-8 space-y-6 max-w-md">
          <p className="text-[1.5rem] font-headline text-on-surface-variant font-light tracking-tight">
            Aradığınız sayfa bulunamadı
          </p>

          {/* Tonal Nesting Divider */}
          <div className="h-[2px] w-12 bg-surface-container-high mx-auto rounded-full"></div>

          <p className="text-on-surface/40 text-sm leading-relaxed">
            İstediğiniz içerik başka bir boyuta taşınmış veya silinmiş olabilir. Chronos hassasiyeti ile ana merkeze dönebilirsiniz.
          </p>
        </div>

        {/* Primary Action */}
        <div className="mt-12 group">
          <a
            href="/"
            className="inline-flex items-center gap-3 px-10 py-5 bg-primary-container text-on-primary-container font-headline font-bold text-lg rounded-full hover:bg-primary transition-all duration-300 active:scale-95 shadow-[0_0_20px_rgba(77,142,255,0.15)] group-hover:shadow-[0_0_40px_rgba(77,142,255,0.3)]"
          >
            Ana Sayfaya Dön
            <span className="material-symbols-outlined text-xl transition-transform group-hover:translate-x-1">arrow_forward</span>
          </a>
        </div>
      </div>

      {/* Decorative Footer */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-20 pointer-events-none">
        <div className="flex items-center gap-8">
          <div className="h-[1px] w-32 bg-gradient-to-r from-transparent to-outline-variant"></div>
          <span className="font-headline tracking-widest text-[0.6rem] text-outline">CHRONOS PRECISION INSTRUMENTS</span>
          <div className="h-[1px] w-32 bg-gradient-to-l from-transparent to-outline-variant"></div>
        </div>
      </div>
    </main>
  );
}
