/**
 * @file scripts/generate-seo.mjs
 * @description Zero-dependency build-time SEO & AI crawler generator for Shree Keshar Fabrication Works.
 * Generates:
 * - public/ & dist/ sitemap.xml (Sitemap Index referencing sitemap-pages.xml & sitemap-images.xml)
 * - public/ & dist/ sitemap-pages.xml (Canonical page URLs)
 * - public/ & dist/ sitemap-images.xml (Dedicated Google/Bing image sitemap for all 20 public photos)
 * - public/ & dist/ sitemap.txt (Plain-text canonical URL list)
 * - public/ & dist/ sitemap.html (Human- and crawler-friendly HTML sitemap)
 * - public/ & dist/ llms.txt (concise LLM index per llmstxt.org)
 * - public/ & dist/ llms-full.txt (complete bilingual Markdown knowledge base)
 * - Pre-rendered static HTML files in dist/ for every public route + 404.html,
 *   including route-specific canonical URLs, meta tags, JSON-LD @graph schemas,
 *   and semantic readable HTML inside <div id="root"> for non-JS AI crawlers & search bots.
 */

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { siteData } from "../src/data/siteData.js"
import { DEFAULT_GALLERY_PHOTOS } from "../src/data/defaultGallery.js"
import { faqs } from "../src/data/faqs.js"
import {
  SITE_URL,
  BUSINESS_META,
  ESTIMATOR_SUMMARY,
  ROUTES,
} from "../src/data/seoData.js"
import en from "../src/i18n/translations/en.js"
import mr from "../src/i18n/translations/mr.js"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT = path.resolve(__dirname, "..")
const PUBLIC_DIR = path.join(ROOT, "public")
const DIST_DIR = path.join(ROOT, "dist")
const PUBLIC_ONLY = process.argv.includes("--public-only")
const TODAY = new Date().toISOString().slice(0, 10)

function escapeXml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;")
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
}

function fullUrl(routePath) {
  if (!routePath || routePath === "/") return `${SITE_URL}/`
  return `${SITE_URL}${routePath.startsWith("/") ? routePath : `/${routePath}`}`
}

function buildImageListForRoute(routePath) {
  if (routePath === "/") {
    return [
      {
        loc: `${SITE_URL}${BUSINESS_META.defaultOgImage}`,
        title: "Shree Keshar Fabrication Works — Sacred Temple Chariot (Rath)",
        caption: en.hero.tagline,
      },
      {
        loc: `${SITE_URL}${BUSINESS_META.logoImage}`,
        title: "Shree Keshar Fabrication Works Official Logo",
        caption: `${BUSINESS_META.nameMr} (${BUSINESS_META.legalName})`,
      },
    ]
  }
  if (routePath === "/gallery") {
    return DEFAULT_GALLERY_PHOTOS.map((photo) => ({
      loc: `${SITE_URL}${photo.src}`,
      title: `${photo.captionEn} | ${photo.captionMr}`,
      caption: `${photo.altEn} — ${photo.altMr}`,
    }))
  }
  if (routePath === "/owners") {
    return [
      {
        loc: `${SITE_URL}${siteData.owners.prabhakar.image}`,
        title: "Prabhakar Mhaske — Founder & Master Craftsman",
        caption: en.owners.items[0].bio,
      },
      {
        loc: `${SITE_URL}${siteData.owners.harsh.image}`,
        title: "Harsh Mhaske — Co-Owner & Next Generation",
        caption: en.owners.items[1].bio,
      },
    ]
  }
  return []
}

function generateSitemapIndexXml() {
  const sitemaps = ["sitemap-pages.xml", "sitemap-images.xml"]
  const entries = sitemaps
    .map(
      (file) => `  <sitemap>
    <loc>${escapeXml(`${SITE_URL}/${file}`)}</loc>
    <lastmod>${TODAY}</lastmod>
  </sitemap>`
    )
    .join("\n")

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</sitemapindex>
`
}

function generateSitemapPagesXml() {
  const urlNodes = ROUTES.map(
    (route) => `  <url>
    <loc>${escapeXml(fullUrl(route.path))}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  ).join("\n")

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>
`
}

function generateSitemapImagesXml() {
  const urlNodes = ROUTES.map((route) => {
    const images = buildImageListForRoute(route.path)
    if (images.length === 0) return null
    const imageXml = images
      .map(
        (img) => `    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
      <image:caption>${escapeXml(img.caption)}</image:caption>
    </image:image>`
      )
      .join("\n")

    return `  <url>
    <loc>${escapeXml(fullUrl(route.path))}</loc>
    <lastmod>${TODAY}</lastmod>
${imageXml}
  </url>`
  })
    .filter(Boolean)
    .join("\n")

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlNodes}
</urlset>
`
}

