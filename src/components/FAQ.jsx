import { useState, useMemo } from "react"
import { ChevronDown, HelpCircle, Phone, MessageCircle, Search, ShieldCheck } from "lucide-react"
import { useTranslation } from "../i18n/LanguageContext"
import { siteData } from "../data/siteData"
import { faqs } from "../data/faqs"

export default function FAQ({ showHeading = true }) {
  const { lang } = useTranslation()
  const isMr = lang === "mr"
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

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx)
  }

  return (
    <section id="faq" className="scroll-mt-16 bg-cream-50 py-16 sm:py-24 border-t border-amber-200/50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {showHeading && (
          <div className="text-center mb-10 reveal-on-scroll">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-amber-100/70 px-4 py-1.5 text-xs font-semibold text-amber-900 shadow-2xs">
              <HelpCircle className="h-4 w-4 text-amber-700" />
              <span>{isMr ? "वारंवार विचारले जाणारे प्रश्न" : "Frequently Asked Questions"}</span>
            </div>
            <h2 className="font-display heading-flourish mt-3 text-2xl sm:text-4xl font-bold text-slate-900">
              {isMr ? "मंडळ व भाविकांचे नेहमीचे प्रश्न" : "Questions Devotees & Mandals Ask"}
            </h2>
            <p className="font-devanagari mt-3 text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
              {isMr
                ? "रथ निर्मिती, वाहनांवर बसवणे, डिलिव्हरी आणि बुकिंग संदर्भातील सर्व महत्वाच्या प्रश्नांची उत्तरे."
                : "Comprehensive answers on chariot fabrication, vehicle mounting, statewide delivery, and restoration."}
            </p>
          </div>
        )}

        {/* Search bar */}
        <div className="relative mb-8 max-w-md mx-auto reveal-on-scroll">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isMr
                ? "प्रश्नात शोधा (उदा. डिलिव्हरी, ब्रेक, ट्रॅक्टर...)"
                : "Search questions (e.g. delivery, brakes, tractor)..."
            }
            className="w-full rounded-full border border-slate-200/90 bg-white py-2.5 pl-11 pr-4 text-xs sm:text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 shadow-xs"
          />
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3.5">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={idx}
                className={`pro-card rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "border-amber-400/90 bg-white shadow-md ring-1 ring-amber-400/20"
                    : "border-slate-200/90 bg-white hover:border-slate-300 shadow-2xs"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="flex w-full items-center justify-between p-4 sm:p-5 text-left transition"
                  aria-expanded={isOpen}
                >
                  <span className="font-display pr-4 text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-xs font-bold text-amber-800">
                      Q
                    </span>
                    {isMr ? faq.qMr : faq.qEn}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-amber-700 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-amber-100 bg-amber-50/30 px-5 py-4 animate-fade-in">
                    <p className="font-devanagari text-xs sm:text-sm leading-relaxed text-slate-700">
                      {isMr ? faq.aMr : faq.aEn}
                    </p>
                  </div>
                )}
              </div>
            )
          })}

          {filteredFaqs.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
              <p className="font-devanagari text-sm">
                {isMr
                  ? "या संदर्भात प्रश्न सापडला नाही. कृपया थेट आम्हाला कॉल करा."
                  : "No matching questions found. Feel free to call us directly."}
              </p>
            </div>
          )}
        </div>

        {/* Still have questions banner */}
        <div className="mt-10 rounded-3xl border border-amber-300/80 bg-gradient-to-r from-amber-50 via-white to-amber-100/40 p-6 sm:p-8 text-center shadow-xs">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/20 text-amber-700 mb-3">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            {isMr
              ? "तुमच्या मंडळाचा काही विशेष किंवा वेगळा प्रश्न आहे का?"
              : "Have a Specific or Custom Chariot Requirement?"}
          </h3>
          <p className="font-devanagari mt-2 text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            {isMr
              ? "प्रभाकर म्हसके व हर्ष म्हसके थेट आपल्याशी चर्चा करून योग्य मार्गदर्शन व मोफत सल्ला देतील."
              : "Speak directly with master craftsmen Prabhakar & Harsh Mhaske for expert technical advice and free consultation."}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${siteData.contact.phone.replace(/\s/g, "")}`}
              className="btn-interactive inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-amber-600 transition"
            >
              <Phone className="h-4 w-4" />
              <span>{isMr ? "थेट फोन करा" : "Call Directly"}</span>
            </a>
            <a
              href={`https://wa.me/${siteData.contact.whatsapp}?text=${encodeURIComponent(
                isMr
                  ? "नमस्कार, मला रथ निर्मिती संदर्भात काही प्रश्न विचारायचे आहेत."
                  : "Hello, I have questions regarding Rath fabrication."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-interactive inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-emerald-500 transition"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
