import { MapPin } from "lucide-react"
import { useTranslation } from "../i18n/LanguageContext"
import SectionHeading from "./SectionHeading"

export default function ServiceAreas() {
  const { t } = useTranslation()
  const cities = t("serviceAreas.cities")

  return (
    <section className="bg-[#1f1916] py-16 text-[#faf7f2] sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          light
          title={t("serviceAreas.title")}
          subtitle={t("serviceAreas.subtitle")}
        />

        <div className="flex flex-wrap justify-center gap-2.5">
          {cities.map((city) => (
            <span
              key={city}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#3e322b] bg-[#2b1e1a] px-4 py-2 text-sm text-[#e6dccd]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#d1a34b]" />
              <span className="font-devanagari">{city}</span>
            </span>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-[#b8aa99]">
          {t("serviceAreas.description")}
        </p>
      </div>
    </section>
  )
}