function generateSitemapTxt() {
  return ROUTES.map((r) => fullUrl(r.path)).join("\n") + "\n"
}

function generateSitemapHtml() {
  const pageItems = ROUTES.map(
    (r) =>
      `      <li><a href="${escapeHtml(r.path)}"><strong>${escapeHtml(r.breadcrumbNameEn)} (${escapeHtml(r.breadcrumbNameMr)})</strong></a> — ${escapeHtml(r.descriptionEn)}</li>`
  ).join("\n")

  const imageItems = DEFAULT_GALLERY_PHOTOS.map(
    (p) =>
      `      <li><a href="${escapeHtml(p.src)}">${escapeHtml(p.captionEn)} (${escapeHtml(p.captionMr)})</a> — ${escapeHtml(p.altEn)}</li>`
  ).join("\n")

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Sitemap | ${escapeHtml(BUSINESS_META.legalName)} (${escapeHtml(BUSINESS_META.nameMr)})</title>
    <meta name="description" content="Complete HTML and XML sitemap directory for Shree Keshar Fabrication Works — pages, Rath gallery photos, and AI/crawler resources." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${SITE_URL}/sitemap.html" />
    <style>
      body { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Noto Sans Devanagari', sans-serif; background: #fcfbf9; color: #1e293b; max-width: 900px; margin: 0 auto; padding: 32px 20px; line-height: 1.65; }
      h1 { color: #7c2d12; margin-bottom: 4px; }
      h2 { color: #92400e; border-bottom: 1px solid #fde68a; padding-bottom: 6px; margin-top: 28px; }
      a { color: #b45309; text-decoration: none; }
      a:hover { text-decoration: underline; }
      ul { padding-left: 20px; }
      li { margin: 6px 0; }
      .meta { color: #64748b; font-size: 14px; margin-bottom: 24px; }
      footer { margin-top: 40px; padding-top: 16px; border-top: 1px solid #fde68a; font-size: 14px; color: #475569; }
    </style>
  </head>
  <body>
    <h1>Sitemap — ${escapeHtml(BUSINESS_META.legalName)}</h1>
    <p class="meta">${escapeHtml(BUSINESS_META.nameMr)} · Last updated: ${TODAY}</p>

    <h2>Main Pages</h2>
    <ul>
${pageItems}
    </ul>

    <h2>XML, Text &amp; AI Crawler Resources</h2>
    <ul>
      <li><a href="/sitemap.xml"><strong>sitemap.xml</strong></a> — XML Sitemap Index (references pages &amp; images sitemaps)</li>
      <li><a href="/sitemap-pages.xml"><strong>sitemap-pages.xml</strong></a> — XML Pages Sitemap</li>
      <li><a href="/sitemap-images.xml"><strong>sitemap-images.xml</strong></a> — XML Image Sitemap (20 images)</li>
      <li><a href="/sitemap.txt"><strong>sitemap.txt</strong></a> — Plain-Text URL List</li>
      <li><a href="/robots.txt"><strong>robots.txt</strong></a> — Search Engine &amp; AI Crawler Policy</li>
      <li><a href="/llms.txt"><strong>llms.txt</strong></a> — Concise AI / LLM Summary</li>
      <li><a href="/llms-full.txt"><strong>llms-full.txt</strong></a> — Full Bilingual AI Knowledge Base</li>
    </ul>

    <h2>Gallery Images (Rath &amp; Fabrication Projects)</h2>
    <ul>
${imageItems}
    </ul>

    <footer>
      <p>${escapeHtml(BUSINESS_META.streetAddress)}, ${escapeHtml(BUSINESS_META.addressLocality)}, ${escapeHtml(BUSINESS_META.addressRegion)} ${escapeHtml(BUSINESS_META.postalCode)}, India · <a href="tel:${escapeHtml(BUSINESS_META.phoneE164)}">${escapeHtml(siteData.contact.phone)}</a> · <a href="mailto:${escapeHtml(siteData.contact.email)}">${escapeHtml(siteData.contact.email)}</a></p>
    </footer>
  </body>
</html>
`
}

function generateLlmsTxt() {
  const servicesList = en.services.items
    .map((s, i) => `- **${s.title}** (${mr.services.items[i].title}): ${s.description}`)
    .join("\n")

  return `# ${BUSINESS_META.legalName} (${BUSINESS_META.nameMr})

> Custom temple chariot (Rath / रथ) fabrication, heritage chariot restoration, hydraulic braking retrofits, and metal fabrication workshop in Kolhar Khurd, Taluka Rahuri, District Ahilyanagar, Maharashtra, India. Serving Viththal Dindi, Palkhi, and Payi Yatra processions across Maharashtra for 25+ years with 100+ Raths delivered.

## Key Facts

- **Business Name**: ${BUSINESS_META.legalName} (${BUSINESS_META.nameMr})
- **Founders / Owners**: Prabhakar Mhaske (Founder & Master Craftsman) and Harsh Mhaske (Co-Owner)
- **Experience**: 25+ years, 100+ temple chariots built, 15+ cities served across Maharashtra
- **Phone / WhatsApp**: ${siteData.contact.phone} (https://wa.me/${siteData.contact.whatsapp})
- **Email**: ${siteData.contact.email}
- **Workshop Address**: ${BUSINESS_META.streetAddress}, ${BUSINESS_META.addressLocality}, ${BUSINESS_META.addressRegion} ${BUSINESS_META.postalCode}, India
- **Coordinates**: ${BUSINESS_META.geo.latitude}, ${BUSINESS_META.geo.longitude}
- **Google Maps**: ${siteData.contact.mapLink}
- **Hours**: Daily, 08:00 – 21:00 IST
- **Languages**: Marathi (मराठी, primary) and English
- **Service Region**: ${BUSINESS_META.serviceCities.join(", ")}, and all of Maharashtra
- **Indicative Price Range**: ${BUSINESS_META.priceRange} (online ballpark estimator available on Services page)

## Core Services

${servicesList}

## Main Pages

- [Home](${SITE_URL}/): Overview of Rath fabrication heritage, services preview, testimonials, and quote actions.
- [Services & Rath Cost Estimator](${SITE_URL}/services): Detailed services, 4-step workflow, interactive Rath price/timeline estimator, and FAQs.
- [Gallery](${SITE_URL}/gallery): Portfolio of 16+ completed silver Om Raths, golden temple chariots, tractor-mounted Dindi Raths, and fabrication work.
- [About Us](${SITE_URL}/about): Family legacy, craftsmanship guarantees, FAQs, reviews, and Maharashtra service areas.
- [Meet the Owners](${SITE_URL}/owners): Profiles and direct contact for Prabhakar Mhaske and Harsh Mhaske.
- [Contact & Location](${SITE_URL}/contact): Inquiry form, phone, WhatsApp, email, and embedded Google Map to the Kolhar Khurd workshop.

## Machine-Readable Resources

- [Full Knowledge Base (llms-full.txt)](${SITE_URL}/llms-full.txt): Complete bilingual profile, services, pricing tiers, FAQs, gallery catalog, and contact details.
- [XML Sitemap Index (sitemap.xml)](${SITE_URL}/sitemap.xml): Primary sitemap index referencing pages and image sitemaps.
- [XML Pages Sitemap (sitemap-pages.xml)](${SITE_URL}/sitemap-pages.xml): Canonical page URLs.
- [XML Image Sitemap (sitemap-images.xml)](${SITE_URL}/sitemap-images.xml): 20 public workshop, Rath gallery, and owner images with titles and captions.
- [Plain-Text Sitemap (sitemap.txt)](${SITE_URL}/sitemap.txt): One canonical URL per line.
- [HTML Sitemap (sitemap.html)](${SITE_URL}/sitemap.html): Human- and crawler-friendly directory of pages and photos.
- [Robots Policy](${SITE_URL}/robots.txt): Crawler access policy for search engines and AI bots.
`
}

function generateLlmsFullTxt() {
  const servicesSection = en.services.items
    .map(
      (s, i) => `### ${i + 1}. ${s.title} / ${mr.services.items[i].title}
- **English**: ${s.description}
- **Marathi**: ${mr.services.items[i].description}`
    )
    .join("\n\n")

  const processSection = en.services.process
    .map((p, i) => `${i + 1}. **${p.title}**: ${p.description}`)
    .join("\n")

  const typesSection = ESTIMATOR_SUMMARY.types
    .map((t) => `- ${t.name} (${t.nameMr}): starting base ₹${t.baseInr.toLocaleString("en-IN")}`)
    .join("\n")

  const sizesSection = ESTIMATOR_SUMMARY.sizes
    .map((s) => `- ${s.label}: ×${s.multiplier} multiplier (typical build time: ${s.timeline})`)
    .join("\n")

  const mountingsSection = (ESTIMATOR_SUMMARY.mountings || [])
    .map((m) => `- ${m.label}: +₹${m.priceInr.toLocaleString("en-IN")}`)
    .join("\n")

  const addOnsSection = ESTIMATOR_SUMMARY.addOns
    .map((a) => `- ${a.label}: +₹${a.priceInr.toLocaleString("en-IN")}`)
    .join("\n")

  const faqSection = faqs
    .map(
      (f, i) => `### Q${i + 1}: ${f.qEn}
**A (English)**: ${f.aEn}

**प्रश्न (Marathi)**: ${f.qMr}
**उत्तर**: ${f.aMr}`
    )
    .join("\n\n")

  const gallerySection = DEFAULT_GALLERY_PHOTOS.map(
    (p, i) =>
      `${i + 1}. **${p.captionEn}** (${p.captionMr}) — ${p.altEn} [Category: ${p.category}] — ${SITE_URL}${p.src}`
  ).join("\n")

  const ownersSection = en.owners.items
    .map(
      (o, i) => `### ${o.name} (${mr.owners.items[i].name}) — ${o.role}
- **Bio**: ${o.bio}
- **Direct Phone**: ${siteData.contact.phone}`
    )
    .join("\n\n")

  return `# ${BUSINESS_META.legalName} (${BUSINESS_META.nameMr}) — Full Knowledge Base

> Last Updated: ${TODAY}
> Official Website: ${SITE_URL}/
> Summary Index: ${SITE_URL}/llms.txt

## About the Workshop

${en.about.paragraphs.join("\n\n")}

### Marathi Overview (मराठी माहिती)

${mr.about.paragraphs.join("\n\n")}

## Key Statistics

- 25+ Years of Rath Building Experience (२५+ वर्षांचा अनुभव)
- 100+ Sacred Temple Chariots Delivered (१००+ रथ बांधले)
- 15+ Major Cities Served Across Maharashtra (१५+ शहरे सेवा)
- Family-run father-and-son leadership (Prabhakar Mhaske & Harsh Mhaske)

## Contact & Workshop Location

- **Official Name**: ${BUSINESS_META.legalName} (${BUSINESS_META.nameMr})
- **Phone**: ${siteData.contact.phone}
- **WhatsApp**: https://wa.me/${siteData.contact.whatsapp}
- **Email**: ${siteData.contact.email}
- **Street Address**: ${BUSINESS_META.streetAddress}
- **Taluka / District**: ${BUSINESS_META.addressLocality}
- **State / PIN**: ${BUSINESS_META.addressRegion} ${BUSINESS_META.postalCode}, India
- **Geo Coordinates**: ${BUSINESS_META.geo.latitude}, ${BUSINESS_META.geo.longitude}
- **Google Maps Link**: ${siteData.contact.mapLink}
- **Operating Hours**: Monday–Sunday, 08:00–21:00 IST
- **Service Areas**: ${BUSINESS_META.serviceCities.join(", ")}, and across all of Maharashtra

## Owners & Leadership

${ownersSection}

## Services Offered

${servicesSection}

## 4-Step Fabrication Process

${processSection}

## Interactive Rath Cost Estimator Reference (${SITE_URL}/services#estimator)

${ESTIMATOR_SUMMARY.note}

Formula: \`Estimated Total = round(basePrice × sizeMultiplier + mountingCost + selectedAddOns)\`

### Base Rath Types
${typesSection}

### Size Multipliers & Build Timelines
${sizesSection}

### Chassis / Mounting Options
${mountingsSection}

### Optional Features & Add-Ons
${addOnsSection}

## Frequently Asked Questions (Bilingual)

${faqSection}

## Completed Projects Gallery (${SITE_URL}/gallery)

${gallerySection}

## Public Website URLs

${ROUTES.map((r) => `- [${r.breadcrumbNameEn} (${r.breadcrumbNameMr})](${fullUrl(r.path)}): ${r.descriptionEn}`).join("\n")}
`
}

function buildBusinessNode() {
  return {
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: BUSINESS_META.legalName,
    alternateName: [BUSINESS_META.nameMr, ...BUSINESS_META.alternateNames],
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}${BUSINESS_META.logoImage}`,
      width: 1024,
      height: 1024,
    },
    image: `${SITE_URL}${BUSINESS_META.defaultOgImage}`,
    telephone: BUSINESS_META.phoneE164,
    email: BUSINESS_META.email,
    priceRange: BUSINESS_META.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_META.streetAddress,
      addressLocality: BUSINESS_META.addressLocality,
      addressRegion: BUSINESS_META.addressRegion,
      postalCode: BUSINESS_META.postalCode,
      addressCountry: BUSINESS_META.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS_META.geo.latitude,
      longitude: BUSINESS_META.geo.longitude,
    },
    hasMap: siteData.contact.mapLink,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: BUSINESS_META.openingHours.days,
      opens: BUSINESS_META.openingHours.opens,
      closes: BUSINESS_META.openingHours.closes,
    },
    founder: [
      {
        "@type": "Person",
        name: "Prabhakar Mhaske",
        jobTitle: "Founder & Master Craftsman",
        image: `${SITE_URL}${siteData.owners.prabhakar.image}`,
      },
      {
        "@type": "Person",
        name: "Harsh Mhaske",
        jobTitle: "Co-Owner & Fabrication Lead",
        image: `${SITE_URL}${siteData.owners.harsh.image}`,
      },
    ],
    areaServed: [
      { "@type": "State", name: "Maharashtra" },
      ...BUSINESS_META.serviceCities.map((city) => ({ "@type": "City", name: city })),
    ],
    knowsAbout: BUSINESS_META.knowsAbout,
    description:
      "Custom-built sacred temple chariots (Rath) for Viththal Dindi, Palkhi, and Payi Yatra, heritage Rath restoration, and metal fabrication. Based in Kolhar Khurd, Rahuri, Ahilyanagar, serving all of Maharashtra for 25+ years.",
  }
}

function buildWebSiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: BUSINESS_META.legalName,
    alternateName: BUSINESS_META.nameMr,
    inLanguage: ["mr-IN", "en-IN"],
    publisher: { "@id": `${SITE_URL}/#business` },
  }
}

function buildFaqNode(routeUrl) {
  return {
    "@type": "FAQPage",
    "@id": `${routeUrl}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: `${f.qEn} / ${f.qMr}`,
      acceptedAnswer: {
        "@type": "Answer",
        text: `${f.aEn} ${f.aMr}`,
      },
    })),
  }
}

function buildServiceCatalogNode() {
  return {
    "@type": "Service",
    "@id": `${SITE_URL}/services#service`,
    serviceType: "Temple Chariot (Rath) Fabrication & Metal Fabrication",
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: { "@type": "State", name: "Maharashtra" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Rath Fabrication & Restoration Services",
      itemListElement: en.services.items.map((item, i) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: `${item.title} (${mr.services.items[i].title})`,
          description: item.description,
        },
      })),
    },
  }
}

function buildBreadcrumbNode(route) {
  if (route.path === "/") return null
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: route.breadcrumbNameEn,
        item: fullUrl(route.path),
      },
    ],
  }
}

