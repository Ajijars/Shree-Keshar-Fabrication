/**
 * @file src/pages/HomePage.jsx
 * @description Main Landing Page for Shree Keshar Fabrication Works.
 * Orchestrates the homepage experience by assembling key showcase components:
 * - SEO meta tags for search indexation and social sharing
 * - Hero banner with background imagery and primary CTAs
 * - TrustTicker displaying key trust metrics (years in service, raths built, etc.)
 * - HomeIntro summarizing workshop heritage and craft dedication
 * - HomeServicesPreview showcasing primary fabrication offerings
 * - HomeEstimatorTeaser inviting users to try the interactive Rath Estimator tool
 * - HomeHighlights highlighting craftsmanship strengths and quality assurance
 * - Testimonials from satisfied temple trustees and mandal heads
 * - HomeCTA encouraging direct customer calls or quotation requests
 */

import Hero from "../components/Hero"
import TrustTicker from "../components/TrustTicker"
import HomeIntro from "../components/HomeIntro"
import HomeServicesPreview from "../components/HomeServicesPreview"
import HomeEstimatorTeaser from "../components/HomeEstimatorTeaser"
import HomeHighlights from "../components/HomeHighlights"
import Testimonials from "../components/Testimonials"
import HomeCTA from "../components/HomeCTA"
import SEO from "../components/SEO"
import { useTranslation } from "../i18n/LanguageContext"
import { ROUTES } from "../data/seoData"

const routeMeta = ROUTES.find((r) => r.path === "/")

/**
 * HomePage Component.
 * @returns {JSX.Element}
 */
export default function HomePage() {
  const { lang } = useTranslation()
  const isMr = lang === "mr"

  return (
    <main>

      <SEO
        title={isMr ? routeMeta.titleMr : routeMeta.titleEn}
        description={isMr ? routeMeta.descriptionMr : routeMeta.descriptionEn}
        image={routeMeta.ogImage}
        url="/"
      />
      <Hero />
      <TrustTicker />
      <HomeIntro />
      <HomeServicesPreview />
      <HomeEstimatorTeaser />
      <HomeHighlights />
      <Testimonials />
      <HomeCTA />
    </main>
  )
}

