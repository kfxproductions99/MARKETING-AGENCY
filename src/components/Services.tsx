import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { Icon, SectionHead } from "./ui";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  onOpenService: (slug: string) => void;
  onOpenContact: (service?: string) => void;
};

export default function Services({ onOpenService, onOpenContact }: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ".services-grid", start: "top 88%", once: true },
      });
      gsap.from(".services-foot", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: ".services-foot", start: "top 94%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  function iconHover(e: React.MouseEvent<HTMLDivElement>) {
    const icon = e.currentTarget.querySelector("[data-service-icon]");
    if (!icon || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(icon, { y: 0, rotate: 0 }, { y: -4, rotate: -7, duration: 0.32, ease: "power2.out", yoyo: true, repeat: 1 });
  }

  return (
    <section ref={sectionRef} id="services" className="relative bg-cream py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <SectionHead
          eyebrow="What We Do"
          title={
            <>
              High-Impact Digital Services That{" "}
              <span className="text-gradient">Grow Your Brand</span>
            </>
          }
          description="From performance advertising to cinematic media production, our multi-disciplinary team delivers end-to-end growth for Pakistani businesses."
          action={
            <a
              href="https://wa.me/923355707010?text=Hello%20KFX%20Productions%2C%20I%20would%20like%20to%20inquire%20about%20your%20complete%20services%20menu."
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow text-[#0f7a37] font-semibold"
            >
              Consult On WhatsApp
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          }
        />

        <div className="services-grid mt-9 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-[0_20px_60px_-50px_rgba(40,25,90,0.5)] sm:grid-cols-2 lg:grid-cols-3 xl:mt-11 xl:grid-cols-5">
          {SERVICES.map((service) => (
            <div
              key={service.slug}
              onMouseEnter={iconHover}
              className="service-card group relative flex flex-col justify-between bg-white p-6 text-left transition-colors duration-300 hover:bg-[#fcfbfe] xl:p-5"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-brand to-brand-light transition-transform duration-500 group-hover:scale-x-100"
              />
              <div>
                <div className="flex w-full items-start justify-between">
                  <span
                    data-service-icon
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand/10 bg-lilac text-brand transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white xl:h-12 xl:w-12"
                  >
                    <Icon name={service.icon} className="h-[21px] w-[21px]" />
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenService(service.slug)}
                    aria-label={`Open details for ${service.title}`}
                    className="rounded-full p-1 text-muted/40 transition hover:bg-brand/10 hover:text-brand"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <h3
                  onClick={() => onOpenService(service.slug)}
                  className="font-display mt-5 cursor-pointer text-[14.5px] leading-snug font-bold tracking-[-0.015em] text-ink transition-colors hover:text-brand xl:text-[14px]"
                >
                  {service.title}
                </h3>

                <p className="mt-2 text-[11px] leading-[1.65] text-muted xl:text-[10.5px]">
                  {service.short}
                </p>

                {service.benefit && (
                  <p className="mt-2.5 rounded-lg bg-mist/90 p-2 text-[9.5px] font-medium leading-relaxed text-ink/75 border border-line/60">
                    <strong className="text-brand font-semibold">Benefit:</strong> {service.benefit}
                  </p>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-line/50 pt-3">
                <button
                  type="button"
                  onClick={() => onOpenService(service.slug)}
                  className="font-display text-[9.5px] font-bold tracking-[0.08em] text-muted transition hover:text-brand uppercase"
                >
                  Details
                </button>
                <a
                  href={`https://wa.me/923355707010?text=${encodeURIComponent(
                    `Hello KFX Productions, I am interested in your ${service.title} service. Please share more details.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[9.5px] font-semibold text-emerald-700 transition hover:bg-[#25D366] hover:text-white"
                >
                  WhatsApp <ArrowRight className="h-2.5 w-2.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="services-foot mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-brand/10 bg-lilac/60 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <p className="flex items-center gap-2.5 text-[12px] text-muted">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span>
              <strong className="font-semibold text-ink">Not sure what you need?</strong> Start with a free growth audit—we&rsquo;ll
              show you the biggest opportunity.
            </span>
          </p>
          <button
            type="button"
            onClick={() => onOpenContact("Free marketing audit")}
            className="link-arrow shrink-0 text-brand"
          >
            Get a free audit <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
