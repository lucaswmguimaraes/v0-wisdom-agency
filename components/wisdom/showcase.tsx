"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { BarChart3, ClipboardList, Clapperboard, Layers } from "lucide-react"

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
    "Emojis no lugar de ícones",
    "Uma barra de progresso contínua, sem marcos",
    "Botão Continuar em todas as etapas",
  ],
  depois: [
    "Ícones próprios e progresso dividido por etapa",
    "Avança sozinho quando a pessoa escolhe a opção",
    "Selo de atendimento por região e resumo antes dos dados de contato",
  ],
}

const STUDIO_STEPS = [
  { title: "Calendário do mês", desc: "Cada dia já nasce com camisa, pilar editorial e status: a gerar, para aprovar ou publicado.", src: "/pratica/studio-calendario.webp", w: 1080, h: 637 },
  { title: "Pauta do dia", desc: "Gancho, cena de referência e personagens definidos antes de gerar qualquer imagem.", src: "/pratica/studio-pauta.webp", w: 1110, h: 415 },
  { title: "Post e stories gerados", desc: "A IA gera o post de feed e uma sequência de stories com produto, preço e enquete, no padrão da marca.", src: "/pratica/studio-pedido.webp", w: 1110, h: 637 },
  { title: "Aprovar e publicar", desc: "Uma pessoa revisa, ajusta a legenda e aprova. O Studio publica ou agenda direto no Instagram.", src: "/pratica/studio-aprovar.webp", w: 1110, h: 637 },
]

const VIDEO_STEPS = [
  { title: "Roteiro a partir de um case real", desc: "Agentes de conteúdo escrevem o roteiro com base em um aprendizado de cliente, só com percentuais e sem nomes." },
  { title: "Voz clonada", desc: "A narração é a voz do Lucas, clonada por IA, com revisão de pronúncia antes de gerar." },
  { title: "Trilha e efeitos gerados por IA", desc: "Música e efeitos sonoros criados sob medida para o ritmo do roteiro." },
  { title: "Animação em código e QA automático", desc: "Cenas animadas no kit visual da marca e checagem automática de volume, margens e legendas em cada formato." },
]

const TABS = [
  {
    id: "dash",
    label: "Dashboard de performance",
    pillars: ["Mídia paga", "GA4", "CRM", "Vendas"],
    icon: BarChart3,
    value:
      "Você abre um link e vê, num lugar só, quanto investiu, de onde vieram os clientes, quais anúncios funcionam melhor e quanto virou venda. Sem pedir relatório e sem juntar planilha.",
  },
  {
    id: "form",
    label: "Formulário que qualifica",
    pillars: ["CRO", "Landing page"],
    icon: ClipboardList,
    value:
      "Menos gente desiste no meio do pedido de orçamento, e o seu comercial recebe cada contato já sabendo o que a pessoa precisa, onde e com que urgência.",
  },
  {
    id: "jz",
    label: "Sistema de criativos",
    pillars: ["Social media", "Imagem com IA"],
    icon: Layers,
    value:
      "Um aplicativo na palma da mão: o empresário vê o calendário do mês, gera a imagem do post com IA, aprova e agenda no Instagram em poucos toques, sem depender de designer a cada publicação.",
  },
  {
    id: "video",
    label: "Vídeo feito com IA",
    pillars: ["Vídeo com IA", "Conteúdo"],
    icon: Clapperboard,
    value:
      "Vídeos para anúncios e redes sem câmera, estúdio ou edição manual: do roteiro ao arquivo pronto em todos os formatos, com a voz da sua marca.",
  },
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
              <span className="pr-tab__head">
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="pr-tab__label">{t.label}</span>
              </span>
              <span className="pr-tab__pillars">
                {t.pillars.map((p) => (
                  <span key={p}>{p}</span>
                ))}
              </span>
            </button>
          )
        })}
      </div>

      <div className="pr-panel" role="tabpanel" id={`pr-panel-${tab}`} aria-labelledby={`pr-tab-${tab}`} key={tab}>
        <div className="pr-value">
          <span className="pr-value__label">Na prática, para o seu negócio</span>
          <p>{TABS.find((t) => t.id === tab)?.value}</p>
        </div>
        {tab === "dash" && <DashPanel />}
        {tab === "form" && <FormPanel />}
        {tab === "jz" && <StudioPanel />}
        {tab === "video" && <VideoPanel />}
      </div>
    </div>
  )
}

function Context({ children }: { children: React.ReactNode }) {
  return <p className="pr-context">{children}</p>
}

function DashPanel() {
  const [screen, setScreen] = useState(0)
  const [spot, setSpot] = useState(0)
  const s = DASH_SCREENS[screen]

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
        <Context>App de cuidadores · mídia, GA4 e CRM num painel só</Context>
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
        <StepList items={s.spots} active={spot} onPick={setSpot} />
        <p className="pr-note">Clique nos pontos da tela. Valores borrados para proteger o cliente.</p>
      </div>
    </div>
  )
}

