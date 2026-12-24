import { Check, Sparkles } from "lucide-react";
import { PRICING_PACKAGES, getWhatsAppUrl } from "@/lib/pricing";
import { SectionHead } from "./ui";

export default function Pricing() {
  return (
    <section id="pricing" className="relative bg-cream py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <SectionHead
          eyebrow="Transparent Investment"
          title={
            <>
              Tailored Marketing Packages for{" "}
              <span className="text-gradient">Pakistani Businesses</span>
            </>
          }
          description="Predictable monthly pricing in Pakistani Rupees with zero hidden fees. Scalable solutions designed to maximize your return on ad spend."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {PRICING_PACKAGES.map((pkg) => {
            const pkgWhatsAppUrl = getWhatsAppUrl(pkg.waMessage);

            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-3xl p-7 transition-all duration-300 sm:p-8 ${
                  pkg.popular
                    ? "border-2 border-brand bg-[#17123a] text-white shadow-[0_25px_60px_-20px_rgba(109,63,212,0.45)] ring-1 ring-brand/50 -translate-y-1 lg:-translate-y-2"
                    : "border border-line bg-white text-ink shadow-[0_10px_35px_-20px_rgba(30,20,70,0.1)] hover:border-brand/30"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand to-brand-light px-3.5 py-1 text-[9.5px] font-bold tracking-[0.14em] text-white uppercase shadow-md">
                      <Sparkles className="h-3 w-3" /> Most Recommended
                    </span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`font-display text-[19px] font-extrabold tracking-[-0.02em] ${
                        pkg.popular ? "text-white" : "text-ink"
                      }`}
                    >
                      {pkg.name}
                    </h3>
                  </div>

                  <p
                    className={`mt-2 text-[12px] leading-relaxed ${
                      pkg.popular ? "text-white/70" : "text-muted"
                    }`}
                  >
                    {pkg.tagline}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5 border-b pb-6 border-line/50">
                    <span
                      className={`font-display text-[32px] font-black tracking-[-0.03em] ${
                        pkg.popular ? "text-white" : "text-ink"
                      }`}
                    >
                      {pkg.price}
                    </span>
                    <span
                      className={`text-[12px] font-medium ${
                        pkg.popular ? "text-white/60" : "text-muted"
                      }`}
                    >
                      {pkg.period}
                    </span>
                  </div>

                  <div className="mt-6">
                    <p
                      className={`text-[10px] font-bold tracking-[0.15em] uppercase ${
                        pkg.popular ? "text-brand-light" : "text-brand"
                      }`}
                    >
                      Package Inclusions:
                    </p>
                    <ul className="mt-4 space-y-3">
                      {pkg.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-[12.5px]">
                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                              pkg.popular
                                ? "bg-brand/35 text-brand-light"
                                : "bg-emerald-50 text-emerald-600"
                            }`}
                          >
                            <Check className="h-2.5 w-2.5" strokeWidth={3} />
                          </span>
                          <span className={pkg.popular ? "text-white/85" : "text-muted"}>
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <a
                    href={pkgWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn w-full gap-2 text-center text-[11.5px] font-bold tracking-[0.08em] uppercase ${
                      pkg.popular
                        ? "bg-white text-ink hover:bg-brand-light hover:text-ink shadow-lg"
                        : "border border-brand/20 bg-brand/5 text-brand hover:bg-brand hover:text-white"
                    }`}
                  >
                    <svg viewBox="0 0 32 32" className="h-4 w-4 fill-current shrink-0" aria-hidden="true">
                      <path d="M16.01 2.01C8.28 2.01 2 8.29 2 16.02c0 2.58.7 5.09 2.03 7.29L2 30.01l6.92-1.99c2.11 1.22 4.52 1.87 7.09 1.87 7.73 0 14.01-6.28 14.01-14.01 0-3.74-1.46-7.26-4.1-9.9-2.65-2.64-6.17-4.1-9.91-3.97zm0 25.6c-2.26 0-4.47-.62-6.4-1.78l-.46-.28-4.75 1.37 1.39-4.62-.3-.48c-1.25-1.99-1.91-4.31-1.91-6.69 0-6.42 5.22-11.64 11.64-11.64 3.11 0 6.03 1.21 8.23 3.41 2.2 2.2 3.41 5.12 3.41 8.23 0 6.42-5.22 11.65-11.64 11.65l-.78-.17zm6.39-8.73c-.35-.18-2.07-1.02-2.39-1.14-.32-.12-.55-.18-.78.18-.23.35-.9 1.14-1.1 1.37-.2.23-.41.26-.76.09-.35-.18-1.48-.55-2.82-1.74-1.04-.93-1.75-2.08-1.95-2.43-.2-.35-.02-.54.15-.71.16-.16.35-.41.53-.62.18-.2.23-.35.35-.58.12-.23.06-.44-.03-.62-.09-.18-.78-1.89-1.08-2.58-.29-.68-.58-.58-.78-.59l-.67-.01c-.23 0-.62.09-.94.44-.32.35-1.23 1.2-1.23 2.93s1.26 3.4 1.43 3.63c.18.23 2.48 3.79 6.01 5.31.84.36 1.5.58 2.01.74.84.27 1.61.23 2.22.14.68-.1 2.07-.85 2.36-1.66.29-.82.29-1.52.2-1.66-.08-.15-.31-.24-.66-.41z" />
                    </svg>
                    {pkg.ctaText} via WhatsApp
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-brand/15 bg-white p-6 text-center sm:p-8">
          <h4 className="font-display text-[16px] font-bold text-ink">
            Need a custom scope or one-time project sprint?
          </h4>
          <p className="mt-1 text-[12.5px] text-muted">
            We provide custom quotes for full brand launches, dedicated e-commerce stores, video shoots, and enterprise retainers.
          </p>
          <a
            href="https://wa.me/923355707010?text=Hello%20KFX%20Productions%2C%20I%20would%20like%20to%20discuss%20a%20custom%20marketing%20quote%20for%20my%20business."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-4 inline-flex !py-2.5 !text-[11px]"
          >
            Request Custom Quote on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
