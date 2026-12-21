import { useTranslation } from "../i18n/LanguageContext"
import { useAdminData } from "../admin/AdminContext"
import SectionHeading from "./SectionHeading"

export default function About({ showHeading = true }) {
  const { t, lang } = useTranslation()
  const adminData = useAdminData()
  const paragraphs = t("about.paragraphs")
  const stats = t("about.stats")
  const isMr = lang === "mr"

  return (
    <section className="bg-[#faf7f2] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {showHeading && (
          <SectionHeading
            title={t("about.sectionTitle")}
            subtitle={t("about.sectionSubtitle")}
          />
        )}

        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            {paragraphs.map((p, i) => (
              <p key={i} className="font-devanagari text-sm leading-relaxed text-[#3a322c] sm:text-base">
                {p}
              </p>
            ))}

            <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-[#e2d7c5] bg-white p-4 text-center"
                >
                  <p className="font-display text-2xl font-bold text-[#5c1d18]">{stat.value}</p>
                  <p className="font-devanagari mt-1 text-[11px] font-medium text-[#5a4f45]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <figure className="overflow-hidden rounded-lg border border-[#e2d7c5] bg-white p-2.5">
              <div className="img-zoom-container aspect-[4/3] overflow-hidden rounded-md bg-[#f3eee4]">
                <img
                  src={adminData.shopImage || "/images/gallery/rath-7.jpg"}
                  alt={
                    isMr
                      ? "श्री केशर फॅब्रिकेशन कार्यशाळेत तयार होत असलेला रथ"
                      : "Rath under fabrication at Shree Keshar Fabrication Works"
                  }
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="px-2 pt-3 pb-1 text-xs font-medium text-[#5a4f45]">
                {isMr
                  ? "प्रत्यक्ष रथ बांधणी — कोल्हार खुर्द, राहुरी"
                  : "Fabrication bay — Kolhar Khurd, Rahuri, Ahilyanagar"}
              </figcaption>
            </figure>

            <blockquote className="rounded-lg border border-[#e2d7c5] border-l-4 border-l-[#b47b21] bg-white p-6">
              <p className="font-devanagari text-sm font-semibold text-[#5c1d18]">
                {t("about.devotional")}
              </p>
              <p className="font-devanagari mt-2 text-sm leading-relaxed text-[#4a4139]">
                {t("about.devotionalText")}
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
