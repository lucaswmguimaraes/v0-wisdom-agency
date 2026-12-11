"use client"

import { useEffect, useRef } from "react"
import { Sparkles, ArrowUpRight, Scissors, MapPin, PauseCircle } from "lucide-react"

/**
 * Visual do hero: a "leitura semanal" que o cliente recebe. KPIs, receita
 * crescendo acima do investimento e a fila de decisões com status.
 * Conteúdo ilustrativo (aria-hidden). Inclina levemente com o mouse.
 */

type Pt = [number, number]

/** Curva suave (Catmull-Rom → Bézier) a partir de pontos. */
function smooth(pts: Pt[]) {
  let d = `M${pts[0][0]},${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`
  }
  return d
}

const REVENUE: Pt[] = [
  [0, 88],
  [50, 82],
  [100, 76],
  [150, 63],
  [200, 52],
  [250, 36],
  [300, 22],
]
const SPEND: Pt[] = [
  [0, 86],
  [50, 83],
  [100, 80],
  [150, 77],
  [200, 74],
  [250, 71],
  [300, 68],
]
const REV_PATH = smooth(REVENUE)
const SPEND_PATH = smooth(SPEND)

const DECISIONS = [
  { icon: MapPin, text: "Realocar 18% da verba para a praça com maior ROAS", status: "done" },
  { icon: Scissors, text: "Negativar termos sem venda em 90 dias", status: "done" },
  { icon: PauseCircle, text: "Pausar criativo com frequência acima de 4", status: "cycle" },
] as const

export function HeroPanel() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!fine || reduced) return
    let raf = 0
    function onMove(e: MouseEvent) {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el!.getBoundingClientRect()
        const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth
        const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight
        el!.style.setProperty("--hp-rx", `${(-dy * 6).toFixed(2)}deg`)
        el!.style.setProperty("--hp-ry", `${(dx * 8).toFixed(2)}deg`)
      })
    }
    window.addEventListener("mousemove", onMove, { passive: true })
    return () => {
      window.removeEventListener("mousemove", onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={ref} className="hp" aria-hidden="true">
      <div className="hp-glow" />
      <div className="hp-card">
        <div className="hp-head">
          <span className="hp-live">
            <i />
            Leitura semanal
          </span>
          <span className="hp-sub">conta ilustrativa</span>
        </div>

        <div className="hp-kpis">
          <div>
            <span className="hp-k">ROAS</span>
            <b>4,2x</b>
            <em>
              <ArrowUpRight /> 38%
            </em>
          </div>
          <div>
            <span className="hp-k">CPA</span>
            <b>−22%</b>
            <em>vs. 90 dias</em>
          </div>
          <div>
            <span className="hp-k">Receita</span>
            <b>+31%</b>
            <em>no trimestre</em>
          </div>
        </div>

        <div className="hp-chart">
          <svg viewBox="0 0 300 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="hp-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[25, 50, 75].map((y) => (
              <line key={y} x1="0" x2="300" y1={y} y2={y} className="hp-grid" />
            ))}
            <path d={`${REV_PATH} L300,100 L0,100 Z`} fill="url(#hp-fill)" className="hp-area" />
            <path d={SPEND_PATH} className="hp-spend" />
            <path d={REV_PATH} className="hp-rev" />
          </svg>
          <span className="hp-dot" />
          <div className="hp-legend">
            <span>
              <i className="is-rev" /> Receita
            </span>
            <span>
              <i className="is-spend" /> Investimento
            </span>
          </div>
        </div>

        <div className="hp-queue">
          <p className="hp-queue__title">Fila de decisões</p>
          <ul>
            {DECISIONS.map(({ icon: Icon, text, status }, i) => (
              <li key={text} style={{ animationDelay: `${600 + i * 160}ms` }}>
                <span className="hp-queue__icon">
                  <Icon />
                </span>
                <span className="hp-queue__text">{text}</span>
                {status === "done" ? (
                  <span className="hp-pill is-done">Aprovado</span>
                ) : (
                  <span className="hp-pill is-cycle">
                    <span className="a">Em análise</span>
                    <span className="b">Aprovado</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="hp-chip">
        <Sparkles />
        <span>
          IA · <b>3</b> recomendações novas
        </span>
      </div>
    </div>
  )
}
