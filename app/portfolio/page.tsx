"use client"

import { useRef, useState } from "react"
import { ChevronLeft, Target, Bot, Layers, Check } from "lucide-react"
import { Header } from "@/components/wisdom/header"
import { Footer } from "@/components/wisdom/footer"
import { ContactForm } from "@/components/wisdom/contact-form"
import { WhatsAppCta, EmailCta } from "@/components/wisdom/contact-cta"
import { ctaLabels } from "@/lib/site-config"

/* ── Data ── */

const CASES = [
  {
    id: "healthtech-leads",
    client: "App de cuidadores",
    tag: "Healthtech · Google Ads + Meta Ads",
    headline: "Healthtech: +329% de leads qualificados com -65% no CPL.",
    desc: "Reestruturação completa de campanhas com foco em qualificação mobile-first. Novo formulário multi-step aumentou de 34,8% para 60,8% a taxa de leads que viraram orçamentos. Verba 150% maior mantendo o CPL sob controle.",
    metrics: [["+329%", "Leads"], ["−65%", "CPL"], ["60,8%", "Taxa de orçamento"]],
    coverClass: "wa-case-cover-1",
    sparkline: "M0 78 L50 68 L100 60 L150 44 L200 28 L250 14 L300 5",
    gradId: "pg1",
    briefing: "Startup de cuidadores para idosos com campanhas no piloto automático. Alta taxa de leads desqualificados chegando ao time comercial — cuidadores se candidatando pelo mesmo formulário dos familiares. CPL alto, tracking incompleto e escala travada.",
    actions: [
      "Separamos os fluxos: novo formulário mobile-first para captação de famílias buscando cuidadores, com 5 etapas de qualificação e lead score calculado antes do envio.",
      "Implementamos tracking end-to-end via GTM e CAPI com Smart Bidding baseado em valor de conversão — cada lead passou a ter peso diferente para o algoritmo do Google e Meta.",
      "Reestruturamos campanhas segmentando por estado e cobertura de cidade, eliminando gasto em regiões fora de operação.",
    ],
    result: "Em 90 dias: taxa de leads que viraram orçamentos subiu de 34,8% para 60,8%. Taxa de cuidadores se candidatando caiu de 19,2% para 11,2% — o formulário passou a filtrar na origem. Verba 150% maior sem incremento de CPL.",
  },
  {
    id: "edtech-receita",
    client: "Plataforma de concursos",
    tag: "Edtech · Google + Meta + CRM",
    headline: "Plataforma de concursos: +85% de receita com -13% no CPA.",
    desc: "Oferta estruturada de ponta a ponta — da campanha ao lifecycle. Paid search e Meta integrados com CRM e ativação de base, levando o app a 28,1% de market share no segmento de educação para concursos.",
    metrics: [["+85%", "Receita"], ["−13%", "CPA"], ["28,1%", "Market share"]],
    coverClass: "wa-case-cover-2",
    sparkline: "M0 80 L50 72 L100 58 L150 38 L200 22 L250 12 L300 5",
    gradId: "pg2",
    briefing: "Plataforma de estudos para concursos públicos com crescimento estagnado. Campanhas rodando de forma isolada — sem conexão entre oferta, criativo e o que acontecia depois do clique. Necessidade de resultado expressivo em janela curta.",
    actions: [
      "Construímos uma oferta consistente e atraente que casava com o momento do usuário em cada etapa do funil — da descoberta até a reativação de base inativa.",
      "Integramos paid search, Meta e campanhas de app com a operação de CRM: lifecycle de email acionado por comportamento de campanha, scoring de leads e régua de ativação.",
      "Implementamos atribuição fim-a-fim para visibilidade real de qual canal e qual mensagem gerava receita — não apenas cliques.",
    ],
    result: "+85% de crescimento de receita YoY com -13% no CPA. O app chegou a 28,1% de market share no segmento educacional. O modelo de oferta e lifecycle se tornou o padrão da operação.",
  },
  {
    id: "educacao-lancamentos",
    client: "Instituição de ensino",
    tag: "Educação superior · Google + Meta + Organic",
    headline: "Recorde de captação no lançamento de 3 pós-graduações, com paid, orgânico e comercial no mesmo funil.",
    desc: "Coordenação de aquisição no lançamento simultâneo de 3 novos cursos de pós-graduação. Números recordes de captação com integração entre mídia paga, tráfego orgânico e operação comercial — todos medindo e otimizando pelo mesmo funil.",
    metrics: [["3", "Cursos simultâneos"], ["Recorde", "Captação da instituição"], ["1 funil", "Paid, orgânico e comercial"]],
    coverClass: "wa-case-cover-3",
    sparkline: "M0 78 L60 68 L110 55 L160 36 L210 20 L260 10 L300 4",
    gradId: "pg3",
    briefing: "Instituição de ensino com operação de marketing e comercial historicamente desconectadas. Lançamento de 3 novos cursos de pós-graduação exigia escala rápida, com times e canais diferentes puxando para direções distintas.",
    actions: [
      "Centralizamos a estratégia de aquisição: paid search, Meta e conteúdo orgânico passaram a trabalhar com o mesmo funil, o mesmo lead scoring e os mesmos critérios de qualificação.",
      "Estruturamos os lançamentos dos 3 cursos com campanhas dedicadas por segmento de público, evitando canibalização e garantindo volume em cada frente simultaneamente.",
      "Conectamos marketing e comercial via CRM com nutrição automatizada — leads de diferentes fontes chegavam ao time de vendas com contexto e prioridade definidos.",
    ],
    result: "Captação recorde nos 3 cursos lançados. Integração entre canais eliminou sobreposição de audiência e aumentou eficiência de budget. Operação escalável para novos lançamentos.",
  },
  {
    id: "healthtech-pracas",
    client: "App de cuidadores",
    tag: "Healthtech · Alocação por praça",
    headline: "Healthtech: a praça com ROAS de 12,4x recebia só 24% da verba.",
    desc: "Cruzamos venda com investimento por região e encontramos a distorção: SC entregava 42% da receita com menos de um quarto do orçamento, enquanto SP rodava a 2,4x.",
    metrics: [["12,4x", "ROAS em SC"], ["42%", "Da receita"], ["24%", "Da verba"]],
    coverClass: "wa-case-cover-1",
    sparkline: "M0 70 L50 66 L100 52 L150 50 L200 30 L250 22 L300 8",
    gradId: "pg4",
    briefing: "Operação em quatro estados com verba distribuída por histórico, não por retorno. O painel mostrava leads e CPL por praça, mas não a venda, então a praça mais rentável parecia igual às outras.",
    actions: [
      "Ligamos o status de venda do CRM ao investimento por campanha e por estado, com ROAS e CPA reais por praça.",
      "Identificamos a distorção: SC com ROAS de 12,41x e 24% da verba; SP com 2,44x e a maior fatia do orçamento.",
      "Redistribuímos a verba pelo retorno real de cada praça, com teto por estado e leitura semanal.",
    ],
    result: "A decisão de verba passou a seguir a venda, não o lead. A praça que gerava 42% da receita deixou de ser subfinanciada.",
  },
  {
    id: "b2b-cpl-site",
    client: "Serviços B2B",
    tag: "Serviços B2B · Meta Ads",
    headline: "Serviços B2B: lead do site custou até 6x menos que o formulário nativo.",
    desc: "Com a medição corrigida, ficou claro que o lead do formulário do site custava de 24% a 90% menos que o do lead ad do Meta.",
    metrics: [["até −90%", "CPL do site"], ["6x", "Maior diferença"], ["Lead limpo", "Sem clique contado como lead"]],
    coverClass: "wa-case-cover-2",
    sparkline: "M0 30 L50 38 L100 44 L150 52 L200 62 L250 70 L300 78",
    gradId: "pg5",
    briefing: "Empresa de serviços B2B com verba concentrada em lead ad nativo, porque era o que parecia mais barato. O pixel contava eventos errados como Lead e o telefone chegava ao Meta fora do padrão, sem correspondência.",
    actions: [
      "Corrigimos a medição: evento de Lead limpo (sem cliques contados como conversão) e telefone no formato que o Meta reconhece.",
      "Comparamos as duas rotas com o mesmo critério: custo por lead que chegava ao comercial.",
      "Migramos verba para o anúncio que levava ao site, mantendo o lead ad só onde se pagava.",
    ],
    result: "O lead do site saiu de 24% a 90% mais barato que o do formulário nativo. A verba passou a seguir o que fechava negócio.",
  },
  {
    id: "ecommerce-laboratorio",
    client: "E-commerce próprio",
    tag: "E-commerce próprio · Laboratório",
    headline: "Na nossa própria loja: 94% das sessões eram robôs.",
    desc: "Antes de investir em mídia, limpamos o dado: filtramos tráfego falso no GA4 e deixamos o catálogo legível para buscas de IA.",
    metrics: [["94%", "Sessões falsas filtradas"], ["100%", "Catálogo legível por IA"], ["100%", "Preço do feed = site"]],
    coverClass: "wa-case-cover-3",
    sparkline: "M0 10 L50 14 L100 20 L150 40 L200 62 L250 72 L300 80",
    gradId: "pg6",
    briefing: "Loja de e-commerce com GA4 mostrando milhares de sessões e quase nenhuma venda. Qualquer decisão de mídia em cima desse dado seria errada.",
    actions: [
      "Isolamos o tráfego de robôs no GA4: 94% das sessões de 30 dias não eram de pessoas.",
      "Pré-renderizamos 100% das páginas de produto para crawlers de IA (GPTBot, ClaudeBot, PerplexityBot).",
      "Alinhamos preço do site e feed do Meta: 100% dos produtos iguais.",
    ],
    result: "Um dado confiável antes do primeiro real em mídia, e o catálogo visível para quem pergunta a uma IA onde comprar.",
  },
]