function buildJsonLdForRoute(route) {
  const routeUrl = fullUrl(route.path)
  const graph = [buildBusinessNode(), buildWebSiteNode()]
  const breadcrumb = buildBreadcrumbNode(route)
  if (breadcrumb) graph.push(breadcrumb)

  if (route.path === "/") {
    graph.push(buildServiceCatalogNode())
  } else if (route.path === "/about") {
    graph.push({
      "@type": "AboutPage",
      "@id": `${routeUrl}#webpage`,
      url: routeUrl,
      name: route.titleEn,
      description: route.descriptionEn,
      mainEntity: { "@id": `${SITE_URL}/#business` },
    })
    graph.push(buildFaqNode(routeUrl))
  } else if (route.path === "/services") {
    graph.push(buildServiceCatalogNode())
    graph.push(buildFaqNode(routeUrl))
  } else if (route.path === "/gallery") {
    graph.push({
      "@type": "ImageGallery",
      "@id": `${routeUrl}#gallery`,
      name: route.titleEn,
      description: route.descriptionEn,
      about: { "@id": `${SITE_URL}/#business` },
      associatedMedia: DEFAULT_GALLERY_PHOTOS.map((p) => ({
        "@type": "ImageObject",
        contentUrl: `${SITE_URL}${p.src}`,
        url: `${SITE_URL}${p.src}`,
        name: `${p.captionEn} | ${p.captionMr}`,
        description: p.altEn,
      })),
    })
  } else if (route.path === "/owners") {
    graph.push({
      "@type": "ProfilePage",
      "@id": `${routeUrl}#webpage`,
      url: routeUrl,
      name: route.titleEn,
      description: route.descriptionEn,
      mainEntity: en.owners.items.map((o, i) => ({
        "@type": "Person",
        name: o.name,
        alternateName: mr.owners.items[i].name,
        jobTitle: o.role,
        description: o.bio,
        worksFor: { "@id": `${SITE_URL}/#business` },
        telephone: BUSINESS_META.phoneE164,
        image: `${SITE_URL}${siteData.owners[siteData.ownerKeys[i]].image}`,
      })),
    })
  } else if (route.path === "/contact") {
    graph.push({
      "@type": "ContactPage",
      "@id": `${routeUrl}#webpage`,
      url: routeUrl,
      name: route.titleEn,
      description: route.descriptionEn,
      mainEntity: { "@id": `${SITE_URL}/#business` },
    })
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  }
}

