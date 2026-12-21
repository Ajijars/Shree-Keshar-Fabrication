/**
 * @file src/components/LanguageSwitcher.jsx
 * @description Compact bilingual toggle between Marathi ('mr') and English ('en').
 */

import { useTranslation } from "../i18n/LanguageContext"

export default function LanguageSwitcher({ compact = false }) {
  const { lang, setLang, t } = useTranslation()

  return (
    <div
      className="inline-flex items-center rounded-md border border-[#d6c9b4] bg-[#faf7f2] p-0.5"
      role="group"
      aria-label={t("lang.switch")}
    >
      {["mr", "en"].map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`rounded-sm transition-colors font-semibold ${
            compact ? "px-2 py-1 text-[11px]" : "px-2.5 py-1 text-xs"
          } ${
            lang === code
              ? "bg-[#1f1916] text-[#faf7f2]"
              : "text-[#5a4f45] hover:text-[#1f1916]"
          }`}
        >
          {code === "mr" ? "मराठी" : "EN"}
        </button>
      ))}
    </div>
  )
}
