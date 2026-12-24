export default function Footer() {
  return (
    <footer id="footer" className="relative overflow-hidden bg-[#0a0718] py-16 sm:py-24">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-brand/40 to-transparent" />
      <div className="pointer-events-none absolute inset-0 opacity-20 [radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand/20 via-transparent to-transparent" />
      
      <div className="relative mx-auto flex w-full max-w-7xl items-center justify-center px-4">
        <div className="group relative flex items-center justify-center">
          <div className="pointer-events-none absolute -inset-6 rounded-full bg-brand/25 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
          <img
            src="/brand/kfx-logo.webp"
            alt="KFX Productions"
            width={80}
            height={80}
            className="relative h-16 w-16 object-contain transition-transform duration-500 hover:scale-105 sm:h-20 sm:w-20"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = "/brand/kfx-logo.png";
            }}
          />
        </div>
      </div>
    </footer>
  );
}
