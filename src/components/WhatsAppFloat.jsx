/**
 * @file src/components/WhatsAppFloat.jsx
 * @description Calm desktop-only WhatsApp shortcut (mobile already has MobileQuickBar).
 */

import { MessageCircle } from "lucide-react"
import { siteData } from "../data/siteData"
import { useTranslation } from "../i18n/LanguageContext"
import { useAdminData } from "../admin/AdminContext"

export default function WhatsAppFloat() {
  const { t, lang } = useTranslation()
  const adminData = useAdminData()
  const whatsapp = adminData.contact?.whatsapp || siteData.contact.whatsapp
  const message = encodeURIComponent(t("whatsapp.message"))
  const isMr = lang === "mr"

  return (
    <a
      href={`https://wa.me/${whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsapp.ariaLabel")}
      className="no-print fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full bg-[#15803d] px-4 py-3 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(21,128,61,0.28)] transition-colors hover:bg-[#166534] sm:inline-flex"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="font-devanagari">{isMr ? "WhatsApp संपर्क" : "WhatsApp"}</span>
    </a>
  )
}
