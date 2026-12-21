/**
 * @file src/pages/ContactPage.jsx
 * @description Contact and Workshop Visit Page.
 */

import PageBanner from "../components/PageBanner"
import ContactForm from "../components/ContactForm"
import { useTranslation } from "../i18n/LanguageContext"
import SEO from "../components/SEO"
import { ROUTES } from "../data/seoData"
import { useAdminData } from "../admin/AdminContext"
import { siteData } from "../data/siteData"
import { MapPin, Navigation, ExternalLink, Phone, MessageCircle } from "lucide-react"

const routeMeta = ROUTES.find((r) => r.path === "/contact")

export default function ContactPage() {
  const { t, lang } = useTranslation()
  const adminData = useAdminData()
  const isMr = lang === "mr"

  const phone = adminData.contact?.phone || adminData.contact?.phone1 || siteData.contact.phone
  const whatsapp = adminData.contact?.whatsapp || siteData.contact.whatsapp
  const address = adminData.contact?.address || siteData.contact.address
  const mapLink = adminData.contact?.mapLink || siteData.contact.mapLink
  const mapUrl =
    mapLink && /^https?:\/\//i.test(mapLink)
      ? mapLink
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          "Shree Keshar Fabrication Works, " + (address || "Maharashtra")
        )}`
  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    "Shree Keshar Fabrication Works " + (address || "Maharashtra")
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`

  return (
    <main>
      <SEO
        title={isMr ? routeMeta.titleMr : routeMeta.titleEn}
        description={isMr ? routeMeta.descriptionMr : routeMeta.descriptionEn}
        image={routeMeta.ogImage}
        url="/contact"
      />
      <PageBanner title={t("contact.pageTitle")} subtitle={t("contact.pageSubtitle")} />

      <ContactForm showHeading={false} />

      <section className="border-t border-[#e2d7c5] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#825816]">
                <MapPin className="h-3.5 w-3.5" />
                <span>{isMr ? "कार्यशाळा भेट" : "Visit Our Workshop"}</span>
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold text-[#1f1916] sm:text-3xl">
                {isMr ? "Google Maps वर आमचे स्थान" : "Find Us on Google Maps"}
              </h2>
              <p className="font-devanagari mt-1.5 max-w-xl text-sm text-[#4a4139]">{address}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#1f1916] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5c1d18] sm:text-sm"
              >
                <Navigation className="h-4 w-4 text-[#d1a34b]" />
                <span>{isMr ? "Google Maps दिशा" : "Directions"}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>

              <a
                href={`tel:${phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 rounded-md border border-[#d6c9b4] bg-white px-4 py-2.5 text-xs font-semibold text-[#1f1916] transition-colors hover:border-[#9a6518] sm:text-sm"
              >
                <Phone className="h-4 w-4 text-[#5c1d18]" />
                <span>{phone}</span>
              </a>

              <a
                href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                  isMr
                    ? "नमस्कार श्री केशर फॅब्रिकेशन, मला तुमच्या वर्कशॉपचा पत्ता व भेट देण्याबद्दल माहिती हवी आहे."
                    : "Hello Shree Keshar Fabrication, I would like directions to your workshop."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#15803d]/40 bg-white px-4 py-2.5 text-xs font-semibold text-[#15803d] transition-colors hover:bg-[#15803d] hover:text-white sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-[#d6c9b4] bg-white">
            <div className="flex items-center justify-between bg-[#1f1916] px-5 py-3 text-xs font-medium text-[#e6dccd] sm:text-sm">
              <span>{isMr ? "श्री केशर फॅब्रिकेशन वर्क्स — कोल्हार खुर्द, राहुरी" : "Shree Keshar Fabrication Works — Kolhar Khurd, Rahuri"}</span>
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#d1a34b] hover:underline"
              >
                <span>{isMr ? "मोठा नकाशा" : "Larger map"}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <iframe
              title="Google Maps Location - Shree Keshar Fabrication Works"
              src={embedUrl}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </div>
        </div>
      </section>
    </main>
  )
}
