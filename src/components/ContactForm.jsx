import { useState, useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import {
  Send,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Copy,
  Clock,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react"
import toast from "react-hot-toast"
import { siteData } from "../data/siteData"
import { useTranslation } from "../i18n/LanguageContext"
import { useAdminData } from "../admin/AdminContext"
import SectionHeading from "./SectionHeading"

const initialForm = {
  name: "",
  phone: "",
  email: "",
  city: "",
  service: "",
  message: "",
  contactMethod: "whatsapp",
}

export default function ContactForm({ showHeading = true }) {
  const { t, lang } = useTranslation()
  const [searchParams] = useSearchParams()
  const isMr = lang === "mr"

  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState("")

  const cityOptions = t("contact.cityOptions")
  const serviceOptions = t("contact.serviceOptions")
  const owners = t("owners.items")
  const adminData = useAdminData()

  const phonePrabhakar = adminData.owners?.prabhakar?.phone || siteData.owners.prabhakar.phone
  const phoneHarsh = adminData.owners?.harsh?.phone || siteData.owners.harsh.phone
  const whatsapp = adminData.contact?.whatsapp || siteData.contact.whatsapp
  const contactEmail = adminData.contact?.email || siteData.contact.email
  const contactAddress = adminData.contact?.address || siteData.contact.address
  const mapLink = adminData.contact?.mapLink || siteData.contact.mapLink
  const mapUrl =
    mapLink && /^https?:\/\//i.test(mapLink)
      ? mapLink
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          "Shree Keshar Fabrication Works, " + (contactAddress || "Maharashtra")
        )}`

  const web3Key = import.meta.env.VITE_WEB3FORMS_KEY
  const hasEmailEndpoint = Boolean(web3Key && web3Key !== "YOUR_WEB3FORMS_ACCESS_KEY_HERE")

  // Prefill from Estimator or Gallery query parameters
  useEffect(() => {
    const paramService = searchParams.get("service")
    const paramMessage = searchParams.get("message")
    if (paramService || paramMessage) {
      setForm((prev) => ({
        ...prev,
        service: paramService || prev.service,
        message: paramMessage || prev.message,
      }))
    }
  }, [searchParams])

  const sanitizeInput = (val, maxLen = 200) => {
    if (typeof val !== "string") return ""
    return val.replace(/[<>]/g, "").trim().slice(0, maxLen)
  }

  const copyText = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value)
      toast.success(isMr ? `${label} कॉपी झाले` : `${label} copied`)
    } catch {
      toast.error(isMr ? "कॉपी करता आले नाही" : "Could not copy")
    }
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = t("contact.errors.name")
    if (!form.phone.trim()) next.phone = t("contact.errors.phone")
    else if (!/^[0-9+\s-]{10,15}$/.test(form.phone.trim()))
      next.phone = t("contact.errors.phoneInvalid")
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = t("contact.errors.emailInvalid")
    if (!form.city) next.city = t("contact.errors.city")
    if (!form.service) next.service = t("contact.errors.service")
    if (!form.message.trim()) next.message = t("contact.errors.message")
    return next
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }))
  }

  const buildInquiryText = () => {
    const cleanName = sanitizeInput(form.name, 80)
    const cleanPhone = sanitizeInput(form.phone, 20)
    const cleanCity = sanitizeInput(form.city, 50)
    const cleanService = sanitizeInput(form.service, 80)
    const cleanMessage = sanitizeInput(form.message, 1200)
    return (
      `New Inquiry — Shree Keshar Fabrication Works\n` +
      `Name: ${cleanName}\n` +
      `Phone: ${cleanPhone}\n` +
      `City: ${cleanCity}\n` +
      `Service: ${cleanService}\n` +
      `Details:\n${cleanMessage}`
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const next = validate()
    if (Object.keys(next).length) {
      setErrors(next)
      return
    }

    setIsSubmitting(true)
    setSubmitError("")

    if (form.contactMethod === "whatsapp" || !hasEmailEndpoint) {
      const text = buildInquiryText()
      if (form.contactMethod === "email" && !hasEmailEndpoint) {
        window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(
          `Rath Inquiry — ${sanitizeInput(form.name, 60)}`
        )}&body=${encodeURIComponent(text)}`
      } else {
        window.open(
          `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`,
          "_blank",
          "noopener,noreferrer"
        )
      }
      setSubmitted(true)
      setForm(initialForm)
      setIsSubmitting(false)
      return
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3Key,
          subject: `New Inquiry from ${sanitizeInput(form.name, 80)} — Shree Keshar Fabrication`,
          from_name: sanitizeInput(form.name, 80),
          name: sanitizeInput(form.name, 80),
          phone: sanitizeInput(form.phone, 20),
          email: sanitizeInput(form.email, 100),
          city: sanitizeInput(form.city, 50),
          service: sanitizeInput(form.service, 80),
          message: sanitizeInput(form.message, 1200),
          contactMethod: form.contactMethod,
        }),
      })
      const result = await response.json()
      if (result.success) {
        setSubmitted(true)
        setForm(initialForm)
      } else {
        setSubmitError(t("contact.errors.submissionFailed"))
      }
    } catch {
      setSubmitError(t("contact.errors.submissionFailed"))
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputBase = (hasErr) =>
    `w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#1f1916] outline-none transition-colors focus:border-[#5c1d18] focus:ring-1 focus:ring-[#5c1d18] ${
      hasErr ? "border-red-600" : "border-[#d6c9b4]"
    }`

  const contactMethods = [
    { value: "whatsapp", label: t("contact.form.whatsapp") },
    { value: "phone", label: t("contact.form.phoneCall") },
    { value: "email", label: t("contact.form.emailOption") },
  ]

  const usesWhatsAppDispatch = form.contactMethod === "whatsapp" || (!hasEmailEndpoint && form.contactMethod !== "email")

  return (
    <section className="bg-[#faf7f2] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {showHeading && (
          <SectionHeading
            title={t("contact.sectionTitle")}
            subtitle={t("contact.sectionSubtitle")}
          />
        )}

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Workshop Details */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-lg border border-[#3b2f28] bg-[#1f1916] p-7 text-[#f3eee4]">
              <h2 className="font-display text-2xl font-bold text-white">
                {t("contact.getInTouch")}
              </h2>
              <p className="mt-2 text-sm text-[#c9bba8]">{t("contact.getInTouchDesc")}</p>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#d1a34b]" />
                  <div className="flex-1">
                    <p className="text-xs text-[#b8aa99]">{owners[0]?.name}</p>
                    <div className="mt-0.5 flex items-center gap-2">
                      <a
                        href={`tel:${phonePrabhakar.replace(/\s+/g, "")}`}
                        className="font-semibold text-white hover:text-[#d1a34b]"
                      >
                        {phonePrabhakar}
                      </a>
                      <button
                        type="button"
                        onClick={() => copyText(phonePrabhakar, isMr ? "फोन नंबर" : "Phone number")}
                        aria-label="Copy phone number"
                        className="rounded p-1 text-[#b8aa99] transition-colors hover:bg-white/10 hover:text-white"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </li>

                {phoneHarsh && phoneHarsh !== phonePrabhakar && (
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#d1a34b]" />
                    <div className="flex-1">
                      <p className="text-xs text-[#b8aa99]">{owners[1]?.name}</p>
                      <a
                        href={`tel:${phoneHarsh.replace(/\s+/g, "")}`}
                        className="mt-0.5 block font-semibold text-white hover:text-[#d1a34b]"
                      >
                        {phoneHarsh}
                      </a>
                    </div>
                  </li>
                )}

                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#d1a34b]" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#b8aa99]">{isMr ? "ईमेल" : "Email"}</p>
                    <a
                      href={`mailto:${contactEmail}`}
                      className="mt-0.5 block break-all text-[#f3eee4] hover:text-[#d1a34b]"
                    >
                      {contactEmail}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d1a34b]" />
                  <div className="flex-1">
                    <p className="text-xs text-[#b8aa99]">
                      {isMr ? "कार्यशाळा पत्ता" : "Workshop Address"}
                    </p>
                    <p className="mt-0.5 leading-relaxed text-[#f3eee4]">{contactAddress}</p>
                    <div className="mt-2 flex flex-wrap gap-3 text-xs font-semibold">
                      <a
                        href={mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#d1a34b] hover:text-[#e6c178]"
                      >
                        <span>{isMr ? "Google Maps दिशा" : "Directions"}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => copyText(contactAddress, isMr ? "पत्ता" : "Address")}
                        className="inline-flex items-center gap-1 text-[#c9bba8] hover:text-white"
                      >
                        <Copy className="h-3 w-3" />
                        <span>{isMr ? "पत्ता कॉपी करा" : "Copy address"}</span>
                      </button>
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3 border-t border-[#342a24] pt-4">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#d1a34b]" />
                  <div>
                    <p className="text-xs text-[#b8aa99]">
                      {isMr ? "कामाची वेळ" : "Workshop Hours"}
                    </p>
                    <p className="mt-0.5 text-sm text-[#f3eee4]">
                      {isMr ? "सोमवार – रविवार, सकाळी ८:०० ते रात्री ९:००" : "Mon – Sun, 08:00 AM – 09:00 PM IST"}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-lg border border-[#e2d7c5] bg-white p-5">
              <p className="font-devanagari text-sm font-semibold text-[#5c1d18]">
                {t("contact.devotional")}
              </p>
              <p className="font-devanagari mt-1.5 text-xs leading-relaxed text-[#5a4f45]">
                {t("contact.demoNote")}
              </p>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center rounded-lg border border-[#d6c9b4] bg-white p-8 text-center">
                <CheckCircle2 className="h-12 w-12 text-[#15803d]" />
                <h3 className="font-display mt-4 text-2xl font-bold text-[#1f1916]">
                  {t("contact.thankYou")}
                </h3>
                <p className="mt-2 max-w-md text-sm text-[#5a4f45]">{t("contact.thankYouDesc")}</p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-md bg-[#1f1916] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5c1d18]"
                >
                  {t("common.sendAnother")}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-lg border border-[#e2d7c5] bg-white p-6 sm:p-8"
                noValidate
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-[#2f2722]">
                      {t("contact.form.name")} <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder={t("contact.form.placeholders.name")}
                      aria-invalid={Boolean(errors.name)}
                      className={inputBase(errors.name)}
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold text-[#2f2722]">
                      {t("contact.form.phone")} <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder={t("contact.form.placeholders.phone")}
                      aria-invalid={Boolean(errors.phone)}
                      className={inputBase(errors.phone)}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-[#2f2722]">
                      {t("contact.form.email")}{" "}
                      <span className="font-normal text-[#8c7b67]">{t("common.optional")}</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder={t("contact.form.placeholders.email")}
                      aria-invalid={Boolean(errors.email)}
                      className={inputBase(errors.email)}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="city" className="mb-1.5 block text-xs font-semibold text-[#2f2722]">
                      {t("contact.form.city")} <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="city"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.city)}
                      className={inputBase(errors.city)}
                    >
                      <option value="">{t("common.selectCity")}</option>
                      {cityOptions.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="service" className="mb-1.5 block text-xs font-semibold text-[#2f2722]">
                      {t("contact.form.service")} <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.service)}
                      className={inputBase(errors.service)}
                    >
                      <option value="">{t("common.selectService")}</option>
                      {serviceOptions.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    {errors.service && <p className="mt-1 text-xs text-red-600">{errors.service}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-[#2f2722]">
                      {t("contact.form.message")} <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder={t("contact.form.placeholders.message")}
                      aria-invalid={Boolean(errors.message)}
                      className={`${inputBase(errors.message)} resize-y`}
                    />
                    {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <p className="mb-2 text-xs font-semibold text-[#2f2722]">
                      {t("contact.form.preferredContact")}
                    </p>
                    <div className="flex flex-wrap gap-4">
                      {contactMethods.map((opt) => (
                        <label key={opt.value} className="flex cursor-pointer items-center gap-2">
                          <input
                            type="radio"
                            name="contactMethod"
                            value={opt.value}
                            checked={form.contactMethod === opt.value}
                            onChange={handleChange}
                            className="accent-[#5c1d18]"
                          />
                          <span className="text-sm text-[#3a322c]">{opt.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {submitError && (
                  <div className="mt-4 rounded-md border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                    {submitError}
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-md px-7 py-3 text-sm font-semibold text-white transition-colors disabled:opacity-60 sm:w-auto ${
                      usesWhatsAppDispatch
                        ? "bg-[#15803d] hover:bg-[#166534]"
                        : "bg-[#5c1d18] hover:bg-[#471511]"
                    }`}
                  >
                    {usesWhatsAppDispatch ? (
                      <MessageCircle className="h-4 w-4" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    <span>
                      {isSubmitting
                        ? t("common.loading")
                        : usesWhatsAppDispatch
                        ? isMr
                          ? "WhatsApp वर चौकशी पाठवा"
                          : "Send Inquiry on WhatsApp"
                        : form.contactMethod === "email" && !hasEmailEndpoint
                        ? isMr
                          ? "ईमेल अ‍ॅपमध्ये उघडा"
                          : "Open in Email App"
                        : t("common.submit")}
                    </span>
                  </button>
                  {!hasEmailEndpoint && (
                    <p className="text-xs text-[#6f6459]">
                      {isMr
                        ? "थेट प्रभाकर किंवा हर्ष म्हसके यांना संदेश जाईल."
                        : "Opens directly with Prabhakar & Harsh Mhaske."}
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
