/**
 * @file src/pages/AboutPage.jsx
 * @description About Us page presenting company history, values, and credentials.
 * Displays:
 * - Dynamic page banner with localized title and subtitle
 * - In-depth workshop background and master artisan experience (`<About>`)
 * - Value propositions and competitive differentiators (`<WhyChooseUs>`)
 * - Frequently Asked Questions (`<FAQ>`)
 * - Client reviews and testimonials (`<Testimonials>`)
 * - Geographic coverage across Maharashtra districts (`<ServiceAreas>`)
 */

import PageBanner from "../components/PageBanner"
import About from "../components/About"
import WhyChooseUs from "../components/WhyChooseUs"
import Testimonials from "../components/Testimonials"
import FAQ from "../components/FAQ"
import ServiceAreas from "../components/ServiceAreas"
import { useTranslation } from "../i18n/LanguageContext"
import SEO from "../components/SEO"
import { ROUTES } from "../data/seoData"

const routeMeta = ROUTES.find((r) => r.path === "/about")

/**
 * AboutPage Component.
 * @returns {JSX.Element}
 */
export default function AboutPage() {
  const { t, lang } = useTranslation()
  const isMr = lang === "mr"

  return (
    <main>

      <SEO
        title={isMr ? routeMeta.titleMr : routeMeta.titleEn}
        description={isMr ? routeMeta.descriptionMr : routeMeta.descriptionEn}
        image={routeMeta.ogImage}
        url="/about"
      />
      <PageBanner title={t("about.pageTitle")} subtitle={t("about.pageSubtitle")} />
      <About showHeading={false} />
      <WhyChooseUs showHeading={false} />
      <FAQ />
      <Testimonials />
      <ServiceAreas />
    </main>
  )
}
