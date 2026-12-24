export default function FinalBranding() {
  return (
    <section className="relative overflow-hidden bg-[#110c28] py-20 text-white sm:py-28">
      {/* Subtle ambient lighting */}
      <div className="pointer-events-none absolute inset-0 [radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand/20 via-transparent to-transparent" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[120px]" />
      
      <div className="container-x relative">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-center text-center">
          {/* Logo alongside name in premium minimal branding */}
          <div className="group flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-7">
            <div className="relative">
              <div className="pointer-events-none absolute -inset-3 rounded-full bg-brand/30 opacity-75 blur-xl transition duration-700 group-hover:opacity-100" />
              <img
                src="/brand/kfx-logo.webp"
                alt="KFX Productions Logo"
                width={88}
                height={88}
                className="relative h-20 w-20 object-contain drop-shadow-[0_10px_25px_rgba(109,63,212,0.4)] transition-transform duration-500 group-hover:scale-105 sm:h-22 sm:w-22"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = "/brand/kfx-logo.png";
                }}
              />
            </div>
            
            <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <h2 className="font-display text-[28px] font-extrabold tracking-[-0.03em] text-white sm:text-[38px] lg:text-[44px]">
                KFX PRODUCTIONS
              </h2>
              <p className="font-display mt-1 text-[11px] font-bold tracking-[0.25em] text-brand-light uppercase sm:text-[12px]">
                Digital Marketing &amp; Creative Media Agency
              </p>
            </div>
          </div>

          <div className="mt-8 h-px w-24 bg-gradient-to-r from-transparent via-brand/60 to-transparent" />

          <p className="mt-7 max-w-xl text-[13.5px] leading-relaxed text-white/60 sm:text-[14.5px]">
            Crafting high-performance marketing campaigns, cinematic visual content, and scalable digital strategies
            for ambitious brands across Pakistan and worldwide.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://wa.me/923355707010?text=Hello%20KFX%20Productions%2C%20I%20am%20interested%20in%20partnering%20with%20your%20agency.%20Please%20share%20more%20details."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !px-7 !py-3 text-[12px]"
            >
              Partner With KFX
            </a>
            <a
              href="#services"
              className="btn border border-white/20 bg-white/[0.05] !px-7 !py-3 text-[12px] text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10"
            >
              Explore Solutions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