function renderNavHtml() {
  const links = ROUTES.map(
    (r) => `<a href="${r.path}" style="margin-right:12px;color:#92400e;text-decoration:none;font-weight:600">${escapeHtml(r.breadcrumbNameMr)} (${escapeHtml(r.breadcrumbNameEn)})</a>`
  ).join("")
  return `<nav aria-label="Primary navigation" style="margin-bottom:24px;padding-bottom:12px;border-bottom:1px solid #fde68a">${links}</nav>`
}

function renderFooterHtml() {
  return `<footer style="margin-top:32px;padding-top:16px;border-top:1px solid #fde68a;font-size:14px;color:#475569">
    <p><strong>${escapeHtml(BUSINESS_META.nameMr)} (${escapeHtml(BUSINESS_META.legalName)})</strong></p>
    <p>${escapeHtml(BUSINESS_META.streetAddress)}, ${escapeHtml(BUSINESS_META.addressLocality)}, ${escapeHtml(BUSINESS_META.addressRegion)} ${escapeHtml(BUSINESS_META.postalCode)}, India</p>
    <p>Phone / WhatsApp: <a href="tel:${escapeHtml(BUSINESS_META.phoneE164)}">${escapeHtml(siteData.contact.phone)}</a> · Email: <a href="mailto:${escapeHtml(siteData.contact.email)}">${escapeHtml(siteData.contact.email)}</a></p>
    <p>Serving: ${escapeHtml(BUSINESS_META.serviceCities.join(", "))}, and all of Maharashtra.</p>
  </footer>`
}

