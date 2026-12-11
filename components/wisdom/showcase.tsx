"use client"

import Image from "next/image"
import { useState } from "react"
import { BarChart3, ClipboardList, Layers } from "lucide-react"

type Hotspot = { x: number; y: number; title: string; desc: string }
type Screen = { label: string; src: string; w: number; h: number; spots: Hotspot[] }

const DASH_SCREENS: Screen[] = [
  {
    label: "Visão geral",
    src: "/pratica/nonno-dashboard.webp",
    w: 1400,
    h: 875,
    spots: [
      { x: 46, y: 3.5, title: "Uma aba por pergunta", desc: "Visão geral, últimos 7 dias, mês a mês, Google, Meta e leads. Cada aba responde a uma pergunta do time, sem planilha." },
      { x: 64, y: 23, title: "KPIs do mês no topo", desc: "Investimento, leads e custo por lead do período, comparados com o mês anterior." },
      { x: 50, y: 47, title: "Meta contra realizado", desc: "Barras de progresso mostram se o mês vai bater a meta de leads, orçamentos e vendas antes de ele acabar." },
      { x: 25, y: 71, title: "Insights automáticos", desc: "O painel lê os números e escreve o que mudou: o que está ganhando e o que pede atenção." },
      { x: 74, y: 86, title: "Alertas de concentração", desc: "Exemplo real: o alerta de concentração em SP levou à realocação de verba por região." },
    ],
  },
  {
    label: "Qualidade e funil",
    src: "/pratica/nonno-funil.webp",
    w: 1400,
    h: 875,
    spots: [
      { x: 50, y: 12, title: "Histórico de 12+ meses", desc: "Volume e custo lado a lado, para separar sazonalidade de problema de conta." },
      { x: 50, y: 50, title: "Qualidade do lead", desc: "Score, cobertura de dados e conversão. Mede se a mídia traz gente que compra, não só clique." },
      { x: 46, y: 86, title: "Funil comercial", desc: "Do lead ao contrato, cruzando CRM e mídia. Mostra em qual etapa o dinheiro está vazando." },
    ],
  },
]

const FORM_NOTES = {
  antes: [
    "Um formulário só para três públicos diferentes",
    "Campo de mensagem aberta, sem qualificação",
    "Lead chegava sem contexto para o comercial",
  ],
  depois: [
    "Cinco etapas curtas com barra de progresso",
    "A primeira pergunta separa família, cuidador e dúvida",
    "Respostas viram score do lead no CRM",
  ],
}

const JZ_STEPS = [
  { title: "Peça-mestre", desc: "Uma direção de arte por campanha, com produto real e oferta dentro das áreas seguras.", imgs: ["/pratica/jz-feed.webp"] },
  { title: "Um criativo, três formatos", desc: "Feed, stories e reels saem do mesmo arquivo, sem refazer à mão a cada formato.", imgs: ["/pratica/jz-feed.webp", "/pratica/jz-stories.webp"] },
  { title: "Variações de ângulo", desc: "Elenco fixo e variações por ângulo para testar no algoritmo sem repetir o mesmo anúncio.", imgs: ["/pratica/jz-rafa.webp", "/pratica/jz-feed.webp"] },
  { title: "Orgânico no calendário", desc: "Posts de conteúdo entram no mesmo fluxo de aprovação e agenda dos anúncios.", imgs: ["/pratica/jz-post-1.webp", "/pratica/jz-post-2.webp"] },
]

const TABS = [
  { id: "dash", label: "Dashboard de performance", client: "App de cuidadores", icon: BarChart3 },
  { id: "form", label: "Formulário que qualifica", client: "App de cuidadores", icon: ClipboardList },
  { id: "jz", label: "Criativos em escala", client: "E-commerce de camisas", icon: Layers },
] as const

type TabId = (typeof TABS)[number]["id"]

export function Showcase() {
  const [tab, setTab] = useState<TabId>("dash")

  return (
    <div className="pr">
      <div className="pr-tabs" role="tablist" aria-label="Entregas reais">
        {TABS.map((t) => {
          const Icon = t.icon
          const on = tab === t.id
          return (
            <button
              key={t.id}
              role="tab"
              id={`pr-tab-${t.id}`}
              aria-selected={on}
              aria-controls={`pr-panel-${t.id}`}
              className={`pr-tab ${on ? "is-on" : ""}`}
              onClick={() => setTab(t.id)}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span className="pr-tab__label">{t.label}</span>
              <span className="pr-tab__client">{t.client}</span>
            </button>
          )
        })}
      </div>

      <div className="pr-panel" role="tabpanel" id={`pr-panel-${tab}`} aria-labelledby={`pr-tab-${tab}`} key={tab}>
        {tab === "dash" && <DashPanel />}
        {tab === "form" && <FormPanel />}
        {tab === "jz" && <JerzzyPanel />}
      </div>
    </div>
  )
}

