/**
 * @file src/components/Footer.jsx
 * @description Grounded site footer with dynamic admin contact info and real social links only.
 */

import { Link } from "react-router-dom"
import { Phone, Mail, MapPin, ArrowUpRight, Lock } from "lucide-react"
import { siteData } from "../data/siteData"
import { useTranslation, navRoutes } from "../i18n/LanguageContext"
import { useAdminData } from "../admin/AdminContext"

function isValidExternalUrl(url) {
  return typeof url === "string" && /^https?:\/\/.+/i.test(url.trim())
}

export default function Footer() {
  const { t, lang } = useTranslation()
  const adminData = useAdminData()
  const year = new Date().getFullYear()
  const isMr = lang === "mr"

  const phone1 = adminData.owners?.prabhakar?.phone || siteData.owners.prabhakar.phone
  const phone2 = adminData.owners?.harsh?.phone || siteData.owners.harsh.phone
  const email = adminData.contact?.email || siteData.contact.email
  const address = adminData.contact?.address || siteData.contact.address
  const mapLink = adminData.contact?.mapLink || siteData.contact.mapLink
  const mapUrl = isValidExternalUrl(mapLink)
    ? mapLink
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        "Shree Keshar Fabrication Works, " + (address || "Maharashtra")
      )}`

  const rawSocial = {
    facebook: adminData.social?.facebook || siteData.social.facebook,
    instagram: adminData.social?.instagram || siteData.social.instagram,
    youtube: adminData.social?.youtube || siteData.social.youtube,
  }
  const activeSocials = Object.entries(rawSocial).filter(([, url]) => isValidExternalUrl(url))

  return (
    <footer className="border-t border-[#3b2f28] bg-[#1f1916] text-[#f3eee4]">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-14 sm:px-6 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt={t("business.name")}
                className="h-10 w-10 rounded-full border border-[#c9a76a]/60 bg-white object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none"
                  if (e.currentTarget.nextSibling) e.currentTarget.nextSibling.style.display = "flex"
                }}
              />
              <div className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#c9a76a]/60 bg-[#2b1e1a]">
                <span className="font-display text-sm font-bold text-[#d1a34b]">SK</span>
              </div>
              <div>
                <p className="font-display font-semibold text-white">{t("business.shortName")}</p>
                <p className="text-[11px] uppercase tracking-wider text-[#d1a34b]">{t("business.tagline")}</p>
              </div>
            </div>
            <p className="font-devanagari mt-4 text-sm font-medium text-[#e7dcc9]">{t("business.name")}</p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#b8aa99]">{t("footer.tagline")}</p>
            <p className="font-devanagari mt-4 text-xs text-[#d1a34b]/80">{t("footer.devotional")}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#d1a34b]">
              {t("footer.quickLinks")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navRoutes.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-[#c9bba8] transition-colors hover:text-white">
                    {t(link.key)}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services#estimator" className="text-[#d1a34b] transition-colors hover:text-[#e6c178]">
                  {isMr ? "रथ खर्च अंदाजपत्रक" : "Rath Cost Estimator"}
                </Link>
              </li>
              <li>
                <Link to="/services#faq" className="text-[#c9bba8] transition-colors hover:text-white">
                  {isMr ? "वारंवार विचारले जाणारे प्रश्न" : "FAQs"}
                </Link>
              </li>
              <li>
                <a href="/sitemap.html" className="text-[#b8aa99] transition-colors hover:text-white">
                  {isMr ? "साइटमॅप" : "Sitemap"}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#d1a34b]">
              {t("footer.contact")}
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#d4c8b8]">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#d1a34b]" />
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <a
                    href={`tel:${phone1.replace(/\s+/g, "")}`}
                    className="font-medium text-white transition-colors hover:text-[#d1a34b]"
                  >
                    {phone1}
                  </a>
                  {phone2 && phone2 !== phone1 && (
                    <a
                      href={`tel:${phone2.replace(/\s+/g, "")}`}
                      className="font-medium text-white transition-colors hover:text-[#d1a34b]"
                    >
                      {phone2}
                    </a>
                  )}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#d1a34b]" />
                <a
                  href={`mailto:${email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d1a34b]" />
                <div>
                  <p className="leading-relaxed">{address}</p>
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#d1a34b] transition-colors hover:text-[#e6c178]"
                  >
                    <span>{isMr ? "Google Maps वर दिशा पहा" : "Get Directions on Google Maps"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </li>
            </ul>

            {activeSocials.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2.5">
                {activeSocials.map(([network, url]) => (
                  <a
                    key={network}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-[#3e322b] px-3 py-1.5 text-xs font-medium capitalize text-[#d4c8b8] transition-colors hover:border-[#d1a34b] hover:text-white"
                  >
                    {network}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#342a24] pt-6 text-xs text-[#9c8e7d] sm:flex-row">
          <div>
            <p>
              © {year} {t("business.name")}. {t("footer.copyright")}
            </p>
            <p className="mt-0.5">{t("footer.ownersLine")}</p>
          </div>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#3b2f28] px-3 py-1.5 text-[11px] text-[#9c8e7d] transition-colors hover:border-[#d1a34b]/60 hover:text-[#d1a34b]"
          >
            <Lock className="h-3 w-3" />
            <span>Admin</span>
          </Link>
        </div>
      </div>
    </footer>
  )
}
