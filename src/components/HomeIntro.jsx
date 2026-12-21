import { Link } from "react-router-dom"
import { ArrowRight, Check } from "lucide-react"
import { useTranslation } from "../i18n/LanguageContext"
import { useAdminData } from "../admin/AdminContext"

export default function HomeIntro() {
  const { t, lang } = useTranslation()
  const adminData = useAdminData()
  const paragraphs = t("about.paragraphs")
  const isMr = lang === "mr"

  const highlights = isMr
    ? [
        "दिंडी व पायी यात्रेसाठी खास रथ डिझाइन",
        "गॅल्व्हनाइज्ड व हाय-टेन्साइल स्टील चेसिस",
        "कस्टम देव्हारा, छत्र व पितळी कोरीव काम",
        "वेळेत डिलिव्हरी व संपूर्ण महाराष्ट्रात वाहतूक",
      ]
    : [
        "Built specifically for Dindi & Payi Yatra routes",
        "High-tensile, anti-rust structural steel chassis",
        "Custom Deoghar, canopy & brass ornamentation",
        "On-time delivery and transport across Maharashtra",
      ]

  return (
    <section className="bg-[#faf7f2] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6 reveal-from-left">
            <p className="font-devanagari text-xs font-semibold uppercase tracking-[0.16em] text-[#825816]">
              {t("home.introAccent")}
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold leading-tight text-[#1f1916] sm:text-4xl">
              {t("home.introTitle")}
            </h2>
            <div className="mt-4 h-[2px] w-12 bg-[#b47b21]" />

            <p className="font-devanagari mt-5 text-sm leading-relaxed text-[#3a322c] sm:text-base">
              {paragraphs[0]}
            </p>
            <p className="font-devanagari mt-3 text-sm leading-relaxed text-[#5a4f45]">
              {t("home.introP2")}
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#2f2722]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5c1d18]" />
                  <span className="font-devanagari">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-md bg-[#1f1916] px-6 py-3 text-sm font-semibold text-[#faf7f2] transition-colors hover:bg-[#5c1d18]"
              >
                <span>{t("common.readMore")}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/owners"
                className="text-sm font-semibold text-[#5c1d18] underline decoration-[#c9a76a] underline-offset-4 transition-colors hover:text-[#1f1916]"
              >
                {isMr ? "कारागीरांना भेटा" : "Meet the craftsmen"}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 reveal-from-right">
            <figure className="overflow-hidden rounded-lg border border-[#e2d7c5] bg-white p-2.5 shadow-[0_10px_30px_-20px_rgba(31,25,22,0.3)]">
              <div className="img-zoom-container aspect-[4/3] overflow-hidden rounded-md bg-[#f3eee4]">
                <img
                  src={adminData.shopImage || "/images/gallery/rath-8.jpg"}
                  alt={
                    isMr
                      ? "श्री केशर फॅब्रिकेशन कार्यशाळेत तयार झालेला रथ"
                      : "Completed Rath at Shree Keshar Fabrication Works"
                  }
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="flex items-center justify-between px-2 pt-3 pb-1 text-xs text-[#5a4f45]">
                <span className="font-devanagari font-medium text-[#1f1916]">
                  {isMr ? "प्रत्यक्ष कार्यशाळा — रथ निर्मिती" : "Workshop floor — Kolhar Khurd, Rahuri"}
                </span>
                <span className="font-display font-semibold text-[#825816]">25+ Yrs</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