const SERVICES = [
  {
    icon: <Target className="h-6 w-6" />,
    title: "Gestão de mídia paga",
    desc: "Google, Meta, LinkedIn e TikTok. Estrutura de conta, teste de criativo, estratégia de lance e pacing — com acompanhamento pelo WhatsApp com suporte a qualquer momento.",
    bullets: ["R$20M+ em mídia gerenciada na carreira", "Leitura semanal com decisão, não planilha", "Critério de manter ou cortar em cada teste"],
  },
  {
    icon: <Bot className="h-6 w-6" />,
    title: "Consultoria de IA",
    desc: "Integro Claude e Google Apps Script na sua operação — automação de relatórios, análise de performance e geração de criativo. Workflows que você possui e controla.",
    bullets: ["Playbooks prontos", "Automações de tarefas com Claude Code", "Manutenção e suporte dos fluxos"],
  },
  {
    icon: <Layers className="h-6 w-6" />,
    title: "Estratégia full-funnel",
    desc: "Anúncio é o último metro. Mapeamos oferta, landing, lifecycle e atribuição — para que mídia paga componha resultado.",
    bullets: ["Auditoria em 7 dias", "Roadmap trimestral", "Atribuição fim-a-fim"],
  },
]

const PROCESS = [
  { n: "00", title: "Conversa de alinhamento", desc: "Você chama no WhatsApp ou por e-mail. Em 30 a 45 minutos eu digo com franqueza se faz sentido e o que atacaria primeiro." },
  { n: "01", title: "Leitura da conta", desc: "Leitura completa de conta e funil em 7 dias. Você sai com um plano de 90 dias por escrito." },
  { n: "02", title: "Reconstrução", desc: "Estrutura de conta, sistema de criativo, medição. A gente não otimiza fundação quebrada." },
  { n: "03", title: "Escala", desc: "Experimentos semanais, revisão estratégica mensal. Critério claro de win/kill em cada teste." },
  { n: "04", title: "Composição", desc: "Roadmap trimestral atrelado à sua meta de receita. Cada real ou performa ou é cortado." },
]

