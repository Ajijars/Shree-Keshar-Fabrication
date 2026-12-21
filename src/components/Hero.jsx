import { Link } from "react-router-dom"
import { ArrowRight, Calculator, MessageCircle, MapPin } from "lucide-react"
import { siteData } from "../data/siteData"
import { useTranslation } from "../i18n/LanguageContext"
import { useAdminData } from "../admin/AdminContext"

export default function Hero() {
  const { t, lang } = useTranslation()
  const adminData = useAdminData()
  const isMr = lang === "mr"

  const heroImage = adminData.hero?.image || siteData.images.hero
  const whatsapp = adminData.contact?.whatsapp || siteData.contact.whatsapp

  return (
    <section className="relative flex min-h-[84vh] items-end overflow-hidden bg-[#1f1916] pt-24 sm:min-h-[88vh] sm:items-center">
      {/* Full-bleed workshop photograph */}
      <img
        src={heroImage}
        alt={
          isMr
            ? "श्री केशर फॅब्रिकेशन वर्क्स — विठ्ठल यात्रेसाठी तयार केलेला पवित्र रथ"
            : "Shree Keshar Fabrication Works — custom temple chariot (Rath) for Viththal Yatra"
        }
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Directional warm espresso scrim so text stays razor sharp without a floating box */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1f1916] via-[#1f1916]/65 to-[#1f1916]/30 sm:bg-gradient-to-r sm:from-[#1f1916]/90 sm:via-[#1f1916]/65 sm:to-[#1f1916]/25" />

      <div className="relative mx-auto w-full max-w-6xl px-4 pb-12 pt-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl animate-fade-up">
          <p className="font-devanagari flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#e0b862]">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span>
              {isMr
                ? "कोल्हार खुर्द, राहुरी, अहिल्यानगर • महाराष्ट्र"
                : "Kolhar Khurd, Rahuri, Ahilyanagar · Maharashtra"}
            </span>
          </p>

          <h1 className="font-display mt-4 text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
            {isMr ? "विठ्ठलाच्या दिव्य प्रवासासाठी पवित्र रथ निर्माण" : "Custom Temple Chariots Built for Generations"}
          </h1>

          <div className="mt-5 h-[2px] w-16 bg-[#b47b21]" />

          <p className="font-devanagari mt-5 max-w-xl text-sm leading-relaxed text-[#e6dccd] sm:text-lg">
            {t("hero.subTagline")}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#b47b21] px-6 py-3.5 text-sm font-semibold text-[#1f1916] transition-colors hover:bg-[#cb9436]"
            >
              <span>{t("hero.requestQuote")}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/services#estimator"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-[#1f1916]/45 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#d1a34b] hover:bg-[#1f1916]/75"
            >
              <Calculator className="h-4 w-4 text-[#d1a34b]" />
              <span>{isMr ? "रथ खर्च अंदाजपत्रक" : "Estimate Rath Cost"}</span>
            </Link>

            <a
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(t("whatsapp.message"))}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-[#e6dccd] underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              <MessageCircle className="h-4 w-4 text-[#4ade80]" />
              <span>{t("hero.whatsapp")}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