function buildStaticBodyHtml(route) {
  let inner = ""

  if (route.path === "/") {
    inner = `
      <h1>${escapeHtml(mr.business.name)} — ${escapeHtml(en.business.name)}</h1>
      <p><strong>${escapeHtml(mr.hero.tagline)}</strong> — ${escapeHtml(en.hero.tagline)}</p>
      <p>${escapeHtml(en.hero.subTagline)}. ${escapeHtml(en.about.paragraphs[0])}</p>
      <h2>Services / आमच्या सेवा</h2>
      <ul>
        ${en.services.items
          .map(
            (s, i) =>
              `<li><strong>${escapeHtml(s.title)} (${escapeHtml(mr.services.items[i].title)})</strong>: ${escapeHtml(s.description)}</li>`
          )
          .join("\n        ")}
      </ul>
      <h2>Why Devotees Trust Us</h2>
      <ul>
        ${en.about.stats.map((st) => `<li><strong>${escapeHtml(st.value)}</strong> ${escapeHtml(st.label)}</li>`).join("\n        ")}
      </ul>
      <p><a href="/services">Explore Services &amp; Rath Cost Estimator</a> · <a href="/gallery">View 16+ Completed Rath Projects</a> · <a href="/contact">Get a Quote (${escapeHtml(siteData.contact.phone)})</a></p>
    `
  } else if (route.path === "/about") {
    inner = `
      <h1>${escapeHtml(mr.about.pageTitle)} — ${escapeHtml(en.about.pageTitle)} | ${escapeHtml(BUSINESS_META.legalName)}</h1>
      ${en.about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n      ")}
      <h2>Marathi Overview</h2>
      ${mr.about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n      ")}
      <h2>Why Choose Us</h2>
      <ul>
        ${en.whyChooseUs.items.map((item) => `<li><strong>${escapeHtml(item.title)}</strong>: ${escapeHtml(item.description)}</li>`).join("\n        ")}
      </ul>
      <h2>Frequently Asked Questions / वारंवार विचारले जाणारे प्रश्न</h2>
      ${faqs
        .map(
          (f) => `<h3>${escapeHtml(f.qEn)} (${escapeHtml(f.qMr)})</h3>
      <p>${escapeHtml(f.aEn)}</p>
      <p>${escapeHtml(f.aMr)}</p>`
        )
        .join("\n      ")}
    `
  } else if (route.path === "/services") {
    inner = `
      <h1>${escapeHtml(mr.services.pageTitle)} — ${escapeHtml(en.services.pageTitle)} | ${escapeHtml(BUSINESS_META.legalName)}</h1>
      <p>${escapeHtml(en.services.pageSubtitle)}</p>
      <h2>Core Services</h2>
      ${en.services.items
        .map(
          (s, i) => `<h3>${escapeHtml(s.title)} (${escapeHtml(mr.services.items[i].title)})</h3>
      <p>${escapeHtml(s.description)}</p>
      <p>${escapeHtml(mr.services.items[i].description)}</p>`
        )
        .join("\n      ")}
      <h2>Rath Cost Estimator Base Reference</h2>
      <ul>
        ${ESTIMATOR_SUMMARY.types.map((t) => `<li><strong>${escapeHtml(t.name)}</strong> (${escapeHtml(t.nameMr)}): base ₹${t.baseInr.toLocaleString("en-IN")}</li>`).join("\n        ")}
      </ul>
      <p>${escapeHtml(ESTIMATOR_SUMMARY.note)}</p>
      <h2>How We Work (4-Step Process)</h2>
      <ol>
        ${en.services.process.map((p) => `<li><strong>${escapeHtml(p.title)}</strong>: ${escapeHtml(p.description)}</li>`).join("\n        ")}
      </ol>
      <h2>Frequently Asked Questions</h2>
      ${faqs.map((f) => `<h3>${escapeHtml(f.qEn)}</h3><p>${escapeHtml(f.aEn)}</p>`).join("\n      ")}
    `
  } else if (route.path === "/gallery") {
    inner = `
      <h1>${escapeHtml(mr.gallery.pageTitle)} — ${escapeHtml(en.gallery.pageTitle)} | ${escapeHtml(BUSINESS_META.legalName)}</h1>
      <p>${escapeHtml(en.gallery.pageSubtitle)}</p>
      <ul>
        ${DEFAULT_GALLERY_PHOTOS.map(
          (p) =>
            `<li><figure><img src="${escapeHtml(p.src)}" alt="${escapeHtml(p.altEn)}" loading="lazy" width="400" height="300" /><figcaption><strong>${escapeHtml(p.captionEn)}</strong> (${escapeHtml(p.captionMr)}) — ${escapeHtml(p.altEn)}</figcaption></figure></li>`
        ).join("\n        ")}
      </ul>
    `
  } else if (route.path === "/owners") {
    inner = `
      <h1>${escapeHtml(mr.owners.pageTitle)} — ${escapeHtml(en.owners.pageTitle)} | ${escapeHtml(BUSINESS_META.legalName)}</h1>
      <p>${escapeHtml(en.owners.pageSubtitle)}</p>
      ${en.owners.items
        .map(
          (o, i) => `<article>
        <h2>${escapeHtml(o.name)} (${escapeHtml(mr.owners.items[i].name)})</h2>
        <p><strong>${escapeHtml(o.role)}</strong></p>
        <p>${escapeHtml(o.bio)}</p>
        <p>Phone: <a href="tel:${escapeHtml(BUSINESS_META.phoneE164)}">${escapeHtml(siteData.contact.phone)}</a></p>
      </article>`
        )
        .join("\n      ")}
    `
  } else if (route.path === "/contact") {
    inner = `
      <h1>${escapeHtml(mr.contact.pageTitle)} — ${escapeHtml(en.contact.pageTitle)} | ${escapeHtml(BUSINESS_META.legalName)}</h1>
      <p>${escapeHtml(en.contact.pageSubtitle)}</p>
      <ul>
        <li><strong>Phone / Call</strong>: <a href="tel:${escapeHtml(BUSINESS_META.phoneE164)}">${escapeHtml(siteData.contact.phone)}</a></li>
        <li><strong>WhatsApp</strong>: <a href="https://wa.me/${escapeHtml(siteData.contact.whatsapp)}">https://wa.me/${escapeHtml(siteData.contact.whatsapp)}</a></li>
        <li><strong>Email</strong>: <a href="mailto:${escapeHtml(siteData.contact.email)}">${escapeHtml(siteData.contact.email)}</a></li>
        <li><strong>Workshop Address</strong>: ${escapeHtml(BUSINESS_META.streetAddress)}, ${escapeHtml(BUSINESS_META.addressLocality)}, ${escapeHtml(BUSINESS_META.addressRegion)} ${escapeHtml(BUSINESS_META.postalCode)}, India</li>
        <li><strong>Google Maps</strong>: <a href="${escapeHtml(siteData.contact.mapLink)}">Open Directions in Google Maps</a></li>
        <li><strong>Hours</strong>: Daily, 08:00 AM – 09:00 PM IST</li>
      </ul>
      <h2>Service Areas Across Maharashtra</h2>
      <p>${escapeHtml(en.serviceAreas.description)}</p>
    `
  }

  return `<div style="max-width:960px;margin:0 auto;padding:24px;font-family:'Poppins','Noto Sans Devanagari',sans-serif;color:#1e293b;background:#fcfbf9;line-height:1.6">
    ${renderNavHtml()}
    <main>${inner}</main>
    ${renderFooterHtml()}
  </div>`
}

