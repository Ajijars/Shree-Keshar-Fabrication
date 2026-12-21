import { Link } from "react-router-dom"
import { Truck, Wrench, Hammer, MapPin, IndianRupee, ArrowRight } from "lucide-react"
import { useTranslation, serviceIcons } from "../i18n/LanguageContext"
import { useAdminData } from "../admin/AdminContext"
import SectionHeading from "./SectionHeading"

const iconMap = {
  chariot: Truck,
  wrench: Wrench,
  hammer: Hammer,
  map: MapPin,
}

export default function Services({ showHeading = true }) {
  const { t, lang } = useTranslation()
  const adminData = useAdminData()
  const services = adminData.services || []
  const isMr = lang === "mr"

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {showHeading && (
          <SectionHeading
            title={t("services.sectionTitle")}
            subtitle={t("services.sectionSubtitle")}
          />
        )}

        <div className="grid gap-6 sm:grid-cols-2">
          {services.map((service, i) => {
            const Icon = iconMap[serviceIcons[i]] || Wrench
            const title = isMr
              ? service.titleMr || service.titleEn
              : service.titleEn || service.titleMr
            const desc = isMr
              ? service.descMr || service.descEn
              : service.descEn || service.descMr

            return (
              <article
                key={service.id || title}
                className="pro-card reveal-on-scroll flex flex-col justify-between overflow-hidden rounded-lg border border-[#e2d7c5] bg-[#faf7f2]"
              >
                <div>
                  {service.image && (
                    <div className="img-zoom-container aspect-video w-full overflow-hidden border-b border-[#e2d7c5] bg-[#f3eee4]">
                      <img
                        src={service.image}
                        alt={title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  )}

                  <div className="p-6 sm:p-7">
                    {!service.image && (
                      <div className="mb-4 flex items-center justify-between">
                        <Icon className="h-5 w-5 text-[#5c1d18]" />
                        <span className="font-display text-xs font-semibold text-[#8c7b67]">
                          0{i + 1}
                        </span>
                      </div>
                    )}

                    <h2 className="font-display text-xl font-bold text-[#1f1916] sm:text-2xl">
                      {title}
                    </h2>
                    <p className="font-devanagari mt-3 text-sm leading-relaxed text-[#4a4139]">
                      {desc}
                    </p>

                    {service.price && (
                      <div className="mt-4 inline-flex items-center gap-1 rounded-md border border-[#d6c9b4] bg-white px-3 py-1 text-sm font-semibold text-[#5c1d18]">
                        <IndianRupee className="h-3.5 w-3.5" />
                        <span>{service.price}</span>
                        {service.priceNote && (
                          <span className="text-xs font-normal text-[#6f6459]">
                            ({service.priceNote})
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[#e2d7c5] bg-white px-6 py-3.5">
                  <span className="text-xs font-medium text-[#6f6459]">
                    {isMr ? "सानुकूल निर्मिती उपलब्ध" : "Custom-built to order"}
                  </span>
                  <Link
                    to={`/contact?service=${encodeURIComponent(title)}`}
                    className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#5c1d18] transition-colors hover:text-[#1f1916]"
                  >
                    <span>{isMr ? "चौकशी करा" : "Request Quote"}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
