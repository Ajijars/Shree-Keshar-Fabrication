export default function SectionHeading({ eyebrow, title, subtitle, light = false, align = "center" }) {
  const isLeft = align === "left"

  return (
    <div
      className={`mb-10 sm:mb-12 max-w-2xl reveal-on-scroll ${
        isLeft ? "text-left" : "mx-auto text-center"
      }`}
    >
      {eyebrow && (
        <p
          className={`font-devanagari text-xs font-semibold uppercase tracking-[0.16em] ${
            light ? "text-[#d1a34b]" : "text-[#825816]"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display mt-2 text-2xl font-bold tracking-tight sm:text-4xl leading-[1.2] ${
          light ? "text-white" : "text-[#1f1916]"
        }`}
      >
        {title}
      </h2>
      <div className={`mt-4 h-[2px] w-12 bg-[#b47b21] ${isLeft ? "" : "mx-auto"}`} />
      {subtitle && (
        <p
          className={`font-devanagari mt-4 text-sm sm:text-base leading-relaxed ${
            light ? "text-[#d4c8b8]" : "text-[#5a4f45]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
