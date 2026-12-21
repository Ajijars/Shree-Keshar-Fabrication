import { Phone, MessageCircle } from "lucide-react"
import { siteData } from "../data/siteData"
import { useTranslation } from "../i18n/LanguageContext"
import { useAdminData } from "../admin/AdminContext"
import SectionHeading from "./SectionHeading"
import SiteImage from "./SiteImage"

export default function Owners({ showHeading = true }) {
  const { t, tReplace, lang } = useTranslation()
  const adminData = useAdminData()
  const translationOwners = t("owners.items")
  const isMr = lang === "mr"

  return (
    <section className="bg-[#faf7f2] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {showHeading && (
          <SectionHeading
            title={t("owners.sectionTitle")}
            subtitle={t("owners.sectionSubtitle")}
          />
        )}

        <div className="grid gap-8 md:grid-cols-2">
          {translationOwners.map((owner, index) => {
            const key = siteData.ownerKeys[index]
            const staticOwner = siteData.owners[key]
            const adminOwner = adminData.owners?.[key] || {}

            const displayName = isMr
              ? adminOwner.nameMr || owner.name
              : adminOwner.nameEn || owner.name
            const displayRole = isMr
              ? adminOwner.roleMr || owner.role
              : adminOwner.roleEn || owner.role
            const displayBio = isMr
              ? adminOwner.bioMr || owner.bio
              : adminOwner.bioEn || owner.bio
            const displayPhone = adminOwner.phone || staticOwner?.phone
            const displayImage = adminOwner.image || staticOwner?.image
            const cleanDigits = displayPhone
              ? displayPhone.replace(/\D/g, "").replace(/^9191/, "91").replace(/^(\d{10})$/, "91$1")
              : ""

            return (
              <article
                key={key}
                className="overflow-hidden rounded-lg border border-[#e2d7c5] bg-white"
              >
                <div className="img-zoom-container bg-[#f3eee4]">
                  <SiteImage
                    src={displayImage}
                    alt={displayName}
                    label={displayName}
                    sublabel={tReplace("placeholders.ownerPhoto", { name: displayName })}
                    aspect="aspect-[5/4]"
                    variant="gold"
                    className="rounded-none"
                    imgClassName="object-cover object-top"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#825816]">
                    {displayRole}
                  </p>
                  <h2 className="font-display mt-1 text-2xl font-bold text-[#1f1916]">
                    {displayName}
                  </h2>
                  <p className="font-devanagari mt-3 text-sm leading-relaxed text-[#4a4139]">
                    {displayBio}
                  </p>

                  {displayPhone && (
                    <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#ece3d4] pt-5">
                      <a
                        href={`tel:${displayPhone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1.5 rounded-md bg-[#1f1916] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5c1d18]"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span>{displayPhone}</span>
                      </a>
                      <a
                        href={`https://wa.me/${cleanDigits}?text=${encodeURIComponent(
                          isMr
                            ? `नमस्कार ${displayName}, मला रथ / फॅब्रिकेशन कामाबद्दल माहिती हवी आहे.`
                            : `Hello ${displayName}, I would like to inquire about Rath / fabrication work.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#15803d]/40 bg-white px-4 py-2 text-xs font-semibold text-[#15803d] transition-colors hover:bg-[#15803d] hover:text-white"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>{isMr ? "WhatsApp" : "WhatsApp"}</span>
                      </a>
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
