/**
 * @file src/data/seoData.js
 * @description Single source of truth for canonical URLs, workshop geo metadata,
 * route-level SEO titles/descriptions, IndexNow configuration, and estimator summary.
 * Pure ES module (no React/JSX) so both Vite frontend and Node build scripts can import it.
 */

export const SITE_URL = "https://www.shreekesharfabrication.in"
export const SITE_HOST = "www.shreekesharfabrication.in"
export const INDEXNOW_KEY = "dc208ccb5b656437a7c7e73ee534df0c"

export const BUSINESS_META = {
  legalName: "Shree Keshar Fabrication Works",
  nameMr: "श्री केशर फॅब्रिकेशन वर्क्स",
  alternateNames: [
    "Shree Keshar Fabrication",
    "Shri Keshar Fabrication Works",
    "श्री केशर फॅब्रिकेशन",
  ],
  phoneE164: "+919699371940",
  email: "shreekesharfabrication@gmail.com",
  streetAddress:
    "Near Pravara Madhyamik Vidyalaya, Kolhar Khurd (Nagar-Manmad Highway)",
  addressLocality: "Rahuri, Ahilyanagar",
  addressRegion: "Maharashtra",
  postalCode: "413710",
  addressCountry: "IN",
  geo: {
    latitude: 19.5146,
    longitude: 74.5316,
    region: "IN-MH",
    placename: "Kolhar Khurd, Rahuri, Ahilyanagar, Maharashtra",
  },
  openingHours: {
    opens: "08:00",
    closes: "21:00",
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
  },
  defaultOgImage: "/images/hero.jpg",
  defaultOgImageWidth: 1376,
  defaultOgImageHeight: 768,
  defaultOgImageAlt:
    "Shree Keshar Fabrication Works — custom-built sacred temple chariot (Rath) for Viththal Dindi and Payi Yatra in Maharashtra",
  logoImage: "/images/logo.png",
  priceRange: "₹35,000 - ₹3,00,000+",
  serviceCities: [
    "Pandharpur",
    "Alandi",
    "Dehu",
    "Ahilyanagar",
    "Rahuri",
    "Kolhar Khurd",
    "Nashik",
    "Pune",
    "Mumbai",
    "Thane",
    "Kalyan",
    "Kolhapur",
    "Sangli",
    "Satara",
    "Solapur",
    "Nagpur",
  ],
  knowsAbout: [
    "Temple Chariot Fabrication (Rath Nirman)",
    "Viththal Dindi Yatra Rath",
    "Payi Yatra Palkhi Rath",
    "Rath Repair and Restoration",
    "Hydraulic Disc Brake Systems for Procession Chariots",
    "Tractor and Pickup Mounted Mobile Raths",
    "Brass and Copper Ornamental Detailing",
    "Custom Metal and Steel Fabrication",
    "On-Site Yatra Technical Support",
  ],
}

export const ESTIMATOR_SUMMARY = {
  note: "Ballpark estimates shown on /services#estimator; final quotation depends on customization, steel prices, and transport.",
  types: [
    { name: "Dindi Yatra Palkhi Rath", nameMr: "दिंडी यात्रा पालखी रथ", baseInr: 75000 },
    { name: "Grand Temple Chariot", nameMr: "भव्य मंदिर रथ", baseInr: 150000 },
    { name: "Procession / Mobile Rath (Tractor/Pickup Mount)", nameMr: "फिरता प्रचार / शोभायात्रा रथ", baseInr: 95000 },
    { name: "Restoration & Repair", nameMr: "जीर्णोद्धार व दुरुस्ती", baseInr: 35000 },
  ],
  sizes: [
    { label: "Small (6 - 8 ft)", multiplier: 1.0, timeline: "2 - 3 weeks" },
    { label: "Medium (10 - 12 ft)", multiplier: 1.35, timeline: "3 - 4 weeks" },
    { label: "Large (14+ ft)", multiplier: 1.8, timeline: "4 - 6 weeks" },
  ],
  mountings: [
    { label: "Tractor Mount (with coupling)", priceInr: 0 },
    { label: "Pickup / Mini-Truck Frame", priceInr: 8000 },
    { label: "Hand-Pulled Temple Wheels", priceInr: 12000 },
  ],
  addOns: [
    { label: "LED Lighting & Battery Setup", priceInr: 15000 },
    { label: "Hydraulic Disc Brake System", priceInr: 18000 },
    { label: "Brass/Copper Carved Ornamentation", priceInr: 25000 },
    { label: "Waterproof Canopy & Heavy Chhatri", priceInr: 12000 },
  ],
}

