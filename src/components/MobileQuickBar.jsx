/**
 * @file src/components/MobileQuickBar.jsx
 * @description Thumb-friendly sticky mobile action bar for call, WhatsApp, estimator, and gallery.
 */

import { Link } from "react-router-dom"
import { Phone, MessageCircle, Calculator, Image as ImageIcon } from "lucide-react"
import { siteData } from "../data/siteData"
import { useTranslation } from "../i18n/LanguageContext"
import { useAdminData } from "../admin/AdminContext"

export default function MobileQuickBar() {
  const { lang } = useTranslation()
  const adminData = useAdminData()
  const phone = adminData.contact?.phone || adminData.contact?.phone1 || siteData.contact.phone
  const whatsapp = adminData.contact?.whatsapp || siteData.contact.whatsapp
  const isMr = lang === "mr"

  const whatsappMsg = encodeURIComponent(
    isMr
      ? "नमस्कार श्री केशर फॅब्रिकेशन, मला नवीन रथ / फॅब्रिकेशन कामाबद्दल माहिती हवी आहे."
      : "Hello Shree Keshar Fabrication, I would like to inquire about Rath / fabrication works."
  )

  return (
    <aside
      aria-label="Mobile quick actions"
      className="fixed inset-x-0 bottom-0 z-40 block border-t border-[#e2d7c5] bg-white/98 px-2 py-1.5 shadow-[0_-4px_16px_rgba(31,25,22,0.08)] sm:hidden"
      style={{ paddingBottom: "max(0.45rem, env(safe-area-inset-bottom))" }}
    >
      <div className="grid grid-cols-4 items-center gap-1 text-center">
        <a
          href={`tel:${phone.replace(/\s+/g, "")}`}
          className="flex flex-col items-center justify-center rounded-md py-1.5 text-[#5c1d18] active:bg-[#f3eee4]"
        >
          <Phone className="h-4.5 w-4.5" />
          <span className="font-devanagari mt-1 text-[11px] font-semibold text-[#1f1916]">
            {isMr ? "कॉल करा" : "Call"}
          </span>
        </a>

        <a
          href={`https://wa.me/${whatsapp}?text=${whatsappMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center rounded-md py-1.5 text-[#15803d] active:bg-[#f3eee4]"
        >
          <MessageCircle className="h-4.5 w-4.5" />
          <span className="mt-1 text-[11px] font-semibold text-[#1f1916]">WhatsApp</span>
        </a>

        <Link
          to="/services#estimator"
          className="flex flex-col items-center justify-center rounded-md py-1.5 text-[#825816] active:bg-[#f3eee4]"
        >
          <Calculator className="h-4.5 w-4.5" />
          <span className="font-devanagari mt-1 text-[11px] font-semibold text-[#1f1916]">
            {isMr ? "अंदाजपत्रक" : "Estimator"}
          </span>
        </Link>

        <Link
          to="/gallery"
          className="flex flex-col items-center justify-center rounded-md py-1.5 text-[#4a4139] active:bg-[#f3eee4]"
        >
          <ImageIcon className="h-4.5 w-4.5" />
          <span className="font-devanagari mt-1 text-[11px] font-semibold text-[#1f1916]">
            {isMr ? "कामे" : "Gallery"}
          </span>
        </Link>
      </div>
    </aside>
  )
}
