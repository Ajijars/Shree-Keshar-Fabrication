/**
 * @file src/components/ScrollProgressBar.jsx
 * @description Minimal top reading progress bar synced with scroll position.
 */

import { useState, useEffect } from "react"

export default function ScrollProgressBar() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    let ticking = false

    const updateScrollProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0)
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollProgress)
        ticking = true
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    updateScrollProgress()

    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div aria-hidden="true" className="fixed left-0 top-0 z-[60] h-[2px] w-full pointer-events-none">
      <div
        className="h-full bg-[#b47b21] transition-all duration-75 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  )
}