function DashPanel() {
  const [screen, setScreen] = useState(0)
  const [spot, setSpot] = useState(0)
  const s = DASH_SCREENS[screen]
  const active = s.spots[spot]

  return (
    <div className="pr-grid">
      <div className="pr-stage">
        <div className="pr-browser">
          <div className="pr-browser__bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>painel de performance · valores ocultos</span>
          </div>
          <div className="pr-shot" style={{ aspectRatio: `${s.w} / ${s.h}` }}>
            <Image src={s.src} alt={`Dashboard de performance: ${s.label}`} fill sizes="(max-width: 900px) 100vw, 760px" />
            {s.spots.map((h, i) => (
              <button
                key={h.title}
                className={`pr-spot ${i === spot ? "is-on" : ""}`}
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
                onClick={() => setSpot(i)}
                aria-label={`${i + 1}. ${h.title}`}
                aria-pressed={i === spot}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="pr-side">
        <div className="pr-seg" role="group" aria-label="Tela do painel">
          {DASH_SCREENS.map((d, i) => (
            <button
              key={d.label}
              className={i === screen ? "is-on" : ""}
              aria-pressed={i === screen}
              onClick={() => {
                setScreen(i)
                setSpot(0)
              }}
            >
              {d.label}
            </button>
          ))}
        </div>
        <ol className="pr-list">
          {s.spots.map((h, i) => (
            <li key={h.title}>
              <button className={i === spot ? "is-on" : ""} onClick={() => setSpot(i)} aria-pressed={i === spot}>
                <span className="pr-list__n">{i + 1}</span>
                <span>
                  <strong>{h.title}</strong>
                  {i === spot && <span className="pr-list__desc">{active.desc}</span>}
                </span>
              </button>
            </li>
          ))}
        </ol>
        <p className="pr-note">Clique nos pontos da tela. Valores borrados para proteger o cliente.</p>
      </div>
    </div>
  )
}

function FormPanel() {
  const [view, setView] = useState<"antes" | "depois">("depois")
  return (
    <div className="pr-grid">
      <div className="pr-stage pr-stage--form">
        <div className={`pr-form ${view === "antes" ? "is-antes" : ""}`}>
          <figure className="pr-form__item pr-form__item--antes" aria-hidden={view !== "antes"}>
            <div className="pr-browser">
              <div className="pr-browser__bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>versão anterior · 2025</span>
              </div>
              <Image src="/pratica/form-antes.webp" alt="Formulário antigo: campos de nome, WhatsApp, assunto e mensagem numa tela só" width={560} height={370} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </figure>
          <figure className="pr-form__item pr-form__item--depois" aria-hidden={view !== "depois"}>
            <div className="pr-phone">
              <Image src="/pratica/form-depois.webp" alt="Formulário novo: etapa 1 de 5, com três opções em cards e barra de progresso" width={560} height={851} sizes="280px" />
            </div>
          </figure>
        </div>
      </div>
      <div className="pr-side">
        <div className="pr-seg" role="group" aria-label="Versão do formulário">
          <button className={view === "antes" ? "is-on" : ""} aria-pressed={view === "antes"} onClick={() => setView("antes")}>
            Antes
          </button>
          <button className={view === "depois" ? "is-on" : ""} aria-pressed={view === "depois"} onClick={() => setView("depois")}>
            Depois
          </button>
        </div>
        <ul className={`pr-checks ${view === "antes" ? "is-antes" : ""}`}>
          {FORM_NOTES[view].map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <p className="pr-note">
          Mesmo site, mesma mídia. O que mudou foi o caminho do clique até a conversa com o comercial.
        </p>
      </div>
    </div>
  )
}

function JerzzyPanel() {
  const [step, setStep] = useState(0)
  const s = JZ_STEPS[step]
  return (
    <div className="pr-grid">
      <div className="pr-stage pr-stage--jz">
        <div className={`pr-jz pr-jz--${s.imgs.length}`} key={step}>
          {s.imgs.map((src, i) => (
            <div key={src + i} className="pr-jz__card" style={{ animationDelay: `${i * 90}ms` }}>
              <Image src={src} alt="" width={src.includes("stories") ? 400 : 540} height={src.includes("stories") ? 711 : 675} sizes="(max-width: 900px) 50vw, 320px" />
            </div>
          ))}
        </div>
      </div>
      <div className="pr-side">
        <ol className="pr-list pr-list--steps">
          {JZ_STEPS.map((j, i) => (
            <li key={j.title}>
              <button className={i === step ? "is-on" : ""} onClick={() => setStep(i)} aria-pressed={i === step}>
                <span className="pr-list__n">{i + 1}</span>
                <span>
                  <strong>{j.title}</strong>
                  {i === step && <span className="pr-list__desc">{j.desc}</span>}
                </span>
              </button>
            </li>
          ))}
        </ol>
        <p className="pr-note">Peças reais da campanha e do feed. Clique nas etapas.</p>
      </div>
    </div>
  )
}
