/* eslint-disable react-refresh/only-export-components */
/**
 * @file src/i18n/LanguageContext.jsx
 * @description Internationalization (i18n) Context and Localization Hook.
 * Supports dual-language rendering (Marathi `mr` as primary, English `en` as secondary).
 * Responsibilities:
 * - Persists language preference in `localStorage` ('sk-lang').
 * - Updates DOM document title and `<meta name="description">` upon language switch.
 * - Resolves dot-notated translation keys (e.g., `t("nav.services")`).
 * - Supports token replacement interpolation (`tReplace`).
 * - Exports navigation definitions and service icon identifiers.
 */

import { createContext, useContext, useState, useEffect, useCallback } from "react"
import en from "./translations/en"
import mr from "./translations/mr"

// Translation dictionary mapping
const translations = { en, mr }

// React Context for language state
const LanguageContext = createContext(null)

/**
 * Traverses an object using a dot-delimited key path.
 * @param {Object} obj - Nested translation dictionary.
 * @param {string} path - Dot-separated path (e.g. "hero.subtitle").
 * @returns {*} The found value or undefined.
 */
function getNested(obj, path) {
  return path.split(".").reduce((acc, key) => acc?.[key], obj)
}

/**
 * Context Provider wrapping the component tree to supply translation state and helpers.
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @returns {JSX.Element}
 */
export function LanguageProvider({ children }) {

  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem("sk-lang")
    return saved === "en" || saved === "mr" ? saved : "mr"
  })

  useEffect(() => {
    localStorage.setItem("sk-lang", lang)
    document.documentElement.lang = lang === "mr" ? "mr" : "en"
  }, [lang])

  const t = useCallback(
    (key) => {
      const value = getNested(translations[lang], key)
      if (value === undefined) return key
      return value
    },
    [lang]
  )

  const tReplace = useCallback(
    (key, vars = {}) => {
      let str = String(t(key))
      Object.entries(vars).forEach(([k, v]) => {
        str = str.replaceAll(`{${k}}`, v)
      })
      return str
    },
    [t]
  )

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, tReplace }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useTranslation() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error("useTranslation must be used within LanguageProvider")
  return ctx
}

export const navRoutes = [
  { path: "/", key: "nav.home" },
  { path: "/about", key: "nav.about" },
  { path: "/services", key: "nav.services" },
  { path: "/gallery", key: "nav.gallery" },
  { path: "/owners", key: "nav.owners" },
  { path: "/contact", key: "nav.contact" },
]

export const serviceIcons = ["chariot", "wrench", "hammer", "map"]
