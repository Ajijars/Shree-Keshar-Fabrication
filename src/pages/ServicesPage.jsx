/**
 * @file src/pages/ServicesPage.jsx
 * @description Services Overview Page for Shree Keshar Fabrication.
 * Features:
 * - Dynamic page header banner
 * - Full list of fabrication services (Chariot creation, restoration, custom gates, railings)
 * - Interactive Rath Estimator calculation tool for instant budget planning
 * - Step-by-step workflow guide explaining the fabrication process from design to delivery
 * - Service-specific FAQ accordions
 */

import PageBanner from "../components/PageBanner"
import Services from "../components/Services"
import RathEstimator from "../components/RathEstimator"
import ServiceProcess from "../components/ServiceProcess"
import FAQ from "../components/FAQ"
import { useTranslation } from "../i18n/LanguageContext"
import SEO from "../components/SEO"
import { ROUTES } from "../data/seoData"

const routeMeta = ROUTES.find((r) => r.path === "/services")

/**
 * ServicesPage Component.
 * @returns {JSX.Element}
 */
export default function ServicesPage() {
  const { t, lang } = useTranslation()
  const isMr = lang === "mr"

  return (
    <main>

      <SEO
        title={isMr ? routeMeta.titleMr : routeMeta.titleEn}
        description={isMr ? routeMeta.descriptionMr : routeMeta.descriptionEn}
        image={routeMeta.ogImage}
        url="/services"
      />
      <PageBanner title={t("services.pageTitle")} subtitle={t("services.pageSubtitle")} />
      <Services showHeading={false} />
      <RathEstimator />
      <ServiceProcess />
      <FAQ />
    </main>
  )
}
