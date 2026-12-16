/**
 * @file src/data/faqs.js
 * @description Shared bilingual FAQ dataset used by both the React FAQ component
 * and build-time SEO/AI indexing generators (FAQPage JSON-LD, pre-rendered HTML, llms.txt).
 */

export const faqs = [
  {
    qMr: "नवीन रथ बांधण्यासाठी साधारण किती दिवस लागतात?",
    qEn: "How much time does it take to fabricate a new Rath?",
    aMr: "लहान व मध्यम रथांसाठी साधारणपणे २ ते ४ आठवडे लागतात. भव्य मंदिर किंवा सानुकूल नक्षीदार रथांसाठी ३ ते ५ आठवडे लागतात. आषाढी वारी किंवा कार्तिकी एकादशीच्या हंगामात तातडीची कामे नियोजित वेळेनुसार प्राधान्याने पूर्ण केली जातात.",
    aEn: "Small to medium chariots take 2 to 4 weeks. Grand temple or custom-ornamented raths take 3 to 5 weeks. For upcoming Ashadhi Wari or festival seasons, we schedule rush fabrication with guaranteed on-time delivery.",
    category: "timeline",
  },
  {
    qMr: "आमच्या ट्रॅक्टर किंवा पिकअप वाहनावर रथ बसवता येतो का?",
    qEn: "Can the rath be mounted on our tractor or pickup vehicle?",
    aMr: "होय, १००%! आम्ही महिंद्रा, स्वराज, आयशर किंवा कोणत्याही पिकअप वाहनाच्या चेसिस मापानुसार अचूक माउंटिंग कपलिंग तयार करतो. यामध्ये हायड्रोलिक शॉक-ॲबसॉर्बर आणि हेवी-ड्युटी कपलिंग दिली जाते, जेणेकरून चढ-उतार आणि खडकाळ रस्त्यांवरही प्रवास अत्यंत सुरक्षित राहतो.",
    aEn: "Yes, 100%! We engineer custom mounting frames and heavy-duty shock-absorbing couplings tailored to your tractor or pickup chassis (Mahindra, Swaraj, Eicher, Tata, etc.) ensuring total stability on rough roads.",
    category: "vehicle",
  },
  {
    qMr: "संपूर्ण महाराष्ट्रात डिलिव्हरी व वाहतूक कशी मिळते?",
    qEn: "How is delivery and transport handled across Maharashtra?",
    aMr: "आम्ही विशेष हायड्रोलिक ट्रेलर्स आणि सुरक्षित वाहतुकीद्वारे थेट तुमच्या गावी, मंदिरात किंवा दिंडीच्या प्रस्थान स्थळावर (उदा. आळंदी, देहू, पंढरपूर, नाशिक, पुणे, कोल्हापूर इ.) सुरक्षितपणे रथ पोहोचवतो. आवश्यक असल्यास आमचे कारागीर प्रत्यक्ष उपस्थित राहून जोडणी व चाचणी करून देतात.",
    aEn: "We arrange safe, direct trailer transport to your village, temple, or Yatra starting point (Alandi, Dehu, Pandharpur, Nashik, Pune, Kolhapur, etc.). Our craftsmen can also assist on-site with assembly and final trial.",
    category: "delivery",
  },
  {
    qMr: "विद्यमान जुन्या लाकडी किंवा लोखंडी रथाचा जीर्णोद्धार (दुरुस्ती) करता येतो का?",
    qEn: "Can older wooden or iron temple raths be repaired/restored?",
    aMr: "होय! आमच्याकडे अनेक शतकांची वारकरी रथांची परंपरा माहिती आहे. आम्ही जुन्या रथांचे स्ट्रक्चरल ऑडीट करून लोखंडी बळकटीकरण, पितळी/तांब्याचे बारीक नक्षीकाम, आधुनिक हायड्रोलिक ब्रेक्स, वॉटरप्रूफ छत आणि ऑटोमोटिव्ह वेदरप्रूफ रंगकाम करून रथाला नवसंजीवनी देतो.",
    aEn: "Yes! We specialize in heritage and historic rath restoration: reinforcing the chassis, replacing worn wooden axles with heavy-duty steel, adding CNC laser brass detailing, modern disc brakes, waterproof canopies, and long-lasting enamel painting.",
    category: "restoration",
  },
  {
    qMr: "रथात सुरक्षितता आणि ब्रेकिंगसाठी काय सोय असते?",
    qEn: "What safety, steering, and braking systems are installed?",
    aMr: "वारकरी मिरवणुकीत गर्दी व घाटातील उताराचा विचार करून आम्ही हेवी-ड्युटी हायड्रोलिक डिस्क ब्रेक्स, मेकॅनिकल हँडब्रेक (पार्किंग लॉक), सुरळीत स्टीअरिंग टाय-रॉड आणि सेफ-लॉक पिन बसवतो. सोबतच रात्रीच्या वारीसाठी इन-बिल्ट बॅटरी एलईडी व साऊंड वायरिंगची सुरक्षित व्यवस्था केली जाते.",
    aEn: "Given crowded processions and steep ghat sections, we fit heavy-duty hydraulic disc brakes, mechanical parking handbrakes, balanced steering tie-rods, and locking pins. Safe waterproof conduit wiring is also integrated for LED lighting and battery systems.",
    category: "safety",
  },
  {
    qMr: "बुकिंग प्रक्रिया आणि पेमेंटचे टप्पे कसे असतात?",
    qEn: "What are the booking process and payment milestones?",
    aMr: "अतिशय पारदर्शक व स्पष्ट ३ टप्पे: १) डिझाइन व आकार निश्चितीनंतर ३०% ॲडव्हान्स, २) फॅब्रिकेशन व फ्रेम स्ट्रक्चर पूर्ण झाल्यावर प्रत्यक्ष किंवा व्हिडिओ तपासणीदरम्यान ४०%, आणि ३) अंतिम रंगकाम, सजावट व डिलिव्हरी पूजेच्या वेळी उर्वरित ३०%. अधिकृत पावतीसह व्यवहार होतो.",
    aEn: "Transparent 3-stage milestones: 1) 30% advance on design and blueprint finalization, 2) 40% midway structural frame inspection (in-person or video call), and 3) balance 30% upon final painting, trial, and delivery puja.",
    category: "payment",
  },
]
