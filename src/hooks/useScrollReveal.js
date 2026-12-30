/**
 * @file src/hooks/useScrollReveal.js
 * @description Custom React hook leveraging IntersectionObserver and MutationObserver.
 * Observes `.reveal-on-scroll`, `.reveal-from-left`, `.reveal-from-right`, and `.reveal-zoom`
 * elements across both eager and lazy-loaded (`React.lazy`) routes.
 */

import { useEffect } from "react"
import { useLocation } from "react-router-dom"

const REVEAL_SELECTOR =
  ".reveal-on-scroll:not(.is-revealed), .reveal-from-left:not(.is-revealed), .reveal-from-right:not(.is-revealed), .reveal-zoom:not(.is-revealed)"

export function useScrollReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (!("IntersectionObserver" in window) || prefersReducedMotion) {
      document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
        el.classList.add("is-revealed")
      })
      return
    }

    const observed = new WeakSet()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed")
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -24px 0px",
      }
    )

    const observePending = () => {
      document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
        if (!observed.has(el)) {
          observed.add(el)
          observer.observe(el)
        }
      })
    }

    observePending()

    const rootTarget = document.getElementById("main-content") || document.body
    const mutationObserver = new MutationObserver(() => {
      observePending()
    })
    mutationObserver.observe(rootTarget, { childList: true, subtree: true })

    return () => {
      mutationObserver.disconnect()
      observer.disconnect()
    }
  }, [pathname])
}
