import { Star, MapPin } from "lucide-react"
import { useTranslation } from "../i18n/LanguageContext"
import SectionHeading from "./SectionHeading"

export default function Testimonials() {
  const { lang } = useTranslation()
  const isMr = lang === "mr"

  const reviews = [
    {
      nameMr: "ह.भ.प. गजानन महाराज कदम",
      nameEn: "H.B.P. Gajanan Maharaj Kadam",
      roleMr: "पालखी सोहळा प्रमुख, आळंदी ते पंढरपूर दिंडी",
      roleEn: "Palkhi Chief, Alandi to Pandharpur Dindi",
      locationMr: "आळंदी / पुणे",
      locationEn: "Alandi / Pune",
      textMr:
        "श्री केशर फॅब्रिकेशनने आमच्या दिंडीसाठी तयार केलेला रथ अप्रतिम आहे. वारीच्या शेकडो किलोमीटरच्या प्रवासात रथाची चाके आणि चेसिस अजिबात अडखळली नाहीत.",
      textEn:
        "The chariot built by Shree Keshar Fabrication for our Dindi is exceptional. Over hundreds of kilometers during Wari, the wheels and chassis performed flawlessly.",
      rating: 5,
    },
    {
      nameMr: "श्री. संभाजीराव पाटील (विश्वस्त)",
      nameEn: "Shri Sambhajirao Patil (Trustee)",
      roleMr: "विठ्ठल मंदिर ट्रस्ट",
      roleEn: "Viththal Mandir Trust",
      locationMr: "पंढरपूर",
      locationEn: "Pandharpur",
      textMr:
        "आमच्या जुन्या लाकडी रथाचा संपूर्ण जीर्णोद्धार आणि मजबूत लोखंडी फ्रेम हर्ष म्हसके यांनी वेळेत पूर्ण करून दिली. रंगकाम व नक्षीकाम अतिशय सुबक झाले आहे.",
      textEn:
        "Harsh Mhaske completely restored our historic temple rath with a reinforced steel frame on schedule. The paintwork and ornamental detailing are first rate.",
      rating: 5,
    },
    {
      nameMr: "ज्ञानेश्वर वाघमारे",
      nameEn: "Dnyaneshwar Waghmare",
      roleMr: "संत ज्ञानेश्वर वारकरी मंडळ",
      roleEn: "Sant Dnyaneshwar Warkari Mandal",
      locationMr: "नाशिक",
      locationEn: "Nashik",
      textMr:
        "हायड्रोलिक ब्रेक आणि सुरळीत स्टीअरिंग सिस्टीममुळे घाटात व गर्दीत रथ नियंत्रित करणे अतिशय सोपे झाले.",
      textEn:
        "The hydraulic braking and smooth steering made handling the rath effortless through hilly ghats and crowded processions.",
      rating: 5,
    },
  ]

  return (
    <section className="border-t border-[#e2d7c5] bg-[#f3eee4] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={isMr ? "भाविक व मंडळांचे अनुभव" : "Client Words"}
          title={isMr ? "महाराष्ट्रातील वारकरी मंडळांचा विश्वास" : "Trusted by Mandals Across Maharashtra"}
          subtitle={
            isMr
              ? "पंढरपूर, आळंदी, पुणे, नाशिक आणि संपूर्ण महाराष्ट्रातील २५+ वर्षांचा अनुभव."
              : "Over 25 years serving temple trusts, Dindi mandals, and village yatras."
          }
        />

        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((rev) => (
            <blockquote
              key={rev.nameEn}
              className="reveal-on-scroll flex flex-col justify-between rounded-lg border border-[#dfd3bf] bg-white p-6"
            >
              <div>
                <div className="mb-4 flex gap-0.5 text-[#b47b21]" aria-label={`${rev.rating} out of 5 stars`}>
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="font-devanagari text-sm leading-relaxed text-[#2f2722]">
                  “{isMr ? rev.textMr : rev.textEn}”
                </p>
              </div>

              <footer className="mt-6 flex items-end justify-between gap-2 border-t border-[#ece3d4] pt-4">
                <div>
                  <p className="font-display text-sm font-bold text-[#1f1916]">
                    {isMr ? rev.nameMr : rev.nameEn}
                  </p>
                  <p className="font-devanagari text-xs text-[#6f6459]">
                    {isMr ? rev.roleMr : rev.roleEn}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-[#825816]">
                  <MapPin className="h-3 w-3" />
                  <span>{isMr ? rev.locationMr : rev.locationEn}</span>
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
