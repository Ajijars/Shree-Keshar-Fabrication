export default function PageBanner({ title, subtitle, eyebrow }) {
  return (
    <section className="border-b border-[#3b2f28] bg-[#1f1916] pb-12 pt-28 text-[#faf7f2] sm:pb-16 sm:pt-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {eyebrow && (
          <p className="font-devanagari text-xs font-semibold uppercase tracking-[0.16em] text-[#d1a34b]">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display mt-2 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <div className="mt-4 h-[2px] w-14 bg-[#b47b21]" />
        {subtitle && (
          <p className="font-devanagari mt-4 max-w-2xl text-sm leading-relaxed text-[#cfc2b0] sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
