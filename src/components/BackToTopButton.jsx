/**
 * @file src/components/BackToTopButton.jsx
 * @description Subtle scroll-to-top button visible after scrolling down.
 */

import { useState, useEffect } from "react"
import { ArrowUp } from "lucide-react"

export default function BackToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 450)
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className={`no-print fixed bottom-20 right-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[#d6c9b4] bg-white text-[#1f1916] shadow-md transition-all duration-200 hover:border-[#9a6518] hover:text-[#5c1d18] sm:bottom-6 sm:right-48 ${
        visible ? "translate-y-0 opacity-100 pointer-events-auto" : "translate-y-4 opacity-0 pointer-events-none"
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  )
}
