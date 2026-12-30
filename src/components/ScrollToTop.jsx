/**
 * @file src/components/ScrollToTop.jsx
 * @description Automatic scroll restoration and lazy-route hash navigation helper.
 */

import { useEffect } from "react"
import { useLocation } from "react-router-dom"

export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }

    const targetId = decodeURIComponent(hash.slice(1))
    const tryScroll = () => {
      const el = document.getElementById(targetId)
      if (!el) return false
      el.scrollIntoView({ behavior: "smooth" })
      return true
    }

    if (tryScroll()) return

    // Wait for lazy-loaded route chunks to mount before scrolling to the hash target
    const observer = new MutationObserver(() => {
      if (tryScroll()) observer.disconnect()
    })
    observer.observe(document.body, { childList: true, subtree: true })

    const stopTimer = setTimeout(() => observer.disconnect(), 4000)

    return () => {
      clearTimeout(stopTimer)
      observer.disconnect()
    }
  }, [pathname, hash])

  return null
}
