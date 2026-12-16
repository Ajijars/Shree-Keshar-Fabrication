import { Helmet } from "react-helmet-async"
import { useTranslation } from "../i18n/LanguageContext"
import { BUSINESS_META, SITE_URL } from "../data/seoData"

function normalizeUrl(path) {
  if (!path || path === "/") return `${SITE_URL}/`
  if (path.startsWith("http://") || path.startsWith("https://")) return path
  const clean = path.startsWith("/") ? path : `/${path}`
  return `${SITE_URL}${clean}`
}

function normalizeImage(image) {
  const chosen = image || BUSINESS_META.defaultOgImage
  if (chosen.startsWith("http://") || chosen.startsWith("https://")) return chosen
  const clean = chosen.startsWith("/") ? chosen : `/${chosen}`
  return `${SITE_URL}${clean}`
}

export default function SEO({
  title,
  description,
  image,
  imageAlt,
  url,
  keywords,
  noindex = false,
  jsonLd = null,
}) {
  const { lang } = useTranslation()
  const isMr = lang === "mr"

  const siteTitle = isMr ? BUSINESS_META.nameMr : BUSINESS_META.legalName
  const defaultDescription = isMr
    ? "कोल्हार खुर्द (राहुरी, अहिल्यानगर) येथे विठ्ठल दिंडी व पायी यात्रेसाठी पवित्र रथ निर्माण व धातू फॅब्रिकेशन. २५+ वर्षे अनुभव, १००+ रथ."
    : "Custom temple chariot (Rath) builders for Viththal Dindi & Payi Yatra in Rahuri, Ahilyanagar. 25+ years experience, 100+ Raths across Maharashtra."

  const seoTitle = title
    ? title.includes(siteTitle) || title.includes("Shree Keshar") || title.includes("श्री केशर")
      ? title
      : `${title} | ${siteTitle}`
    : siteTitle
  const seoDescription = description || defaultDescription
  const seoImage = normalizeImage(image)
  const seoImageAlt = imageAlt || BUSINESS_META.defaultOgImageAlt
  const seoUrl = normalizeUrl(url)
  const robotsContent = noindex
    ? "noindex, nofollow, noarchive"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"

  return (
    <Helmet>
      <html lang={isMr ? "mr" : "en"} />
      <title>{seoTitle}</title>
      <meta name="description" content={seoDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={robotsContent} />
      <meta name="googlebot" content={robotsContent} />
      <meta name="bingbot" content={robotsContent} />

      {!noindex && <link rel="canonical" href={seoUrl} />}

      {/* Open Graph / Facebook / WhatsApp */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={seoUrl} />
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:image" content={seoImage} />
      <meta property="og:image:alt" content={seoImageAlt} />
      <meta property="og:site_name" content={siteTitle} />
      <meta property="og:locale" content={isMr ? "mr_IN" : "en_IN"} />
      <meta property="og:locale:alternate" content={isMr ? "en_IN" : "mr_IN"} />

      {/* Twitter / X Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={seoUrl} />
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDescription} />
      <meta name="twitter:image" content={seoImage} />
      <meta name="twitter:image:alt" content={seoImageAlt} />

      {/* Optional route-specific JSON-LD structured data */}
      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  )
}
