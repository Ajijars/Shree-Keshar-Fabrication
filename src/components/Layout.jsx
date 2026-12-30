/**
 * @file src/components/Layout.jsx
 * @description Master public layout shell with skip navigation, header, footer, and utilities.
 */

import { Suspense } from "react"
import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"
import Footer from "./Footer"
import WhatsAppFloat from "./WhatsAppFloat"
import ScrollToTop from "./ScrollToTop"
import ScrollProgressBar from "./ScrollProgressBar"
import BackToTopButton from "./BackToTopButton"
import MobileQuickBar from "./MobileQuickBar"
import { useScrollReveal } from "../hooks/useScrollReveal"

export default function Layout() {
  useScrollReveal()

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-[#5c1d18] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>
      <ScrollProgressBar />
      <ScrollToTop />
      <Navbar />
      <div id="main-content" tabIndex={-1} className="outline-none">
        <Suspense
          fallback={
            <div
              role="status"
              aria-live="polite"
              className="flex min-h-[60vh] items-center justify-center bg-[#faf7f2] px-4 py-24 text-sm font-medium text-[#6f6459]"
            >
              Loading…
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </div>
      <Footer />
      <WhatsAppFloat />
      <BackToTopButton />
      <MobileQuickBar />
    </>
  )
}
