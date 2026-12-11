"use client"

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface CarouselProps {
  /** Nome do carrossel para leitores de tela */
  label: string
  /** Modificador de largura dos itens: "services" | "cases" */
  variant: "services" | "cases"
  /** Intervalo do avanço automático, em ms. 0 desliga. */
  autoplayMs?: number
  children: ReactNode
}

/**
 * Carrossel com scroll-snap nativo (arrastar no toque), setas com loop
 * (do último volta ao primeiro e vice-versa), avanço automático que pausa
 * quando o usuário interage, e destaque no card ativo (.is-active).
 */
export function Carousel({ label, variant, autoplayMs = 6000, children }: CarouselProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const items = Children.toArray(children)
  const count = items.length
  const [scrollable, setScrollable] = useState(true)
  const [active, setActive] = useState(0)
  const [pages, setPages] = useState(count)
  const pausedUntil = useRef(0)
  const hovering = useRef(false)
  const inView = useRef(false)
  const programmatic = useRef(false)

  const step = useCallback(() => {
    const el = trackRef.current
    const first = el?.firstElementChild as HTMLElement | null
    if (!el || !first) return 1
    return first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0")
  }, [])

  const measure = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const s = step()
    const max = el.scrollWidth - el.clientWidth
    const perView = Math.max(1, Math.round(el.clientWidth / s))
    setScrollable(max > 4)
    setPages(Math.max(1, count - perView + 1))
    if (!programmatic.current) {
      // no fim da trilha, o ativo é o último card visível que dá para alcançar
      const idx = el.scrollLeft >= max - 4 ? count - perView : Math.round(el.scrollLeft / s)
      setActive(Math.max(0, Math.min(count - 1, idx)))
    }
  }, [count, step])

  const scrollToIndex = useCallback(
    (i: number) => {
      const el = trackRef.current
      const target = el?.children[i] as HTMLElement | undefined
      if (!el || !target) return
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      setActive(i)
      programmatic.current = true
      // O track é position: relative, então offsetLeft já é relativo a ele
      el.scrollTo({ left: target.offsetLeft, behavior: reduce ? "auto" : "smooth" })
      window.setTimeout(() => (programmatic.current = false), 600)
    },
    [],
  )

  const atEnd = () => {
    const el = trackRef.current
    return !el || el.scrollLeft >= el.scrollWidth - el.clientWidth - 4
  }

  const go = useCallback(
    (dir: -1 | 1) => {
      const el = trackRef.current
      if (!el) return
      const perView = Math.max(1, Math.round(el.clientWidth / step()))
      const lastStart = Math.max(0, count - perView)
      // posição real da trilha (o card ativo pode ter sido escolhido por clique)
      const cur = programmatic.current ? active : Math.min(lastStart, Math.round(el.scrollLeft / step()))
      let next = cur + dir
      if (dir === 1 && (atEnd() || next > lastStart)) next = 0 // loop para o início
      if (dir === -1 && next < 0) next = lastStart // loop para o fim
      scrollToIndex(next)
    },
    [active, count, scrollToIndex, step],
  )

  const pause = (ms = 12000) => {
    pausedUntil.current = Date.now() + ms
  }

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    measure()
    el.addEventListener("scroll", measure, { passive: true })
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => {
      el.removeEventListener("scroll", measure)
      ro.disconnect()
    }
  }, [measure])

  // Avanço automático: só com o carrossel na tela, sem hover, sem interação recente
  useEffect(() => {
    const root = rootRef.current
    if (!root || !autoplayMs || !scrollable) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const io = new IntersectionObserver(([e]) => (inView.current = e.isIntersecting), { threshold: 0.4 })
    io.observe(root)
    const t = window.setInterval(() => {
      if (!inView.current || hovering.current || document.hidden || Date.now() < pausedUntil.current) return
      go(1)
    }, autoplayMs)
    return () => {
      io.disconnect()
      window.clearInterval(t)
    }
  }, [autoplayMs, scrollable, go])

  return (
    <div
      ref={rootRef}
      className={cn("v3-carousel", `v3-carousel--${variant}`, !scrollable && "is-static")}
      role="region"
      aria-roledescription="carrossel"
      aria-label={label}
      onMouseEnter={() => (hovering.current = true)}
      onMouseLeave={() => (hovering.current = false)}
      onTouchStart={() => pause()}
      onFocusCapture={() => pause()}
    >
      <div
        ref={trackRef}
        className="v3-carousel__track"
        tabIndex={0}
        onWheel={() => pause()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault()
            pause()
            go(1)
          } else if (e.key === "ArrowLeft") {
            e.preventDefault()
            pause()
            go(-1)
          }
        }}
      >
        {items.map((child, i) => (
          <div
            key={i}
            className={cn("v3-carousel__item", scrollable && i === active && "is-active")}
            role="group"
            aria-roledescription="item"
            aria-label={`${i + 1} de ${count}`}
            onClick={() => scrollable && setActive(i)}
          >
            {child}
          </div>
        ))}
      </div>

      {scrollable && (
        <div className="v3-carousel__nav">
          <button
            type="button"
            className="v3-carousel__btn v3-carousel__btn--prev"
            onClick={() => {
              pause()
              go(-1)
            }}
            aria-label="Anterior"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="v3-carousel__dots">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                type="button"
                className={cn("v3-carousel__dot", i === Math.min(active, pages - 1) && "is-active")}
                aria-label={`Ir para o item ${i + 1}`}
                onClick={() => {
                  pause()
                  scrollToIndex(i)
                }}
              />
            ))}
          </div>
          <button
            type="button"
            className="v3-carousel__btn v3-carousel__btn--next"
            onClick={() => {
              pause()
              go(1)
            }}
            aria-label="Próximo"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}
