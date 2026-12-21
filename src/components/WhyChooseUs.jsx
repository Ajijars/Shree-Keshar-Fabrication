import { Heart, Clock, Palette, MapPinned } from "lucide-react"
import { useTranslation } from "../i18n/LanguageContext"
import SectionHeading from "./SectionHeading"

const icons = [Heart, Clock, Palette, MapPinned]

export default function WhyChooseUs({ showHeading = true }) {
  const { t } = useTranslation()
  const items = t("whyChooseUs.items")

  return (
    <section className="border-t border-[#e2d7c5] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {showHeading && (
          <SectionHeading
            title={t("whyChooseUs.sectionTitle")}
            subtitle={t("whyChooseUs.sectionSubtitle")}
          />
        )}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const Icon = icons[i]
            return (
              <div
                key={item.title}
                className="rounded-lg border border-[#e2d7c5] bg-[#faf7f2] p-6"
              >
                <Icon className="h-5 w-5 text-[#825816]" />
                <h3 className="font-display mt-4 text-lg font-bold text-[#1f1916]">
                  {item.title}
                </h3>
                <p className="font-devanagari mt-2 text-sm leading-relaxed text-[#5a4f45]">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
