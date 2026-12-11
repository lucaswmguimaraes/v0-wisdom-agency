"use client"

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface CarouselProps {
  /** Nome do carrossel para leitores de tela */
  label: string
  /** Modificador de largura dos itens: "services" | "cases" */
  variant: "services" | "cases"
  children: ReactNode
}

/**
 * Carrossel com scroll-snap nativo: arrastar no toque, setas nas laterais
 * (desktop) ou embaixo (mobile) e indicadores. Sem dependências.
 */
export function Carousel({ label, variant, children }: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const items = Children.toArray(children)
  const [state, setState] = useState({ canPrev: false, canNext: true, active: 0, pages: items.length })

  const measure = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const first = el.firstElementChild as HTMLElement | null
    const step = first ? first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth
    const max = el.scrollWidth - el.clientWidth
    const perView = Math.max(1, Math.round(el.clientWidth / step))
    setState({
      canPrev: el.scrollLeft > 4,
      canNext: el.scrollLeft < max - 4,
      active: Math.min(items.length - 1, Math.round(el.scrollLeft / step)),
      pages: Math.max(1, items.length - perView + 1),
    })
  }, [items.length])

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

  const scrollToIndex = (i: number) => {
    const el = trackRef.current
    const target = el?.children[i] as HTMLElement | undefined
    if (!el || !target) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    // O track é position: relative, então offsetLeft já é relativo a ele
    el.scrollTo({ left: target.offsetLeft, behavior: reduce ? "auto" : "smooth" })
  }

  const go = (dir: -1 | 1) => scrollToIndex(Math.max(0, Math.min(items.length - 1, state.active + dir)))

  const scrollable = state.canPrev || state.canNext

  return (
    <div
      className={cn("v3-carousel", `v3-carousel--${variant}`, !scrollable && "is-static")}
      role="region"
      aria-roledescription="carrossel"
      aria-label={label}
    >
      <div
        ref={trackRef}
        className="v3-carousel__track"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault()
            go(1)
          } else if (e.key === "ArrowLeft") {
            e.preventDefault()
            go(-1)
          }
        }}
      >
        {items.map((child, i) => (
          <div
            key={i}
            className="v3-carousel__item"
            role="group"
            aria-roledescription="item"
            aria-label={`${i + 1} de ${items.length}`}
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
            onClick={() => go(-1)}
            disabled={!state.canPrev}
            aria-label="Anterior"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="v3-carousel__dots" aria-hidden="true">
            {Array.from({ length: state.pages }).map((_, i) => (
              <span key={i} className={cn("v3-carousel__dot", i === Math.min(state.active, state.pages - 1) && "is-active")} />
            ))}
          </div>
          <button
            type="button"
            className="v3-carousel__btn v3-carousel__btn--next"
            onClick={() => go(1)}
            disabled={!state.canNext}
            aria-label="Próximo"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}