function FormPanel() {
  const [view, setView] = useState<"antes" | "depois">("depois")
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (view === "depois") {
      v.currentTime = 0
      v.play().catch(() => {})
    } else {
      v.pause()
    }
  }, [view])

  return (
    <div className="pr-grid">
      <div className="pr-stage pr-stage--center">
        <div className={`pr-form ${view === "antes" ? "is-antes" : ""}`}>
          <figure className="pr-form__item pr-form__item--antes" aria-hidden={view !== "antes"}>
            <div className="pr-phone">
              <Image
                src="/pratica/form-antes.webp"
                alt="Primeira versão do formulário em etapas, com emojis e barra de progresso contínua"
                width={430}
                height={860}
                sizes="260px"
              />
            </div>
            <figcaption>1ª versão · abril de 2026</figcaption>
          </figure>
          <figure className="pr-form__item pr-form__item--depois" aria-hidden={view !== "depois"}>
            <div className="pr-phone">
              <video
                ref={videoRef}
                src="/pratica/form-navegacao.mp4"
                poster="/pratica/form-navegacao-poster.webp"
                muted
                loop
                playsInline
                autoPlay
                preload="metadata"
                aria-label="Navegação pelo formulário atual, da etapa 1 até a etapa 5"
              />
            </div>
            <figcaption>Versão atual · etapas 1 a 5</figcaption>
          </figure>
        </div>
      </div>
      <div className="pr-side">
        <Context>App de cuidadores · formulário de orçamento</Context>
        <div className="pr-seg" role="group" aria-label="Versão do formulário">
          <button className={view === "antes" ? "is-on" : ""} aria-pressed={view === "antes"} onClick={() => setView("antes")}>
            Antes
          </button>
          <button className={view === "depois" ? "is-on" : ""} aria-pressed={view === "depois"} onClick={() => setView("depois")}>
            Depois
          </button>
        </div>
        <ul className={`pr-checks ${view === "antes" ? "is-antes" : ""}`} key={view}>
          {FORM_NOTES[view].map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <p className="pr-note">Mesma mídia, mesmo público. O que mudou foi o caminho do clique até o comercial.</p>
      </div>
    </div>
  )
}

function StudioPanel() {
  const [step, setStep] = useState(0)
  const s = STUDIO_STEPS[step]
  return (
    <div className="pr-grid">
      <div className="pr-stage">
        <div className="pr-browser">
          <div className="pr-browser__bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>studio de conteúdo · e-commerce de camisas</span>
          </div>
          <div className="pr-shot pr-shot--studio" key={step}>
            <Image src={s.src} alt={`Studio de conteúdo: ${s.title}`} width={s.w} height={s.h} sizes="(max-width: 900px) 100vw, 760px" />
          </div>
        </div>
      </div>
      <div className="pr-side">
        <Context>E-commerce de camisas · do calendário ao post publicado</Context>
        <StepList items={STUDIO_STEPS} active={step} onPick={setStep} />
        <p className="pr-note">Telas reais da ferramenta em uso. Clique nas etapas.</p>
      </div>
    </div>
  )
}

function VideoPanel() {
  const [step, setStep] = useState(0)
  return (
    <div className="pr-grid">
      <div className="pr-stage pr-stage--center">
        <figure className="pr-video">
          <div className="pr-phone">
            <video
              src="/pratica/wisdom-video-ia.mp4"
              poster="/pratica/wisdom-video-ia-poster.webp"
              controls
              playsInline
              preload="none"
              aria-label="Vídeo da Wisdom feito com IA: os leads subiram, as vendas não"
            />
          </div>
          <figcaption>Reels da Wisdom · ouça com som</figcaption>
        </figure>
      </div>
      <div className="pr-side">
        <Context>Wisdom · vídeo de 33 s para Reels e LinkedIn</Context>
        <StepList items={VIDEO_STEPS} active={step} onPick={setStep} />
        <p className="pr-note">Sem câmera, sem estúdio. O mesmo processo serve para anúncios em vários formatos.</p>
      </div>
    </div>
  )
}

function StepList({
  items,
  active,
  onPick,
}: {
  items: { title: string; desc: string }[]
  active: number
  onPick: (i: number) => void
}) {
  return (
    <ol className="pr-list">
      {items.map((h, i) => (
        <li key={h.title}>
          <button className={i === active ? "is-on" : ""} onClick={() => onPick(i)} aria-pressed={i === active}>
            <span className="pr-list__n">{i + 1}</span>
            <span>
              <strong>{h.title}</strong>
              {i === active && <span className="pr-list__desc">{h.desc}</span>}
            </span>
          </button>
        </li>
      ))}
    </ol>
  )
}
