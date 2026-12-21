import { Link } from "react-router-dom"
import { Truck, Wrench, Hammer, MapPin, ArrowRight } from "lucide-react"
import { useTranslation, serviceIcons } from "../i18n/LanguageContext"
import SectionHeading from "./SectionHeading"

const iconMap = {
  chariot: Truck,
  wrench: Wrench,
  hammer: Hammer,
  map: MapPin,
}

export default function HomeServicesPreview() {
  const { t } = useTranslation()
  const services = t("services.items")

  return (
    <section className="border-t border-[#e2d7c5] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow={t("home.servicesAccent")}
            title={t("home.servicesTitle")}
            subtitle={t("home.servicesSubtitle")}
          />
          <Link
            to="/services"
            className="mb-2 inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#5c1d18] underline decoration-[#c9a76a] underline-offset-4 transition-colors hover:text-[#1f1916]"
          >
            <span>{t("common.allServices")}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = iconMap[serviceIcons[i]] || Wrench
            return (
              <Link
                key={service.title}
                to="/services"
                className="pro-card reveal-on-scroll group flex flex-col justify-between rounded-lg border border-[#e2d7c5] bg-[#faf7f2] p-6"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[#5c1d18]" />
                    <span className="font-display text-xs font-semibold text-[#8c7b67]">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1f1916] transition-colors group-hover:text-[#5c1d18]">
                    {service.title}
                  </h3>
                  {service.description && (
                    <p className="font-devanagari mt-2.5 text-sm leading-relaxed text-[#5a4f45]">
                      {service.description}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex items-center gap-1.5 border-t border-[#e2d7c5] pt-4 text-xs font-semibold text-[#825816] transition-colors group-hover:text-[#5c1d18]">
                  <span>{t("common.readMore")}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
