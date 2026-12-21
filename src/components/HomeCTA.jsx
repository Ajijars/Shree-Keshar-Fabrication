import { Link } from "react-router-dom"
import { Phone, Images, Users, ArrowRight } from "lucide-react"
import { useTranslation } from "../i18n/LanguageContext"
import SectionHeading from "./SectionHeading"

export default function HomeCTA() {
  const { t, lang } = useTranslation()
  const isMr = lang === "mr"

  const links = [
    {
      to: "/gallery",
      icon: Images,
      title: t("home.ctaGallery"),
      description: t("home.ctaGalleryDesc"),
    },
    {
      to: "/owners",
      icon: Users,
      title: t("home.ctaOwners"),
      description: t("home.ctaOwnersDesc"),
    },
    {
      to: "/contact",
      icon: Phone,
      title: t("home.ctaContact"),
      description: t("home.ctaContactDesc"),
    },
  ]

  return (
    <section className="border-t border-[#e2d7c5] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t("home.ctaDevotional")}
          title={t("home.ctaTitle")}
          subtitle={t("home.ctaSubtitle")}
        />

        <div className="grid gap-5 sm:grid-cols-3">
          {links.map(({ to, icon: Icon, title, description }) => (
            <Link
              key={to}
              to={to}
              className="pro-card reveal-on-scroll group flex flex-col justify-between rounded-lg border border-[#e2d7c5] bg-[#faf7f2] p-6"
            >
              <div>
                <Icon className="h-5 w-5 text-[#5c1d18]" />
                <h3 className="font-display mt-4 text-xl font-bold text-[#1f1916] transition-colors group-hover:text-[#5c1d18]">
                  {title}
                </h3>
                <p className="font-devanagari mt-2 text-sm leading-relaxed text-[#5a4f45]">
                  {description}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-[#825816] transition-colors group-hover:text-[#5c1d18]">
                <span>{isMr ? "पहा" : "Explore"}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
