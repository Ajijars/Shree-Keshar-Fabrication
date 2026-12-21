/**
 * @file src/components/Navbar.jsx
 * @description Primary desktop and mobile navigation header.
 */

import { useState, useEffect } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { Menu, X, Phone, MapPin } from "lucide-react"
import { useTranslation, navRoutes } from "../i18n/LanguageContext"
import LanguageSwitcher from "./LanguageSwitcher"
import { useAdminData } from "../admin/AdminContext"
import { siteData } from "../data/siteData"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const { t, lang } = useTranslation()
  const adminData = useAdminData()
  const phone = adminData.contact?.phone || adminData.contact?.phone1 || siteData.contact.phone
  const isMr = lang === "mr"

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  const linkClass = ({ isActive }) =>
    `relative px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "text-[#5c1d18] font-semibold after:absolute after:inset-x-3 after:bottom-0 after:h-[2px] after:bg-[#5c1d18]"
        : "text-[#4a4139] hover:text-[#1f1916]"
    }`

  const mobileLinkClass = ({ isActive }) =>
    `block rounded-md px-3.5 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? "bg-[#f3eee4] text-[#5c1d18] font-semibold"
        : "text-[#3a322c] hover:bg-[#faf7f2]"
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled
          ? "border-b border-[#e2d7c5] bg-white/98 shadow-[0_2px_12px_rgba(31,25,22,0.06)] backdrop-blur-md"
          : "border-b border-[#e2d7c5]/80 bg-[#faf7f2]/95 backdrop-blur-md"
      }`}
    >
      <nav
        aria-label={isMr ? "मुख्य नेव्हिगेशन" : "Primary navigation"}
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
      >
        <Link to="/" className="group flex items-center gap-3">
          <img
            src="/images/logo.png"
            alt={t("business.name")}
            className="h-10 w-10 rounded-full border border-[#c9a76a] bg-white object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none"
              if (e.currentTarget.nextSibling) e.currentTarget.nextSibling.style.display = "flex"
            }}
          />
          <div className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#c9a76a] bg-[#2b1e1a]">
            <span className="font-display text-sm font-bold text-[#d1a34b]">SK</span>
          </div>
          <div className="leading-tight">
            <p className="font-display text-base font-bold text-[#1f1916] group-hover:text-[#5c1d18] transition-colors">
              {t("business.shortName")}
            </p>
            <p className="font-devanagari text-[11px] font-medium uppercase tracking-wider text-[#825816]">
              {t("business.tagline")}
            </p>
          </div>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navRoutes.map((link) => (
            <li key={link.path}>
              <NavLink to={link.path} end={link.path === "/"} className={linkClass}>
                {t(link.key)}
              </NavLink>
            </li>
          ))}
          <li className="ml-3">
            <LanguageSwitcher />
          </li>
          <li className="ml-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#5c1d18] px-4 py-2 text-sm font-semibold text-[#faf7f2] transition-colors hover:bg-[#471511]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{t("nav.getQuote")}</span>
            </Link>
          </li>
        </ul>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher compact />
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-[#d6c9b4] bg-white text-[#1f1916] transition-colors hover:bg-[#f3eee4]"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
          >
            {open ? <X className="h-5 w-5 text-[#5c1d18]" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#e2d7c5] bg-white px-5 py-4 shadow-lg lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navRoutes.map((link) => (
              <li key={link.path}>
                <NavLink to={link.path} end={link.path === "/"} className={mobileLinkClass}>
                  {t(link.key)}
                </NavLink>
              </li>
            ))}

            <li className="pt-3">
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 rounded-md bg-[#5c1d18] px-5 py-3 text-center text-sm font-semibold text-[#faf7f2] transition-colors hover:bg-[#471511]"
              >
                <Phone className="h-4 w-4" />
                <span>{t("nav.getQuote")}</span>
              </Link>
            </li>

            <li className="mt-3 rounded-md border border-[#e2d7c5] bg-[#faf7f2] p-3 text-center">
              <p className="font-devanagari text-xs font-semibold text-[#1f1916]">
                {t("business.name")}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-[#5c1d18]">
                <a
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{phone}</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{isMr ? "स्थान व नकाशा" : "Location & Map"}</span>
                </Link>
              </div>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
