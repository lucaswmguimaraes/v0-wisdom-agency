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

  // Títulos entram palavra a palavra e números contam até o valor quando aparecem na tela.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced || !("IntersectionObserver" in window)) return

    const heads = Array.from(document.querySelectorAll<HTMLElement>("main .v3-h2:not(.is-split)"))
    heads.forEach((h) => {
      let i = 0
      const walk = (node: Node) => {
        Array.from(node.childNodes).forEach((child) => {
          if (child.nodeType === Node.TEXT_NODE) {
            const parts = (child.textContent ?? "").split(/(\s+)/)
            const frag = document.createDocumentFragment()
            parts.forEach((part) => {
              if (!part) return
              if (/^\s+$/.test(part)) {
                frag.appendChild(document.createTextNode(part))
                return
              }
              const outer = document.createElement("span")
              outer.className = "sw"
              const inner = document.createElement("span")
              inner.className = "sw__i"
              inner.style.setProperty("--i", String(i++))
              inner.textContent = part
              outer.appendChild(inner)
              frag.appendChild(outer)
            })
            child.replaceWith(frag)
          } else if (child.nodeType === Node.ELEMENT_NODE && (child as Element).tagName !== "BR") {
            walk(child)
          }
        })
      }
      walk(h)
      h.classList.add("is-split")
    })

    const nums = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".v3-proof dt, .v3-founder__facts dt, .v3-build__stat, .v3-case__metrics dt",
      ),
    ).filter((el) => el.childElementCount === 0 && /\d/.test(el.textContent ?? ""))

    const targets = new Map<HTMLElement, { pre: string; val: number; dec: number; post: string }>()
    nums.forEach((el) => {
      const m = (el.textContent ?? "").match(/^([^\d]*)(\d+(?:,\d+)?)([\s\S]*)$/)
      if (!m) return
      const dec = m[2].includes(",") ? m[2].split(",")[1].length : 0
      const val = parseFloat(m[2].replace(",", "."))
      targets.set(el, { pre: m[1], val, dec, post: m[3] })
      el.style.fontVariantNumeric = "tabular-nums"
      el.textContent = `${m[1]}${(0).toFixed(dec).replace(".", ",")}${m[3]}`
    })

    const count = (el: HTMLElement) => {
      const t = targets.get(el)
      if (!t) return
      targets.delete(el)
      const start = performance.now()
      const dur = 1400
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / dur)
        const e = 1 - Math.pow(2, -10 * p)
        const v = p === 1 ? t.val : t.val * e
        el.textContent = `${t.pre}${v.toFixed(t.dec).replace(".", ",")}${t.post}`
        if (p < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          const el = e.target as HTMLElement
          if (el.classList.contains("is-split")) el.classList.add("is-in")
          else count(el)
          io.unobserve(el)
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.15 },
    )
    heads.forEach((h) => io.observe(h))
    targets.forEach((_, el) => io.observe(el))
    return () => {
      io.disconnect()
      targets.forEach((v, el) => {
        el.textContent = `${v.pre}${v.val.toFixed(v.dec).replace(".", ",")}${v.post}`
      })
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