export const ROUTES = [
  {
    path: "/",
    changefreq: "weekly",
    priority: "1.0",
    titleMr: "श्री केशर फॅब्रिकेशन वर्क्स | रथ निर्माण व फॅब्रिकेशन",
    titleEn: "Shree Keshar Fabrication | Rath Builders in Maharashtra",
    descriptionMr:
      "कोल्हार खुर्द (राहुरी, अहिल्यानगर) येथे विठ्ठल दिंडी व पायी यात्रेसाठी पवित्र रथ निर्माण व धातू फॅब्रिकेशन. २५+ वर्षे अनुभव, १००+ रथ.",
    descriptionEn:
      "Custom temple chariot (Rath) builders for Viththal Dindi & Payi Yatra in Rahuri, Ahilyanagar. 25+ years experience, 100+ Raths across Maharashtra.",
    breadcrumbNameMr: "मुख्यपृष्ठ",
    breadcrumbNameEn: "Home",
    ogImage: "/images/hero.jpg",
  },
  {
    path: "/about",
    changefreq: "monthly",
    priority: "0.8",
    titleMr: "आमच्याबद्दल | श्री केशर फॅब्रिकेशन वर्क्स",
    titleEn: "About Us | Shree Keshar Fabrication Works",
    descriptionMr:
      "प्रभाकर व हर्ष म्हसके यांची कौटुंबिक रथ कार्यशाळा — राहुरी, अहिल्यानगर. २५+ वर्षांचा रथ निर्माण वारसा, संपूर्ण महाराष्ट्रात सेवा व FAQ.",
    descriptionEn:
      "Family-run Rath fabrication workshop in Kolhar Khurd, Rahuri, Ahilyanagar led by Prabhakar and Harsh Mhaske. 25+ years legacy, service areas & FAQs.",
    breadcrumbNameMr: "आमच्याबद्दल",
    breadcrumbNameEn: "About Us",
    ogImage: "/images/hero.jpg",
  },
  {
    path: "/services",
    changefreq: "weekly",
    priority: "0.9",
    titleMr: "रथ सेवा व अंदाजपत्रक | श्री केशर फॅब्रिकेशन",
    titleEn: "Rath Services & Estimator | Shree Keshar Fabrication",
    descriptionMr:
      "नवीन रथ निर्माण, जुना रथ जीर्णोद्धार, धातू व स्टील फॅब्रिकेशन आणि यात्रा सहाय्य. ऑनलाइन अंदाजपत्रकाने त्वरित खर्चाचा अंदाज घ्या.",
    descriptionEn:
      "New Rath fabrication, restoration, hydraulic disc brakes, metal work & on-site Yatra support. Use our interactive Rath cost estimator online.",
    breadcrumbNameMr: "सेवा",
    breadcrumbNameEn: "Services",
    ogImage: "/images/gallery/rath-15.jpg",
  },
  {
    path: "/gallery",
    changefreq: "weekly",
    priority: "0.8",
    titleMr: "रथ फोटो गॅलरी | श्री केशर फॅब्रिकेशन वर्क्स",
    titleEn: "Rath Gallery | Shree Keshar Fabrication Works",
    descriptionMr:
      "चांदीचा ॐ रथ, पारंपारिक मंदिर रथ, सोनेरी रथ व दिंडी यात्रेसाठी तयार केलेल्या १६+ पूर्ण झालेल्या प्रकल्पांचे फोटो पहा.",
    descriptionEn:
      "View 16+ completed silver Om Raths, golden temple chariots, tractor-mounted Dindi Raths & metal fabrication projects across Maharashtra.",
    breadcrumbNameMr: "कामे व गॅलरी",
    breadcrumbNameEn: "Gallery",
    ogImage: "/images/gallery/rath-1.jpg",
  },
  {
    path: "/owners",
    changefreq: "monthly",
    priority: "0.7",
    titleMr: "मालक — प्रभाकर व हर्ष म्हसके | श्री केशर",
    titleEn: "Owners — Prabhakar & Harsh Mhaske | Shree Keshar",
    descriptionMr:
      "श्री केशर फॅब्रिकेशन वर्क्सचे संस्थापक प्रभाकर म्हसके आणि सह-मालक हर्ष म्हसके यांचा परिचय, अनुभव व थेट संपर्क माहिती.",
    descriptionEn:
      "Meet founder Prabhakar Mhaske and co-owner Harsh Mhaske — the father-and-son team leading Shree Keshar Fabrication Works in Ahilyanagar.",
    breadcrumbNameMr: "मालक",
    breadcrumbNameEn: "Owners",
    ogImage: "/images/owner-prabhakar.jpg",
  },
  {
    path: "/contact",
    changefreq: "monthly",
    priority: "0.9",
    titleMr: "संपर्क व पत्ता | श्री केशर फॅब्रिकेशन वर्क्स",
    titleEn: "Contact & Location | Shree Keshar Fabrication Works",
    descriptionMr:
      "रथ कोटेशन किंवा दुरुस्तीसाठी कॉल/WhatsApp: +91 96993 71940. पत्ता: कोल्हार खुर्द, ता. राहुरी, जि. अहिल्यानगर, महाराष्ट्र ४१३७१०.",
    descriptionEn:
      "Call or WhatsApp +91 96993 71940 for Rath quotes & repairs. Workshop: Kolhar Khurd, Rahuri, Ahilyanagar, Maharashtra 413710.",
    breadcrumbNameMr: "संपर्क",
    breadcrumbNameEn: "Contact",
    ogImage: "/images/hero.jpg",
  },
]
