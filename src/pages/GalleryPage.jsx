/**
 * @file src/pages/GalleryPage.jsx
 * @description Dedicated Portfolio & Photo Gallery Page.
 * Displays completed temple chariots (raths), decorative metal gates, religious mandirs,
 * and festival yatra fabrications with category filtering and interactive modal lightbox viewing.
 */

import PageBanner from "../components/PageBanner"
import Gallery from "../components/Gallery"
import { useTranslation } from "../i18n/LanguageContext"
import SEO from "../components/SEO"
import { ROUTES } from "../data/seoData"

const routeMeta = ROUTES.find((r) => r.path === "/gallery")

/**
 * GalleryPage Component.
 * @returns {JSX.Element}
 */
export default function GalleryPage() {
  const { t, lang } = useTranslation()
  const isMr = lang === "mr"

  return (
    <main>

      <SEO
        title={isMr ? routeMeta.titleMr : routeMeta.titleEn}
        description={isMr ? routeMeta.descriptionMr : routeMeta.descriptionEn}
        image={routeMeta.ogImage}
        url="/gallery"
      />
      <PageBanner title={t("gallery.pageTitle")} subtitle={t("gallery.pageSubtitle")} />
      <Gallery showHeading={false} />
    </main>
  )
}