function replaceMetaTag(html, pattern, replacement) {
  if (pattern.test(html)) return html.replace(pattern, replacement)
  return html
}

function renderRouteHtml(templateHtml, route) {
  const canonicalUrl = fullUrl(route.path)
  const ogImg = `${SITE_URL}${route.ogImage || BUSINESS_META.defaultOgImage}`
  const title = route.titleMr
  const desc = route.descriptionMr
  const jsonLd = JSON.stringify(buildJsonLdForRoute(route), null, 2)

  let out = templateHtml
  out = replaceMetaTag(out, /<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`)
  out = replaceMetaTag(
    out,
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(desc)}" />`
  )
  out = replaceMetaTag(
    out,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  )
  out = replaceMetaTag(
    out,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  )
  out = replaceMetaTag(
    out,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  )
  out = replaceMetaTag(
    out,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(desc)}" />`
  )
  out = replaceMetaTag(
    out,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeHtml(ogImg)}" />`
  )
  if ((route.ogImage || BUSINESS_META.defaultOgImage) !== BUSINESS_META.defaultOgImage) {
    out = out.replace(/^\s*<meta\s+property="og:image:(?:width|height)"\s+content="[^"]*"\s*\/?>\s*\r?\n/gim, "")
  }
  out = replaceMetaTag(
    out,
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:url" content="${escapeHtml(canonicalUrl)}" />`
  )
  out = replaceMetaTag(
    out,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  )
  out = replaceMetaTag(
    out,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(desc)}" />`
  )
  out = replaceMetaTag(
    out,
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeHtml(ogImg)}" />`
  )
  out = replaceMetaTag(
    out,
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">\n${jsonLd}\n    </script>`
  )
  out = replaceMetaTag(
    out,
    /<div\s+id="root"><\/div>/i,
    `<div id="root">${buildStaticBodyHtml(route)}</div>`
  )

  return out
}

