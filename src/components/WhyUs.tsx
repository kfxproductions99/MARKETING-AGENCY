import { Lightbulb, ShieldCheck, Banknote, MessageCircle, Laptop, UserCheck } from "lucide-react";
import { SectionHead } from "./ui";

const TRUST_PILLARS = [
  {
    icon: Lightbulb,
    title: "Creative Strategies",
    desc: "Data-backed marketing ideas and storytelling tailored specifically to Pakistani audience psychology and consumer habits.",
  },
  {
    icon: ShieldCheck,
    title: "Professional Execution",
    desc: "High-production video editing, modern graphic design, responsive web design, and conversion-focused ad setups.",
  },
  {
    icon: Banknote,
    title: "Affordable Pakistani Pricing",
    desc: "Transparent, realistic rates in Pakistani Rupees designed to provide maximum return on investment for businesses of all sizes.",
  },
  {
    icon: MessageCircle,
    title: "Clear Communication",
    desc: "Direct WhatsApp support, frequent progress check-ins, and clear reports so you always know how your campaigns are performing.",
  },
  {
    icon: Laptop,
    title: "Modern Digital Solutions",
    desc: "Leveraging the latest AI advertising tools, Meta pixel optimization, Google Search algorithms, and modern funnels.",
  },
  {
    icon: UserCheck,
    title: "Client-Focused Approach",
    desc: "We prioritize your real business revenue and qualified leads over hollow vanity metrics. Your growth is our benchmark.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="relative bg-mist py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <SectionHead
          eyebrow="Why Choose KFX Productions"
          title={
            <>
              Your Strategic Partner for{" "}
              <span className="text-gradient">Measurable Digital Growth</span>
            </>
          }
          description="We combine creative storytelling, performance advertising, and transparent local pricing to help Pakistani brands dominate their industry."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TRUST_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="group relative flex flex-col items-start rounded-2xl border border-line bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-md sm:p-7"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand/15 bg-lilac text-brand transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                <pillar.icon className="h-6 w-6" strokeWidth={1.75} />
              </span>

              <h3 className="font-display mt-5 text-[16px] font-bold tracking-tight text-ink">
                {pillar.title}
              </h3>

              <p className="mt-2 text-[12px] leading-relaxed text-muted">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
