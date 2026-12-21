import { useState } from "react"
import { Link } from "react-router-dom"
import {
  Check,
  MessageCircle,
  Shield,
  Clock,
  Copy,
  Share2,
  Printer,
  FileText,
} from "lucide-react"
import toast from "react-hot-toast"
import { useTranslation } from "../i18n/LanguageContext"
import { useAdminData } from "../admin/AdminContext"
import { siteData } from "../data/siteData"
import SectionHeading from "./SectionHeading"

export default function RathEstimator() {
  const { lang, t } = useTranslation()
  const adminData = useAdminData()
  const isMr = lang === "mr"
  const whatsapp = adminData.contact?.whatsapp || siteData.contact.whatsapp
  const phone = adminData.contact?.phone || siteData.contact.phone

  const [rathType, setRathType] = useState("dindi")
  const [size, setSize] = useState("medium")
  const [mounting, setMounting] = useState("tractor")
  const [features, setFeatures] = useState(["lighting", "brakes"])
  const [copied, setCopied] = useState(false)

  const rathTypes = [
    {
      id: "dindi",
      titleMr: "दिंडी यात्रा पालखी रथ",
      titleEn: "Dindi Yatra Palkhi Rath",
      descMr: "पायी वारी व पालखी सोहळ्यासाठी हलका व टिकाऊ",
      descEn: "Lightweight & sturdy for Payi Yatra & Palkhi",
      basePrice: 75000,
    },
    {
      id: "grand",
      titleMr: "भव्य मंदिर रथ",
      titleEn: "Grand Temple Chariot",
      descMr: "मंदिर वार्षिक उत्सवांसाठी पारंपारिक नक्षीदार रथ",
      descEn: "Traditional carved chariot for temple festivals",
      basePrice: 150000,
    },
    {
      id: "mobile",
      titleMr: "फिरता शोभायात्रा रथ",
      titleEn: "Procession / Mobile Rath",
      descMr: "वाहनावर किंवा ट्रॅक्टरवर जोडता येणारा रथ",
      descEn: "Mountable on tractor or vehicle for processions",
      basePrice: 95000,
    },
    {
      id: "repair",
      titleMr: "जीर्णोद्धार व दुरुस्ती",
      titleEn: "Restoration & Repair",
      descMr: "विद्यमान रथाची संरचनात्मक दुरुस्ती व रंगकाम",
      descEn: "Structural reinforcement and repainting",
      basePrice: 35000,
    },
  ]

  const sizes = [
    {
      id: "small",
      labelMr: "लहान (६–८ फूट)",
      labelEn: "Small (6–8 ft)",
      multiplier: 1.0,
      daysMr: "२ ते ३ आठवडे",
      daysEn: "2–3 weeks",
    },
    {
      id: "medium",
      labelMr: "मध्यम (१०–१२ फूट)",
      labelEn: "Medium (10–12 ft)",
      multiplier: 1.35,
      daysMr: "३ ते ४ आठवडे",
      daysEn: "3–4 weeks",
    },
    {
      id: "large",
      labelMr: "भव्य (१४+ फूट)",
      labelEn: "Large (14+ ft)",
      multiplier: 1.8,
      daysMr: "४ ते ६ आठवडे",
      daysEn: "4–6 weeks",
    },
  ]

  const mountings = [
    {
      id: "tractor",
      labelMr: "ट्रॅक्टर माउंटिंग (कपलिंगसह)",
      labelEn: "Tractor Mount (with coupling)",
      price: 0,
    },
    {
      id: "pickup",
      labelMr: "पिकअप / मिनी-ट्रक फिटिंग",
      labelEn: "Pickup / Mini-Truck Frame",
      price: 8000,
    },
    {
      id: "manual",
      labelMr: "पारंपारिक चाके / मंदिर रथ",
      labelEn: "Hand-Pulled Temple Wheels",
      price: 12000,
    },
  ]

  const featureOptions = [
    {
      id: "lighting",
      labelMr: "एलईडी लायटिंग व बॅटरी सेटअप",
      labelEn: "LED Lighting & Battery Setup",
      price: 15000,
    },
    {
      id: "brakes",
      labelMr: "हायड्रोलिक डिस्क ब्रेक सिस्टीम",
      labelEn: "Hydraulic Disc Brake System",
      price: 18000,
    },
    {
      id: "brass",
      labelMr: "पितळी / तांब्याचे बारीक नक्षीकाम",
      labelEn: "Brass / Copper Ornamentation",
      price: 25000,
    },
    {
      id: "canopy",
      labelMr: "वॉटरप्रूफ कॅनव्हास छत्री व कव्हर",
      labelEn: "Waterproof Canopy & Cover",
      price: 12000,
    },
  ]

  const toggleFeature = (id) => {
    setFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const selectedType = rathTypes.find((rt) => rt.id === rathType) || rathTypes[0]
  const selectedSize = sizes.find((s) => s.id === size) || sizes[0]
  const selectedMounting = mountings.find((m) => m.id === mounting) || mountings[0]
  const featuresCost = features.reduce((sum, fId) => {
    const f = featureOptions.find((opt) => opt.id === fId)
    return sum + (f ? f.price : 0)
  }, 0)

  const estimatedTotal = Math.round(
    selectedType.basePrice * selectedSize.multiplier + selectedMounting.price + featuresCost
  )

  const typeName = isMr ? selectedType.titleMr : selectedType.titleEn
  const sizeName = isMr ? selectedSize.labelMr : selectedSize.labelEn
  const mountingName = isMr ? selectedMounting.labelMr : selectedMounting.labelEn
  const selectedFeaturesNames = features
    .map((fId) => {
      const f = featureOptions.find((opt) => opt.id === fId)
      return f ? (isMr ? f.labelMr : f.labelEn) : ""
    })
    .filter(Boolean)
    .join(", ")

  const summaryText =
    `Shree Keshar Fabrication Works — Rath Estimate\n` +
    `------------------------------------\n` +
    `${isMr ? "रथाचा प्रकार" : "Type"}: ${typeName}\n` +
    `${isMr ? "आकार व उंची" : "Size"}: ${sizeName}\n` +
    `${isMr ? "वाहन / चाके" : "Mounting"}: ${mountingName}\n` +
    `${isMr ? "अतिरिक्त सुविधा" : "Add-ons"}: ${selectedFeaturesNames || (isMr ? "मानक" : "Standard")}\n` +
    `${isMr ? "अंदाजे बजेट" : "Ballpark Cost"}: ₹${estimatedTotal.toLocaleString("en-IN")}\n` +
    `${isMr ? "कालावधी" : "Timeline"}: ${isMr ? selectedSize.daysMr : selectedSize.daysEn}\n` +
    `${isMr ? "संपर्क" : "Contact"}: ${phone}`

  const handleSendWhatsApp = () => {
    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(summaryText)}`,
      "_blank",
      "noopener,noreferrer"
    )
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText)
      setCopied(true)
      toast.success(isMr ? "तपशील कॉपी झाला" : "Estimate copied")
      setTimeout(() => setCopied(false), 2200)
    } catch {
      toast.error(isMr ? "कॉपी करता आले नाही" : "Could not copy")
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Shree Keshar Fabrication — Rath Estimate",
          text: summaryText,
          url: "https://www.shreekesharfabrication.in/services#estimator",
        })
      } catch {
        // cancelled
      }
    } else {
      handleCopy()
    }
  }

  const serviceOptions = t("contact.serviceOptions")
  const mappedService =
    rathType === "repair" ? serviceOptions[1] || "" : serviceOptions[0] || ""

  return (
    <section
      id="estimator"
      className="scroll-mt-20 border-y border-[#e2d7c5] bg-[#faf7f2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={isMr ? "अंदाजपत्रक कॅल्क्युलेटर" : "Cost & Timeline Planner"}
          title={
            isMr
              ? "आपल्या रथाचा अंदाजे खर्च व कालावधी तपासा"
              : "Estimate Your Custom Rath Requirement"
          }
          subtitle={
            isMr
              ? "प्रकार, आकार, वाहन फिटिंग आणि सुविधा निवडा. मंडळ समितीसाठी थेट प्रिंट किंवा WhatsApp कोटेशन मिळवा."
              : "Select chariot type, height, mounting style, and options to get a ballpark estimate you can print or send directly."
          }
        />

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Controls */}
          <div className="no-print space-y-5 lg:col-span-7">
            {/* Step 1: Type */}
            <fieldset className="rounded-lg border border-[#e2d7c5] bg-white p-5">
              <legend className="font-devanagari px-1 text-sm font-bold text-[#1f1916]">
                1. {isMr ? "रथाचा प्रकार निवडा" : "Chariot Type"}
              </legend>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                {rathTypes.map((type) => {
                  const active = rathType === type.id
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setRathType(type.id)}
                      aria-pressed={active}
                      className={`rounded-md border p-3.5 text-left transition-colors ${
                        active
                          ? "border-[#5c1d18] bg-[#faf4eb]"
                          : "border-[#e2d7c5] bg-white hover:border-[#b47b21]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-display text-sm font-bold text-[#1f1916]">
                          {isMr ? type.titleMr : type.titleEn}
                        </p>
                        <span className="shrink-0 text-xs font-semibold text-[#825816]">
                          ₹{(type.basePrice / 1000).toFixed(0)}k+
                        </span>
                      </div>
                      <p className="font-devanagari mt-1 text-xs leading-snug text-[#5a4f45]">
                        {isMr ? type.descMr : type.descEn}
                      </p>
                    </button>
                  )
                })}
              </div>
            </fieldset>

            {/* Step 2: Size */}
            <fieldset className="rounded-lg border border-[#e2d7c5] bg-white p-5">
              <legend className="font-devanagari px-1 text-sm font-bold text-[#1f1916]">
                2. {isMr ? "आकार व उंची" : "Dimensions & Height"}
              </legend>
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                {sizes.map((s) => {
                  const active = size === s.id
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSize(s.id)}
                      aria-pressed={active}
                      className={`rounded-md border p-3 text-center transition-colors ${
                        active
                          ? "border-[#5c1d18] bg-[#faf4eb]"
                          : "border-[#e2d7c5] bg-white hover:border-[#b47b21]"
                      }`}
                    >
                      <p className="font-devanagari text-sm font-semibold text-[#1f1916]">
                        {isMr ? s.labelMr : s.labelEn}
                      </p>
                      <p className="font-devanagari mt-1 text-[11px] text-[#825816]">
                        {isMr ? s.daysMr : s.daysEn}
                      </p>
                    </button>
                  )
                })}
              </div>
            </fieldset>

            {/* Step 3: Mounting / Wheels */}
            <fieldset className="rounded-lg border border-[#e2d7c5] bg-white p-5">
              <legend className="font-devanagari px-1 text-sm font-bold text-[#1f1916]">
                3. {isMr ? "वाहन माउंटिंग / चाके" : "Chassis / Mounting"}
              </legend>
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                {mountings.map((m) => {
                  const active = mounting === m.id
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMounting(m.id)}
                      aria-pressed={active}
                      className={`rounded-md border p-3 text-left transition-colors ${
                        active
                          ? "border-[#5c1d18] bg-[#faf4eb]"
                          : "border-[#e2d7c5] bg-white hover:border-[#b47b21]"
                      }`}
                    >
                      <p className="font-devanagari text-xs font-semibold text-[#1f1916]">
                        {isMr ? m.labelMr : m.labelEn}
                      </p>
                      <p className="mt-1 text-[11px] font-medium text-[#825816]">
                        {m.price === 0 ? (isMr ? "समाविष्ट" : "Included") : `+₹${m.price.toLocaleString("en-IN")}`}
                      </p>
                    </button>
                  )
                })}
              </div>
            </fieldset>

            {/* Step 4: Features */}
            <fieldset className="rounded-lg border border-[#e2d7c5] bg-white p-5">
              <legend className="font-devanagari px-1 text-sm font-bold text-[#1f1916]">
                4. {isMr ? "विशेष सुविधा व नक्षीकाम" : "Optional Fittings & Ornamentation"}
              </legend>
              <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                {featureOptions.map((f) => {
                  const checked = features.includes(f.id)
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => toggleFeature(f.id)}
                      aria-pressed={checked}
                      className={`flex items-center justify-between gap-2 rounded-md border p-3 text-left transition-colors ${
                        checked
                          ? "border-[#5c1d18] bg-[#faf4eb]"
                          : "border-[#e2d7c5] bg-white hover:border-[#b47b21]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-sm border ${
                            checked
                              ? "border-[#5c1d18] bg-[#5c1d18] text-white"
                              : "border-[#c8bba6] bg-white"
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" />}
                        </span>
                        <span className="font-devanagari truncate text-xs font-medium text-[#1f1916]">
                          {isMr ? f.labelMr : f.labelEn}
                        </span>
                      </span>
                      <span className="shrink-0 text-[11px] font-semibold text-[#825816]">
                        +₹{(f.price / 1000).toFixed(0)}k
                      </span>
                    </button>
                  )
                })}
              </div>
            </fieldset>
          </div>

          {/* Printable Quotation Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="print-quote-sheet rounded-lg border border-[#d6c9b4] bg-white p-6 shadow-[0_8px_24px_-16px_rgba(31,25,22,0.2)]">
              <div className="border-b border-[#e2d7c5] pb-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#825816]">
                  {isMr ? "अंदाजे कोटेशन सारांश" : "Ballpark Quote Summary"}
                </p>
                <p className="font-display mt-1 text-lg font-bold text-[#1f1916]">
                  Shree Keshar Fabrication Works
                </p>
              </div>

              <dl className="divide-y divide-[#ece3d4] text-sm">
                <div className="flex justify-between gap-3 py-3">
                  <dt className="text-[#6f6459] font-devanagari">{isMr ? "प्रकार" : "Type"}</dt>
                  <dd className="text-right font-semibold text-[#1f1916] font-devanagari">{typeName}</dd>
                </div>
                <div className="flex justify-between gap-3 py-3">
                  <dt className="text-[#6f6459] font-devanagari">{isMr ? "आकार" : "Size"}</dt>
                  <dd className="text-right font-semibold text-[#1f1916] font-devanagari">{sizeName}</dd>
                </div>
                <div className="flex justify-between gap-3 py-3">
                  <dt className="text-[#6f6459] font-devanagari">{isMr ? "माउंटिंग" : "Mounting"}</dt>
                  <dd className="text-right font-semibold text-[#1f1916] font-devanagari">{mountingName}</dd>
                </div>
                <div className="flex justify-between gap-3 py-3">
                  <dt className="text-[#6f6459] font-devanagari">{isMr ? "सुविधा" : "Add-ons"}</dt>
                  <dd className="text-right font-medium text-[#1f1916] font-devanagari max-w-[60%]">
                    {selectedFeaturesNames || (isMr ? "मानक" : "Standard")}
                  </dd>
                </div>
                <div className="flex justify-between gap-3 py-3">
                  <dt className="text-[#6f6459] font-devanagari">{isMr ? "अंदाजे वेळ" : "Duration"}</dt>
                  <dd className="font-semibold text-[#5c1d18] font-devanagari">
                    {isMr ? selectedSize.daysMr : selectedSize.daysEn}
                  </dd>
                </div>
              </dl>

              <div className="mt-2 rounded-md border border-[#e2d7c5] bg-[#faf7f2] p-4">
                <p className="font-devanagari text-[11px] font-semibold uppercase tracking-wider text-[#6f6459]">
                  {isMr ? "अंदाजे सुरुवातीचा खर्च" : "Estimated Starting Cost"}
                </p>
                <p className="font-display mt-1 text-3xl font-bold text-[#5c1d18]">
                  ₹{estimatedTotal.toLocaleString("en-IN")}
                </p>
                <p className="font-devanagari mt-1.5 text-xs leading-relaxed text-[#5a4f45]">
                  {isMr
                    ? "अंतिम किंमत डिझाइन, स्टील वजन आणि वाहतुकीनुसार निश्चित केली जाते."
                    : "Final quote confirmed after design specs, steel weight, and transport distance."}
                </p>
              </div>

              <div className="no-print mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[#15803d] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span className="font-devanagari">
                    {isMr ? "WhatsApp वर कोटेशन मागवा" : "Send Quote on WhatsApp"}
                  </span>
                </button>

                <Link
                  to={`/contact?service=${encodeURIComponent(mappedService)}&message=${encodeURIComponent(summaryText)}`}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[#1f1916] px-5 py-3 text-sm font-semibold text-[#faf7f2] transition-colors hover:bg-[#5c1d18]"
                >
                  <FileText className="h-4 w-4" />
                  <span className="font-devanagari">
                    {isMr ? "चौकशी फॉर्ममध्ये पाठवा" : "Send via Contact Form"}
                  </span>
                </Link>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="flex items-center justify-center gap-1 rounded-md border border-[#d6c9b4] bg-white px-2 py-2 text-xs font-medium text-[#1f1916] transition-colors hover:border-[#9a6518]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[#15803d]" /> : <Copy className="h-3.5 w-3.5 text-[#825816]" />}
                    <span>{copied ? (isMr ? "कॉपी" : "Copied") : (isMr ? "कॉपी" : "Copy")}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    className="flex items-center justify-center gap-1 rounded-md border border-[#d6c9b4] bg-white px-2 py-2 text-xs font-medium text-[#1f1916] transition-colors hover:border-[#9a6518]"
                  >
                    <Share2 className="h-3.5 w-3.5 text-[#825816]" />
                    <span>{isMr ? "शेअर" : "Share"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="flex items-center justify-center gap-1 rounded-md border border-[#d6c9b4] bg-white px-2 py-2 text-xs font-medium text-[#1f1916] transition-colors hover:border-[#9a6518]"
                  >
                    <Printer className="h-3.5 w-3.5 text-[#825816]" />
                    <span>{isMr ? "प्रिंट" : "Print"}</span>
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-4 border-t border-[#ece3d4] pt-4 text-[11px] font-medium text-[#5a4f45]">
                <span className="inline-flex items-center gap-1">
                  <Shield className="h-3.5 w-3.5 text-[#5c1d18]" />
                  {isMr ? "मजबूत स्टील चेसिस" : "Grade-A Steel Chassis"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#825816]" />
                  {isMr ? "वेळेत डिलिव्हरी" : "On-Time Delivery"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
