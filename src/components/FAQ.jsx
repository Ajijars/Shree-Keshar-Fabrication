import { useState, useMemo } from "react"
import { ChevronDown, Phone, MessageCircle, Search } from "lucide-react"
import { useTranslation } from "../i18n/LanguageContext"
import { useAdminData } from "../admin/AdminContext"
import { siteData } from "../data/siteData"
import { faqs } from "../data/faqs"
import SectionHeading from "./SectionHeading"

export default function FAQ({ showHeading = true }) {
  const { lang } = useTranslation()
  const adminData = useAdminData()
  const isMr = lang === "mr"
  const phone = adminData.contact?.phone || adminData.contact?.phone1 || siteData.contact.phone
  const whatsapp = adminData.contact?.whatsapp || siteData.contact.whatsapp

  const [openIndex, setOpenIndex] = useState(0)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredFaqs = useMemo(() => {
    if (!searchQuery.trim()) return faqs
    const q = searchQuery.toLowerCase().trim()
    return faqs.filter(
      (item) =>
        item.qMr.toLowerCase().includes(q) ||
        item.qEn.toLowerCase().includes(q) ||
        item.aMr.toLowerCase().includes(q) ||
        item.aEn.toLowerCase().includes(q)
    )
  }, [searchQuery])

  return (
    <section id="faq" className="scroll-mt-20 border-t border-[#e2d7c5] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {showHeading && (
          <SectionHeading
            eyebrow={isMr ? "नेहमीचे प्रश्न" : "FAQ"}
            title={isMr ? "मंडळ व भाविकांचे महत्त्वाचे प्रश्न" : "Common Questions"}
            subtitle={
              isMr
                ? "रथ निर्मिती, वाहन फिटिंग, डिलिव्हरी व बुकिंगबद्दल स्पष्ट उत्तरे."
                : "Straight answers on build times, vehicle mounting, delivery, brakes, and milestones."
            }
          />
        )}

        <div className="relative mx-auto mb-8 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8c7b67]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isMr ? "प्रश्नात शोधा (उदा. ब्रेक, ट्रॅक्टर...)" : "Filter questions (e.g. brakes, tractor...)"
            }
            className="w-full rounded-md border border-[#d6c9b4] bg-[#faf7f2] py-2.5 pl-10 pr-4 text-sm text-[#1f1916] outline-none transition-colors focus:border-[#5c1d18] focus:bg-white"
          />
        </div>

        <div className="divide-y divide-[#e2d7c5] rounded-lg border border-[#e2d7c5] bg-white">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={faq.category}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#faf7f2]"
                >
                  <span className="font-devanagari text-sm font-semibold text-[#1f1916] sm:text-base">
                    {isMr ? faq.qMr : faq.qEn}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#825816] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#ece3d4] bg-[#faf7f2] px-5 py-4">
                    <p className="font-devanagari text-sm leading-relaxed text-[#4a4139]">
                      {isMr ? faq.aMr : faq.aEn}
                    </p>
                  </div>
                )}
              </div>
            )
          })}

          {filteredFaqs.length === 0 && (
            <p className="p-8 text-center text-sm text-[#6f6459]">
              {isMr ? "कोणताही जुळणारा प्रश्न आढळला नाही." : "No matching questions found."}
            </p>
          )}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-lg border border-[#e2d7c5] bg-[#faf7f2] p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-lg font-bold text-[#1f1916]">
              {isMr ? "तुमचा वेगळा प्रश्न आहे का?" : "Have a custom requirement?"}
            </h3>
            <p className="font-devanagari mt-1 text-sm text-[#5a4f45]">
              {isMr
                ? "थेट प्रभाकर किंवा हर्ष म्हसके यांच्याशी चर्चा करा."
                : "Speak directly with Prabhakar & Harsh Mhaske for technical guidance."}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#1f1916] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5c1d18]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{isMr ? "कॉल करा" : "Call"}</span>
            </a>
            <a
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                isMr
                  ? "नमस्कार, मला रथ निर्मिती संदर्भात काही प्रश्न विचारायचे आहेत."
                  : "Hello, I have questions regarding Rath fabrication."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#15803d] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#166534]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
