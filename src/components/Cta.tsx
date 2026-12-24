import { useState, type FormEvent } from "react";
import { Check, Clock3, Sparkles } from "lucide-react";
import { SERVICES } from "@/lib/data";

export default function Cta() {
  const [formValues, setFormValues] = useState({
    name: "",
    phone: "",
    service: "",
    description: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const errs: Record<string, string> = {};
    if (formValues.name.trim().length < 2) {
      errs.name = "Please enter your name.";
    }
    if (formValues.phone.trim().length < 7) {
      errs.phone = "Please enter a valid WhatsApp number (e.g., 0335 5707010).";
    }
    if (!formValues.service) {
      errs.service = "Please select a service.";
    }
    if (formValues.description.trim().length < 5) {
      errs.description = "Please describe your project (minimum 5 characters).";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const message = `Hello KFX Productions,
My name is ${formValues.name.trim()} (WhatsApp: ${formValues.phone.trim()}).
I am interested in: ${formValues.service}.
Project Details: ${formValues.description.trim()}`;

    const url = `https://wa.me/923355707010?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-cream pt-16 pb-12 sm:pt-20 lg:pt-24">
      <div className="container-x">
        <div className="cta-panel relative overflow-hidden rounded-[28px] bg-ink text-white shadow-[0_50px_120px_-60px_rgba(40,20,100,0.7)] sm:rounded-[34px]">
          <div className="pointer-events-none absolute inset-0 [background-image:radial-gradient(60%_100%_at_85%_0%,#6d3fd4_0%,transparent_62%),radial-gradient(50%_80%_at_0%_100%,#3b1d7e_0%,transparent_60%)]" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:56px_56px]" />
          <div className="cta-ring pointer-events-none absolute -top-24 right-[8%] h-72 w-72 rounded-full border border-white/15" />

          <div className="relative grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-12 lg:p-14">
            {/* Left: Contact Info & Value Proposition */}
            <div>
              <span className="font-display inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 text-[9px] font-bold tracking-[0.15em] uppercase backdrop-blur">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                Accepting New Clients
              </span>

              <h2 className="font-display mt-5 max-w-[600px] text-[34px] leading-[1.04] font-extrabold tracking-[-0.045em] sm:text-[44px] lg:text-[50px]">
                Ready to accelerate your <span className="text-gradient brightness-125">growth?</span>
              </h2>

              <p className="mt-4 max-w-md text-[13px] leading-relaxed text-white/65 sm:text-[14px]">
                Contact KFX Productions today. WhatsApp is our fastest channel—get in touch directly with our leadership team
                or fill out the short form to send your project details.
              </p>

              {/* Primary Direct WhatsApp CTA */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="https://wa.me/923355707010?text=Hello%20KFX%20Productions%2C%20I%20am%20interested%20in%20your%20marketing%20services.%20Please%20share%20more%20details."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn group bg-[#25D366] text-white hover:bg-[#1faa53] shadow-[0_12px_30px_-10px_rgba(37,211,102,0.6)]"
                >
                  <svg viewBox="0 0 32 32" className="h-4 w-4 fill-current shrink-0" aria-hidden="true">
                    <path d="M16.01 2.01C8.28 2.01 2 8.29 2 16.02c0 2.58.7 5.09 2.03 7.29L2 30.01l6.92-1.99c2.11 1.22 4.52 1.87 7.09 1.87 7.73 0 14.01-6.28 14.01-14.01 0-3.74-1.46-7.26-4.1-9.9-2.65-2.64-6.17-4.1-9.91-3.97zm0 25.6c-2.26 0-4.47-.62-6.4-1.78l-.46-.28-4.75 1.37 1.39-4.62-.3-.48c-1.25-1.99-1.91-4.31-1.91-6.69 0-6.42 5.22-11.64 11.64-11.64 3.11 0 6.03 1.21 8.23 3.41 2.2 2.2 3.41 5.12 3.41 8.23 0 6.42-5.22 11.65-11.64 11.65l-.78-.17zm6.39-8.73c-.35-.18-2.07-1.02-2.39-1.14-.32-.12-.55-.18-.78.18-.23.35-.9 1.14-1.1 1.37-.2.23-.41.26-.76.09-.35-.18-1.48-.55-2.82-1.74-1.04-.93-1.75-2.08-1.95-2.43-.2-.35-.02-.54.15-.71.16-.16.35-.41.53-.62.18-.2.23-.35.35-.58.12-.23.06-.44-.03-.62-.09-.18-.78-1.89-1.08-2.58-.29-.68-.58-.58-.78-.59l-.67-.01c-.23 0-.62.09-.94.44-.32.35-1.23 1.2-1.23 2.93s1.26 3.4 1.43 3.63c.18.23 2.48 3.79 6.01 5.31.84.36 1.5.58 2.01.74.84.27 1.61.23 2.22.14.68-.1 2.07-.85 2.36-1.66.29-.82.29-1.52.2-1.66-.08-.15-.31-.24-.66-.41z" />
                  </svg>
                  Chat on WhatsApp: 0335 5707010
                </a>
              </div>

              <div className="mt-6 flex flex-col gap-2 text-[11px] text-white/50">
                <p className="flex items-center gap-2">
                  <Clock3 className="h-3.5 w-3.5 text-brand-light" /> Fast Response: Usually under 15 minutes during business hours
                </p>
                <p className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-400" /> Direct strategist consultation, no sales agents
                </p>
              </div>
            </div>

            {/* Right: Short Enquiry Form */}
            <div className="rounded-2xl border border-white/15 bg-white/[0.08] p-6 backdrop-blur-md sm:p-7">
              <h3 className="font-display text-[17px] font-bold text-white">
                Send a Project Enquiry
              </h3>
              <p className="mt-1 text-[11px] text-white/60">
                Submit this form to instantly open WhatsApp with your project parameters.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5">
                <div>
                  <label htmlFor="cta-name" className="block text-[11px] font-semibold text-white/80">
                    Your Name <span className="text-brand-light">*</span>
                  </label>
                  <input
                    id="cta-name"
                    type="text"
                    placeholder="Ahmed Khan"
                    value={formValues.name}
                    onChange={(e) => {
                      setFormValues((v) => ({ ...v, name: e.target.value }));
                      if (errors.name) setErrors((e) => ({ ...e, name: "" }));
                    }}
                    className={`mt-1.5 w-full rounded-xl border bg-white/10 px-3.5 py-2.5 text-[12.5px] text-white placeholder-white/40 outline-none transition focus:border-brand-light focus:bg-white/15 ${
                      errors.name ? "border-red-400" : "border-white/20"
                    }`}
                  />
                  {errors.name && <p className="mt-1 text-[10px] text-red-300">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="cta-phone" className="block text-[11px] font-semibold text-white/80">
                    WhatsApp Number <span className="text-brand-light">*</span>
                  </label>
                  <input
                    id="cta-phone"
                    type="tel"
                    placeholder="0335 5707010"
                    value={formValues.phone}
                    onChange={(e) => {
                      setFormValues((v) => ({ ...v, phone: e.target.value }));
                      if (errors.phone) setErrors((e) => ({ ...e, phone: "" }));
                    }}
                    className={`mt-1.5 w-full rounded-xl border bg-white/10 px-3.5 py-2.5 text-[12.5px] text-white placeholder-white/40 outline-none transition focus:border-brand-light focus:bg-white/15 ${
                      errors.phone ? "border-red-400" : "border-white/20"
                    }`}
                  />
                  {errors.phone && <p className="mt-1 text-[10px] text-red-300">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="cta-service" className="block text-[11px] font-semibold text-white/80">
                    Service Required <span className="text-brand-light">*</span>
                  </label>
                  <select
                    id="cta-service"
                    value={formValues.service}
                    onChange={(e) => {
                      setFormValues((v) => ({ ...v, service: e.target.value }));
                      if (errors.service) setErrors((e) => ({ ...e, service: "" }));
                    }}
                    className={`mt-1.5 w-full rounded-xl border bg-[#1a1438] px-3 py-2.5 text-[12.5px] text-white outline-none transition focus:border-brand-light ${
                      errors.service ? "border-red-400" : "border-white/20"
                    }`}
                  >
                    <option value="" className="bg-[#1a1438] text-white/60">Select a Service</option>
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.title} className="bg-[#1a1438] text-white">
                        {s.title}
                      </option>
                    ))}
                    <option value="Complete Growth Retainer" className="bg-[#1a1438] text-white">Complete Growth Retainer</option>
                    <option value="Other / Custom Inquiry" className="bg-[#1a1438] text-white">Other / Custom Inquiry</option>
                  </select>
                  {errors.service && <p className="mt-1 text-[10px] text-red-300">{errors.service}</p>}
                </div>

                <div>
                  <label htmlFor="cta-description" className="block text-[11px] font-semibold text-white/80">
                    Project Description <span className="text-brand-light">*</span>
                  </label>
                  <textarea
                    id="cta-description"
                    rows={3}
                    placeholder="Briefly tell us about your brand, current challenges, and growth goals..."
                    value={formValues.description}
                    onChange={(e) => {
                      setFormValues((v) => ({ ...v, description: e.target.value }));
                      if (errors.description) setErrors((e) => ({ ...e, description: "" }));
                    }}
                    className={`mt-1.5 w-full rounded-xl border bg-white/10 px-3.5 py-2 text-[12.5px] text-white placeholder-white/40 outline-none transition focus:border-brand-light focus:bg-white/15 ${
                      errors.description ? "border-red-400" : "border-white/20"
                    }`}
                  />
                  {errors.description && <p className="mt-1 text-[10px] text-red-300">{errors.description}</p>}
                </div>

                <button
                  type="submit"
                  className="btn w-full gap-2 bg-[#25D366] !py-3 text-[12px] font-bold text-white uppercase hover:bg-[#1faa53] shadow-lg"
                >
                  <svg viewBox="0 0 32 32" className="h-4 w-4 fill-current shrink-0" aria-hidden="true">
                    <path d="M16.01 2.01C8.28 2.01 2 8.29 2 16.02c0 2.58.7 5.09 2.03 7.29L2 30.01l6.92-1.99c2.11 1.22 4.52 1.87 7.09 1.87 7.73 0 14.01-6.28 14.01-14.01 0-3.74-1.46-7.26-4.1-9.9-2.65-2.64-6.17-4.1-9.91-3.97zm0 25.6c-2.26 0-4.47-.62-6.4-1.78l-.46-.28-4.75 1.37 1.39-4.62-.3-.48c-1.25-1.99-1.91-4.31-1.91-6.69 0-6.42 5.22-11.64 11.64-11.64 3.11 0 6.03 1.21 8.23 3.41 2.2 2.2 3.41 5.12 3.41 8.23 0 6.42-5.22 11.65-11.64 11.65l-.78-.17zm6.39-8.73c-.35-.18-2.07-1.02-2.39-1.14-.32-.12-.55-.18-.78.18-.23.35-.9 1.14-1.1 1.37-.2.23-.41.26-.76.09-.35-.18-1.48-.55-2.82-1.74-1.04-.93-1.75-2.08-1.95-2.43-.2-.35-.02-.54.15-.71.16-.16.35-.41.53-.62.18-.2.23-.35.35-.58.12-.23.06-.44-.03-.62-.09-.18-.78-1.89-1.08-2.58-.29-.68-.58-.58-.78-.59l-.67-.01c-.23 0-.62.09-.94.44-.32.35-1.23 1.2-1.23 2.93s1.26 3.4 1.43 3.63c.18.23 2.48 3.79 6.01 5.31.84.36 1.5.58 2.01.74.84.27 1.61.23 2.22.14.68-.1 2.07-.85 2.36-1.66.29-.82.29-1.52.2-1.66-.08-.15-.31-.24-.66-.41z" />
                  </svg>
                  Send Enquiry Via WhatsApp
                </button>
              </form>
            </div>
          </div>

          {/* Marquee line */}
          <div className="relative overflow-hidden border-t border-white/10 py-3.5">
            <div className="cta-marquee-track font-display flex w-max items-center gap-6 whitespace-nowrap text-[10px] font-bold tracking-[0.22em] text-white/30 uppercase">
              {Array.from({ length: 4 }).map((_, i) => (
                <span key={i} className="flex items-center gap-6" aria-hidden={i > 0}>
                  <span>Performance Marketing</span>
                  <Sparkles className="h-3 w-3 text-brand-light/50" />
                  <span>Creative Video Production</span>
                  <Sparkles className="h-3 w-3 text-brand-light/50" />
                  <span>SEO &amp; High-Rankings</span>
                  <Sparkles className="h-3 w-3 text-brand-light/50" />
                  <span>KFX Productions</span>
                  <Sparkles className="h-3 w-3 text-brand-light/50" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
