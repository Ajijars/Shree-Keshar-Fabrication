/**
 * @file src/pages/OwnersPage.jsx
 * @description Leadership and Founders Page.
 * Spotlights the craftsmen and proprietors of Shree Keshar Fabrication Works:
 * - Prabhakar Keshav Ghogare (Founder & Master Craftsman)
 * - Harsh Prabhakar Ghogare (Co-founder, Modern Technology & Operations Lead)
 * Includes their bios, engineering experience, philosophies, and direct contact options.
 */

import PageBanner from "../components/PageBanner"
import Owners from "../components/Owners"
import { useTranslation } from "../i18n/LanguageContext"
import SEO from "../components/SEO"
import { ROUTES } from "../data/seoData"

const routeMeta = ROUTES.find((r) => r.path === "/owners")

/**
 * OwnersPage Component.
 * @returns {JSX.Element}
 */
export default function OwnersPage() {
  const { t, lang } = useTranslation()
  const isMr = lang === "mr"

  return (
    <main>

      <SEO
        title={isMr ? routeMeta.titleMr : routeMeta.titleEn}
        description={isMr ? routeMeta.descriptionMr : routeMeta.descriptionEn}
        image={routeMeta.ogImage}
        url="/owners"
      />
      <PageBanner title={t("owners.pageTitle")} subtitle={t("owners.pageSubtitle")} />
      <Owners showHeading={false} />
    </main>
  )
}
