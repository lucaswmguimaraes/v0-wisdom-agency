"use client"

import { useEffect } from "react"

/**
 * Uma única ilha client para os efeitos da página:
 * - [data-reveal]: entra suave ao aparecer no viewport (classe .is-in)
 * - .wa-spot: brilho que segue o ponteiro (CSS vars --mx/--my)
 * O <html> recebe .js-reveal via script inline no layout; sem JS, tudo aparece normal.
 */
export function Enhancements() {
  useEffect(() => {
    const root = document.documentElement
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))

    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"))
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("is-in")
              io.unobserve(e.target)
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
      )
      items.forEach((el) => io.observe(el))
      // rede de segurança: nada fica invisível se o observer falhar
      const t = window.setTimeout(() => items.forEach((el) => el.classList.add("is-in")), 4000)
      root.classList.add("js-reveal-ready")
      return () => {
        io.disconnect()
        window.clearTimeout(t)
      }
    }
  }, [])

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    if (!canHover) return
    function onMove(e: PointerEvent) {
      const card = (e.target as HTMLElement | null)?.closest<HTMLElement>(".wa-spot")
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty("--mx", `${e.clientX - r.left}px`)
      card.style.setProperty("--my", `${e.clientY - r.top}px`)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [])

  return null
}
