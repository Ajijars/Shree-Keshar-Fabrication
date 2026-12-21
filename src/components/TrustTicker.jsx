import { useTranslation } from "../i18n/LanguageContext"

export default function TrustTicker() {
  const { t } = useTranslation()
  const stats = t("about.stats")

  return (
    <section
      aria-label="Workshop credentials"
      className="border-b border-[#e2d7c5] bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 divide-y divide-[#e2d7c5] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-6 text-center sm:py-7 ${idx % 2 === 1 ? "border-l border-[#e2d7c5] sm:border-l-0" : ""}`}
            >
              <p className="font-display text-2xl font-bold text-[#5c1d18] sm:text-3xl">
                {stat.value}
              </p>
              <p className="font-devanagari mt-1 text-xs font-medium text-[#5a4f45] sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
