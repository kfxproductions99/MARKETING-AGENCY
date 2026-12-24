import { getWhatsAppUrl } from "@/lib/pricing";

export default function WhatsAppButton() {
  const whatsappUrl = getWhatsAppUrl(
    "Hello KFX Productions, I am interested in your marketing services. Please share more details."
  );

  return (
    <aside aria-label="WhatsApp Contact" className="fixed right-5 bottom-6 z-50 flex items-center group">
      {/* Hover tooltip */}
      <span className="pointer-events-none mr-3 hidden rounded-xl border border-emerald-500/20 bg-[#121c17]/95 px-3.5 py-2 text-[11px] font-semibold text-emerald-300 shadow-xl backdrop-blur-md transition-all duration-300 -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Chat with KFX on WhatsApp
      </span>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with KFX Productions at 0335 5707010"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_25px_rgba(37,211,102,0.45)] transition-all duration-300 hover:scale-110 hover:shadow-[0_14px_35px_rgba(37,211,102,0.65)] focus-visible:outline-emerald-400"
      >
        {/* Subtle pulsing green glow animation */}
        <span
          className="absolute -inset-1.5 animate-ping rounded-full bg-[#25D366] opacity-35"
          style={{ animationDuration: "2.4s" }}
          aria-hidden="true"
        />
        <span
          className="absolute -inset-0.5 rounded-full bg-[#25D366] opacity-60 blur-sm"
          aria-hidden="true"
        />

        {/* WhatsApp Official SVG Logo */}
        <svg
          viewBox="0 0 32 32"
          className="relative h-7 w-7 fill-white"
          aria-hidden="true"
        >
          <path d="M16.01 2.01C8.28 2.01 2 8.29 2 16.02c0 2.58.7 5.09 2.03 7.29L2 30.01l6.92-1.99c2.11 1.22 4.52 1.87 7.09 1.87 7.73 0 14.01-6.28 14.01-14.01 0-3.74-1.46-7.26-4.1-9.9-2.65-2.64-6.17-4.1-9.91-3.97zm0 25.6c-2.26 0-4.47-.62-6.4-1.78l-.46-.28-4.75 1.37 1.39-4.62-.3-.48c-1.25-1.99-1.91-4.31-1.91-6.69 0-6.42 5.22-11.64 11.64-11.64 3.11 0 6.03 1.21 8.23 3.41 2.2 2.2 3.41 5.12 3.41 8.23 0 6.42-5.22 11.65-11.64 11.65l-.78-.17zm6.39-8.73c-.35-.18-2.07-1.02-2.39-1.14-.32-.12-.55-.18-.78.18-.23.35-.9 1.14-1.1 1.37-.2.23-.41.26-.76.09-.35-.18-1.48-.55-2.82-1.74-1.04-.93-1.75-2.08-1.95-2.43-.2-.35-.02-.54.15-.71.16-.16.35-.41.53-.62.18-.2.23-.35.35-.58.12-.23.06-.44-.03-.62-.09-.18-.78-1.89-1.08-2.58-.29-.68-.58-.58-.78-.59l-.67-.01c-.23 0-.62.09-.94.44-.32.35-1.23 1.2-1.23 2.93s1.26 3.4 1.43 3.63c.18.23 2.48 3.79 6.01 5.31.84.36 1.5.58 2.01.74.84.27 1.61.23 2.22.14.68-.1 2.07-.85 2.36-1.66.29-.82.29-1.52.2-1.66-.08-.15-.31-.24-.66-.41z" />
        </svg>
      </a>
    </aside>
  );
}
