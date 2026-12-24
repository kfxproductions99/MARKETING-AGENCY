export type PricingTier = {
  id: string;
  name: string;
  tagline: string;
  price: string;
  period: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
  waMessage: string;
};

export const WHATSAPP_CONFIG = {
  displayNumber: "0335 5707010",
  internationalNumber: "923355707010",
  url: "https://wa.me/923355707010",
  defaultMessage: "Hello KFX Productions, I am interested in your marketing services. Please share more details.",
};

export function getWhatsAppUrl(customMessage?: string): string {
  const msg = customMessage || WHATSAPP_CONFIG.defaultMessage;
  return `https://wa.me/${WHATSAPP_CONFIG.internationalNumber}?text=${encodeURIComponent(msg)}`;
}

export const PRICING_PACKAGES: PricingTier[] = [
  {
    id: "starter",
    name: "Starter Growth",
    tagline: "Essential digital presence for startups and local businesses.",
    price: "Rs. 25,000",
    period: "/month",
    features: [
      "12 High-Quality Social Media Posts",
      "Facebook & Instagram Page Management",
      "Targeted Meta Ad Campaign Setup",
      "Basic On-Page SEO Optimization",
      "Monthly Performance Report",
      "Direct WhatsApp Communication",
    ],
    ctaText: "Choose Starter",
    waMessage: "Hello KFX Productions, I am interested in the Starter Growth package (Rs. 25,000/mo). Please share more details.",
  },
  {
    id: "growth",
    name: "Growth Engine",
    tagline: "Aggressive multi-channel marketing to drive qualified leads and sales.",
    price: "Rs. 55,000",
    period: "/month",
    popular: true,
    features: [
      "24 Custom Social Posts & Reels / Short Videos",
      "Advanced Meta (FB/IG) & Google Ads Management",
      "Complete Ad Creative & Copywriting",
      "In-Depth Keyword & Competitor SEO",
      "Conversion Rate Optimization (CRO)",
      "Bi-Weekly Strategy & Reporting Calls",
      "Priority WhatsApp & Dedicated Account Manager",
    ],
    ctaText: "Get Growth Package",
    waMessage: "Hello KFX Productions, I am interested in the Growth Engine package (Rs. 55,000/mo). Please share more details.",
  },
  {
    id: "scale",
    name: "Scale & Dominate",
    tagline: "Full-service agency firepower for established brands scaling fast.",
    price: "Rs. 110,000",
    period: "/month",
    features: [
      "Daily Content: High-End Video Production & Reels",
      "Omnichannel Ads (Meta, Google Search, YouTube, TikTok)",
      "Full Technical SEO & Content Marketing Clusters",
      "Custom Website Updates & High-Converting Landing Pages",
      "Influencer & Creator Outreach Management",
      "Weekly Live Dashboard & Deep ROI Tracking",
      "24/7 Dedicated Support & Fast Turnaround",
    ],
    ctaText: "Scale My Brand",
    waMessage: "Hello KFX Productions, I am interested in the Scale & Dominate package (Rs. 110,000/mo). Please share more details.",
  },
];
