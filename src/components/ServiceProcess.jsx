import { MessageSquare, PenTool, Hammer, Truck, Check } from "lucide-react"
import { useTranslation } from "../i18n/LanguageContext"
import SectionHeading from "./SectionHeading"

const icons = [MessageSquare, PenTool, Hammer, Truck]

export default function ServiceProcess() {
  const { t, lang } = useTranslation()
  const isMr = lang === "mr"
  const steps = t("services.process")

  const guarantees = [
    {
      titleMr: "ग्रेड-A स्टील चेसिस",
      titleEn: "Grade-A Steel Chassis",
      descMr: "शेकडो किलोमीटर वारी सहन करणारे बळकट पाइप्स व चॅनेल्स.",
      descEn: "High-tensile structural steel built for long-distance Yatra routes.",
    },
    {
      titleMr: "हायड्रोलिक ब्रेक सुरक्षा",
      titleEn: "Hydraulic Disc Brakes",
      descMr: "गर्दीत व घाटात खात्रीशीर नियंत्रण देणारी ब्रेकिंग सिस्टीम.",
      descEn: "Reliable hydraulic braking for crowded streets and ghat slopes.",
    },
    {
      titleMr: "वेदरप्रूफ PU रंगकाम",
      titleEn: "Weatherproof PU Finish",
      descMr: "पावसाळा व उन्हातही चमक टिकवणारे अँटी-रस्ट कोटिंग.",
      descEn: "Anti-rust primer with UV-resistant automotive enamel paint.",
    },
    {
      titleMr: "वेळेत डिलिव्हरी",
      titleEn: "Scheduled Delivery",
      descMr: "यात्रेच्या मुहूर्तापूर्वी संपूर्ण महाराष्ट्रात सुरक्षित वितरण.",
      descEn: "Delivered and inspected before your mandal’s sacred Yatra date.",
    },
  ]

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={isMr ? "कार्यपद्धती" : "Process"}
          title={t("services.processTitle")}
          subtitle={t("services.processSubtitle")}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = icons[index]
            return (
              <article
                key={step.title}
                className="reveal-on-scroll rounded-lg border border-[#e2d7c5] bg-[#faf7f2] p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-[#5c1d18]">
                    0{index + 1}
                  </span>
                  <Icon className="h-4.5 w-4.5 text-[#825816]" />
                </div>
                <h3 className="font-display text-base font-bold text-[#1f1916] sm:text-lg">
                  {step.title}
                </h3>
                <p className="font-devanagari mt-2 text-sm leading-relaxed text-[#5a4f45]">
                  {step.description}
                </p>
              </article>
            )
          })}
        </div>

        <div className="mt-14 rounded-lg border border-[#e2d7c5] bg-[#faf7f2] p-6 sm:p-9">
          <div className="mb-6 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#825816]">
              {isMr ? "गुणवत्ता मानके" : "Workshop Standards"}
            </p>
            <h3 className="font-display mt-1 text-xl font-bold text-[#1f1916] sm:text-2xl">
              {isMr ? "प्रत्येक रथात परंपरेसोबत आधुनिक अभियांत्रिकी" : "Built to Last Through Every Wari"}
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {guarantees.map((g) => (
              <div key={g.titleEn} className="rounded-md border border-[#e2d7c5] bg-white p-4">
                <div className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5c1d18]" />
                  <div>
                    <h4 className="font-display text-sm font-bold text-[#1f1916]">
                      {isMr ? g.titleMr : g.titleEn}
                    </h4>
                    <p className="font-devanagari mt-1 text-xs leading-relaxed text-[#5a4f45]">
                      {isMr ? g.descMr : g.descEn}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
