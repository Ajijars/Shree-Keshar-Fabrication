/**
 * @file src/pages/NotFoundPage.jsx
 * @description Custom 404 page with recovery links and noindex metadata.
 */

import { Link } from "react-router-dom"
import { Home, Wrench, MessageCircle } from "lucide-react"
import { useTranslation } from "../i18n/LanguageContext"
import { useAdminData } from "../admin/AdminContext"
import SEO from "../components/SEO"
import { siteData } from "../data/siteData"

export default function NotFoundPage() {
  const { lang } = useTranslation()
  const adminData = useAdminData()
  const whatsapp = adminData.contact?.whatsapp || siteData.contact.whatsapp
  const isMr = lang === "mr"

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#faf7f2] px-4 py-28">
      <SEO
        title={isMr ? "पृष्ठ आढळले नाही | ४०४" : "Page Not Found | 404"}
        description={
          isMr
            ? "हे पृष्ठ उपलब्ध नाही किंवा हलवले गेले आहे."
            : "The requested page was not found."
        }
        url="/404"
        noindex
      />

      <div className="mx-auto max-w-lg text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#825816]">
          404 Error
        </p>
        <h1 className="font-display mt-2 text-5xl font-bold text-[#5c1d18] sm:text-6xl">
          404
        </h1>
        <h2 className="font-display mt-3 text-2xl font-bold text-[#1f1916]">
          {isMr ? "हे पृष्ठ आढळले नाही" : "Page not found"}
        </h2>
        <p className="font-devanagari mt-3 text-sm leading-relaxed text-[#5a4f45]">
          {isMr
            ? "तुम्ही शोधत असलेले पान काढले गेले आहे किंवा त्याचा पत्ता बदलला आहे."
            : "The page you are looking for may have been moved or is unavailable."}
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1f1916] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5c1d18]"
          >
            <Home className="h-4 w-4" />
            <span>{isMr ? "मुख्यपृष्ठ" : "Back to Home"}</span>
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-[#d6c9b4] bg-white px-5 py-2.5 text-sm font-semibold text-[#1f1916] transition-colors hover:border-[#9a6518]"
          >
            <Wrench className="h-4 w-4 text-[#5c1d18]" />
            <span>{isMr ? "सेवा पहा" : "Our Services"}</span>
          </Link>
          <a
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
              isMr
                ? "नमस्कार, मला श्री केशर फॅब्रिकेशनबद्दल माहिती हवी आहे."
                : "Hello, I would like information about Shree Keshar Fabrication."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#15803d] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </main>
  )
}