/* ── Service card with cursor-reactive glow ── */

function ServiceV3Card({ icon, title, desc, bullets }: { icon: React.ReactNode; title: string; desc: string; bullets: string[] }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    cardRef.current?.style.setProperty("--mx", `${e.clientX - rect.left}px`)
    cardRef.current?.style.setProperty("--my", `${e.clientY - rect.top}px`)
  }
  return (
    <div ref={cardRef} className="wa-service-v3" onMouseMove={handleMouseMove}>
      <div className="wa-service-icon-v3">{icon}</div>
      <h3 style={{ marginTop: 20, fontSize: 18, fontWeight: 700, color: "var(--fg-1)" }}>{title}</h3>
      <p style={{ marginTop: 10, fontSize: 15, color: "var(--fg-2)", lineHeight: 1.65 }}>{desc}</p>
      <ul className="wa-service-bullets">
        {bullets.map((b) => (
          <li key={b} className="wa-service-bullet">
            <span className="wa-service-bullet-check" aria-hidden="true">✓</span>
            {b}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ── Case detail view ── */

function CaseDetail({ c, onBack }: { c: (typeof CASES)[0]; onBack: () => void }) {
  return (
    <article style={{ maxWidth: 800, margin: "0 auto", padding: "48px clamp(16px, 5vw, 32px)" }}>
      <button
        onClick={onBack}
        style={{
          display: "flex", alignItems: "center", gap: 4,
          fontSize: 13, color: "var(--fg-3)", background: "none",
          border: "none", cursor: "pointer", marginBottom: 32, fontFamily: "inherit",
        }}
      >
        <ChevronLeft style={{ width: 14, height: 14 }} />
        Voltar para cases
      </button>

      <div className="wa-section-eyebrow" style={{ marginBottom: 16 }}>
        <span className="wa-section-eyebrow-dot" />
        {c.tag}
      </div>
      <h1 style={{ fontSize: "clamp(28px,3.5vw,44px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.025em", margin: "0 0 16px" }}>
        <span className="wa-grad">{c.headline}</span>
      </h1>
      <p style={{ fontSize: 17, color: "var(--fg-2)", lineHeight: 1.65, marginBottom: 40 }}>{c.desc}</p>

      {/* Cover with sparkline */}
      <div className={`wa-case-cover ${c.coverClass}`} style={{ height: 240, borderRadius: 16, marginBottom: 32 }}>
        <div className="wa-case-cover-chart">
          <svg viewBox="0 0 300 90" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
            <defs>
              <linearGradient id={c.gradId} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="white" stopOpacity="0.4" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={c.sparkline} fill="none" stroke="white" strokeOpacity="0.9" strokeWidth="2.5" strokeLinecap="round" />
            <path d={`${c.sparkline} L300 90 L0 90 Z`} fill={`url(#${c.gradId})`} />
          </svg>
        </div>
      </div>

      {/* Metrics */}
      <div className="wa-case-detail-metrics">
        {c.metrics.map(([val, lbl]) => (
          <div key={lbl} style={{ background: "var(--wa-surface-1)", border: "1px solid var(--wa-border)", borderRadius: 12, padding: "20px 16px", textAlign: "center" }}>
            <div className="wa-stat-value-big" style={{ fontSize: "clamp(28px,3vw,40px)" }}>{val}</div>
            <div style={{ fontSize: 13, color: "var(--fg-3)", marginTop: 6 }}>{lbl}</div>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: 22, fontWeight: 700, color: "var(--fg-1)", margin: "0 0 12px" }}>O briefing</h2>
      <p style={{ fontSize: 16, color: "var(--fg-2)", lineHeight: 1.7, marginBottom: 32 }}>
        {c.briefing}
      </p>

      <h2 style={{ fontSize: 22, fontWeight: 700, color: "var(--fg-1)", margin: "0 0 12px" }}>O que fizemos</h2>
      <ol style={{ paddingLeft: 20, color: "var(--fg-2)", fontSize: 16, lineHeight: 1.7, marginBottom: 32 }}>
        {c.actions.map((action, i) => (
          <li key={i} style={{ marginBottom: 12 }}>{action}</li>
        ))}
      </ol>

      <h2 style={{ fontSize: 22, fontWeight: 700, color: "var(--fg-1)", margin: "0 0 12px" }}>Onde chegamos</h2>
      <p style={{ fontSize: 16, color: "var(--fg-2)", lineHeight: 1.7 }}>
        {c.result}
      </p>
    </article>
  )
}

/* ── Page ── */

export default function PortfolioPage() {
  const [selectedCase, setSelectedCase] = useState<(typeof CASES)[0] | null>(null)

  if (selectedCase) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <CaseDetail c={selectedCase} onBack={() => setSelectedCase(null)} />
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* ── Hero ── */}
        <section className="relative overflow-hidden hero-spotlight">
          <div className="aurora-v2" aria-hidden="true" />
          <div className="dot-grid" aria-hidden="true" />

          <div className="relative mx-auto max-w-[1200px] px-8 py-24 sm:py-32 z-10">
            <div className="wa-section-eyebrow">
              <span className="wa-section-eyebrow-dot" />
              Prova, não promessa
            </div>

            <h1
              style={{
                fontSize: "clamp(44px, 5.5vw, 76px)",
                fontWeight: 800,
                lineHeight: 1.06,
                letterSpacing: "-0.025em",
                marginTop: 20,
                maxWidth: 800,
              }}
            >
              Campanhas reais. <span className="v3-serif">Números com contexto.</span>
            </h1>

            <p
              className="hero-enter"
              style={{
                animationDelay: "160ms",
                marginTop: 24,
                fontSize: 18,
                lineHeight: 1.65,
                color: "var(--fg-2)",
                maxWidth: 540,
              }}
            >
              Já gerenciei mais de{" "}
              <strong style={{ color: "var(--fg-1)" }}>R$20M em mídia paga</strong> para marcas
              B2B e DTC. Os clientes estão anonimizados por confidencialidade; os números são reais e o detalhe aparece na conversa.
            </p>

            <div
              className="hero-enter"
              style={{ animationDelay: "240ms", marginTop: 36, display: "flex", gap: 16, flexWrap: "wrap" }}
            >
              <WhatsAppCta location="portfolio_hero" />
              <EmailCta location="portfolio_hero" />
            </div>
          </div>
        </section>

        {/* ── Stats band ── */}
        <section className="wa-stats-band">
          <div className="wa-stats-grid">
            {[
              { value: "+329%", label: "Volume de leads com -65% no CPL" },
              { value: "+85%", label: "Crescimento de receita ano a ano" },
              { value: "R$20M+", label: "Em mídia gerenciada ao longo da carreira" },
              { value: "100+", label: "Agentes de IA na operação" },
            ].map((s) => (
              <div key={s.value} style={{ textAlign: "center", padding: "8px 0" }}>
                <div className="wa-stat-value-big">{s.value}</div>
                <div style={{ marginTop: 8, fontSize: 14, color: "var(--fg-3)", lineHeight: 1.4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Cases ── */}
        <section id="cases" className="py-24 border-t border-border">
          <div className="mx-auto max-w-[1200px] px-8">
            <div style={{ marginBottom: 56 }}>
              <div className="wa-section-eyebrow">
                <span className="wa-section-eyebrow-dot" />
                Cases
              </div>
              <h2 className="wa-section-h2" style={{ marginTop: 16 }}>
                Clique para ver o case completo.
              </h2>
            </div>

            <div
              className="wa-portfolio-cases-grid"
            >
              {CASES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => { setSelectedCase(c); window.scrollTo(0, 0) }}
                  className="wa-case-card"
                  style={{ textAlign: "left", background: "none", border: "none", padding: 0, cursor: "pointer" }}
                >
                  <div className={`wa-case-cover ${c.coverClass}`}>
                    <span className="wa-case-tag">{c.tag}</span>
                    <div className="wa-case-cover-chart">
                      <svg viewBox="0 0 300 90" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
                        <defs>
                          <linearGradient id={`btn-${c.gradId}`} x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0%" stopColor="white" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="white" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path d={c.sparkline} fill="none" stroke="white" strokeOpacity="0.9" strokeWidth="2.5" strokeLinecap="round" />
                        <path d={`${c.sparkline} L300 90 L0 90 Z`} fill={`url(#btn-${c.gradId})`} />
                      </svg>
                    </div>
                  </div>
                  <div className="wa-case-body">
                    <h3>{c.headline}</h3>
                    <p style={{ marginTop: 8, fontSize: 14, color: "var(--fg-3)", lineHeight: 1.6 }}>{c.desc}</p>
                    <div className="wa-case-metrics">
                      {c.metrics.map(([val, lbl]) => (
                        <div key={lbl}><strong>{val}</strong><span>{lbl}</span></div>
                      ))}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ── Services ── */}
        <section className="py-24 border-t border-border" id="servicos">
          <div className="mx-auto max-w-[1200px] px-8">
            <div style={{ marginBottom: 56 }}>
              <div className="wa-section-eyebrow">
                <span className="wa-section-eyebrow-dot" />
                Serviços
              </div>
              <h2 className="wa-section-h2" style={{ marginTop: 16 }}>
                Três coisas. <span className="wa-grad">Feitas muito bem.</span>
              </h2>
            </div>
            <div className="wa-services-grid">
              {SERVICES.map((s) => <ServiceV3Card key={s.title} {...s} />)}
            </div>
          </div>
        </section>

        {/* ── Process ── */}
        <section className="py-24 border-t border-border" id="processo">
          <div className="mx-auto max-w-[1200px] px-8">
            <div style={{ marginBottom: 56 }}>
              <div className="wa-section-eyebrow">
                <span className="wa-section-eyebrow-dot" />
                Processo
              </div>
              <h2 className="wa-section-h2" style={{ marginTop: 16 }}>
                Como a gente <span className="wa-grad">trabalha.</span>
              </h2>
            </div>
            <div className="wa-process-grid">
              {PROCESS.map((step) => (
                <div key={step.n} className="wa-process-step">
                  <div className="wa-process-badge">{step.n}</div>
                  <h3 style={{ marginTop: 20, fontSize: 18, fontWeight: 700, color: "var(--fg-1)" }}>{step.title}</h3>
                  <p style={{ marginTop: 10, fontSize: 15, color: "var(--fg-2)", lineHeight: 1.65 }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Contato ── */}
        <section id="contato" className="v3-section v3-contact">
          <span id="contact" aria-hidden="true" />
          <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
            <div className="v3-contact__grid">
              <div>
                <div className="wa-section-eyebrow">
                  <span className="wa-section-eyebrow-dot" />
                  Próximo passo
                </div>
                <h2 className="v3-h2" style={{ marginTop: 16 }}>
                  Vamos conversar <span className="v3-serif">sobre a sua operação.</span>
                </h2>
                <p className="v3-body" style={{ marginTop: 16 }}>
                  Começamos por uma conversa de alinhamento. O caminho mais rápido é o WhatsApp; se preferir, use o
                  e-mail ou deixe um brief.
                </p>
                <div className="v3-cta-row" style={{ marginTop: 28 }}>
                  <WhatsAppCta location="portfolio_contato" />
                  <EmailCta location="portfolio_contato" variant="outline" label={ctaLabels.emailLong} />
                </div>
                <ul className="v3-checks" style={{ marginTop: 28 }}>
                  {["Atendimento direto, sem repasse", "Sem deck genérico", "Resposta pessoal em até 1 dia útil"].map((item) => (
                    <li key={item}>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="v3-brief">
                <h3 className="v3-h3" style={{ marginBottom: 16 }}>Prefere mandar um brief?</h3>
                <ContactForm location="portfolio_brief" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
