import { Link } from "react-router-dom"
import { Calculator, ArrowRight, Check } from "lucide-react"
import { useTranslation } from "../i18n/LanguageContext"

export default function HomeEstimatorTeaser() {
  const { lang } = useTranslation()
  const isMr = lang === "mr"

  const features = isMr
    ? [
        "रथाचा प्रकार व उंची (६ ते १४+ फूट)",
        "ट्रॅक्टर / पिकअप / मंदिर चाके पर्याय",
        "हायड्रोलिक ब्रेक्स, LED व पितळी नक्षीकाम",
        "प्रिंट करण्यायोग्य व WhatsApp कोटेशन",
      ]
    : [
        "Chariot type & dimensions (6 to 14+ ft)",
        "Tractor, pickup or hand-pulled mounting",
        "Hydraulic brakes, LED & brass detailing",
        "Printable & shareable WhatsApp quote",
      ]

  return (
    <section className="bg-[#2b1e1a] py-16 text-[#faf7f2] sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-8 rounded-lg border border-[#4a3730] bg-[#1f1916] p-7 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d1a34b]">
              {isMr ? "ऑनलाइन अंदाजपत्रक" : "Online Cost Estimator"}
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold leading-tight text-white sm:text-3xl">
              {isMr
                ? "तुमच्या रथाचा अंदाजे खर्च काही सेकंदात तपासा"
                : "Plan Your Rath Budget Before Calling"}
            </h2>
            <p className="font-devanagari mt-3 max-w-2xl text-sm leading-relaxed text-[#cfc2b0]">
              {isMr
                ? "रथाचा प्रकार, आकार, वाहन फिटिंग आणि सुविधा निवडून मंडळ समितीसाठी लगेच अंदाजे कोटेशन व कालावधी मिळवा."
                : "Choose chariot type, height, vehicle mounting, and fittings to get an instant ballpark estimate and timeline for your committee."}
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {features.map((feat) => (
                <li key={feat} className="flex items-center gap-2 text-xs text-[#e6dccd] sm:text-sm">
                  <Check className="h-4 w-4 shrink-0 text-[#d1a34b]" />
                  <span className="font-devanagari">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <Link
              to="/services#estimator"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#b47b21] px-6 py-3.5 text-sm font-semibold text-[#1f1916] transition-colors hover:bg-[#cb9436] lg:w-auto"
            >
              <Calculator className="h-4 w-4" />
              <span>{isMr ? "अंदाजपत्रक सुरू करा" : "Open Estimator"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