function render404Html(templateHtml) {
  let out = templateHtml
  out = replaceMetaTag(
    out,
    /<title>[\s\S]*?<\/title>/i,
    `<title>पृष्ठ आढळले नाही | Page Not Found (404) — Shree Keshar Fabrication Works</title>`
  )
  out = replaceMetaTag(
    out,
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="noindex, nofollow, noarchive" />`
  )
  out = replaceMetaTag(
    out,
    /<meta\s+name="googlebot"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="googlebot" content="noindex, nofollow, noarchive" />`
  )
  out = replaceMetaTag(
    out,
    /<meta\s+name="bingbot"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="bingbot" content="noindex, nofollow, noarchive" />`
  )
  out = out.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/i, "")
  out = replaceMetaTag(
    out,
    /<div\s+id="root"><\/div>/i,
    `<div id="root"><div style="max-width:640px;margin:48px auto;padding:24px;font-family:'Poppins',sans-serif;text-align:center"><h1>404 — Page Not Found / पृष्ठ आढळले नाही</h1><p>Return to <a href="/">Shree Keshar Fabrication Works Home</a>.</p></div></div>`
  )
  return out
}

function writeFile(targetPath, content) {
  fs.mkdirSync(path.dirname(targetPath), { recursive: true })
  fs.writeFileSync(targetPath, content, "utf8")
}

// 1. Always refresh public/ discovery files so dev server & git stay in sync
const sitemapIndexXml = generateSitemapIndexXml()
const sitemapPagesXml = generateSitemapPagesXml()
const sitemapImagesXml = generateSitemapImagesXml()
const sitemapTxt = generateSitemapTxt()
const sitemapHtml = generateSitemapHtml()
const llmsTxt = generateLlmsTxt()
const llmsFullTxt = generateLlmsFullTxt()

const discoveryFiles = {
  "sitemap.xml": sitemapIndexXml,
  "sitemap-pages.xml": sitemapPagesXml,
  "sitemap-images.xml": sitemapImagesXml,
  "sitemap.txt": sitemapTxt,
  "sitemap.html": sitemapHtml,
  "llms.txt": llmsTxt,
  "llms-full.txt": llmsFullTxt,
}

for (const [name, content] of Object.entries(discoveryFiles)) {
  writeFile(path.join(PUBLIC_DIR, name), content)
}
console.log(`Generated public/: ${Object.keys(discoveryFiles).join(", ")}`)

// 2. If dist/ exists and not --public-only, write dist/ discovery files + pre-rendered HTML
if (!PUBLIC_ONLY && fs.existsSync(path.join(DIST_DIR, "index.html"))) {
  const templateHtml = fs.readFileSync(path.join(DIST_DIR, "index.html"), "utf8")

  for (const [name, content] of Object.entries(discoveryFiles)) {
    writeFile(path.join(DIST_DIR, name), content)
  }

  for (const route of ROUTES) {
    const html = renderRouteHtml(templateHtml, route)
    const outPath =
      route.path === "/"
        ? path.join(DIST_DIR, "index.html")
        : path.join(DIST_DIR, route.path.replace(/^\/+/, ""), "index.html")
    writeFile(outPath, html)
    console.log(`Pre-rendered ${path.relative(ROOT, outPath)}`)
  }

  writeFile(path.join(DIST_DIR, "404.html"), render404Html(templateHtml))
  console.log("Pre-rendered dist/404.html")
} else if (!PUBLIC_ONLY) {
  console.warn("dist/index.html not found — run `vite build` first to generate pre-rendered route HTML.")
}
