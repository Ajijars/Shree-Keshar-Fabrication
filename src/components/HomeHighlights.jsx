import { Link } from "react-router-dom"
import { Heart, Clock, Palette, MapPinned, ArrowRight } from "lucide-react"
import { useTranslation } from "../i18n/LanguageContext"
import SectionHeading from "./SectionHeading"

const icons = [Heart, Clock, Palette, MapPinned]

export default function HomeHighlights() {
  const { t } = useTranslation()
  const items = t("whyChooseUs.items")

  return (
    <section className="bg-[#faf7f2] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t("home.highlightsAccent")}
          title={t("home.highlightsTitle")}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const Icon = icons[i]
            return (
              <div
                key={item.title}
                className="reveal-on-scroll rounded-lg border border-[#e2d7c5] bg-white p-6"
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

        <div className="mt-10 text-center">
          <Link
            to="/about"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5c1d18] underline decoration-[#c9a76a] underline-offset-4 transition-colors hover:text-[#1f1916]"
          >
            <span>{t("common.readMore")}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
