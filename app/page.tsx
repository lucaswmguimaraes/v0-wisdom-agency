import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  Target,
  Bot,
  Layers,
  Check,
  Minus,
  LayoutDashboard,
  Coins,
  ListChecks,
  ServerCog,
  Sparkles,
  Linkedin,
} from "lucide-react"
import { Header } from "@/components/wisdom/header"
import { Footer } from "@/components/wisdom/footer"
import { ContactForm } from "@/components/wisdom/contact-form"
import { MobileStickyCta } from "@/components/wisdom/mobile-sticky-cta"
import { HeroPanel } from "@/components/wisdom/hero-panel"
import { Showcase } from "@/components/wisdom/showcase"
import { InstagramFeed } from "@/components/wisdom/instagram-feed"
import { Marquee } from "@/components/wisdom/marquee"
import { WhatsAppCta, EmailCta } from "@/components/wisdom/contact-cta"
import { Enhancements } from "@/components/wisdom/enhancements"
import { Carousel } from "@/components/wisdom/carousel"
import { ctaLabels } from "@/lib/site-config"

/* ── Data ── */

const BRANDS: { name: string; src?: string; w?: number }[] = [
  { name: "Nonno", src: "/brands/nonno.webp", w: 306 },
  { name: "Escola Brasileira do Cuidador", src: "/brands/ebc.webp", w: 299 },
  { name: "Jerzzy Stock", src: "/brands/jerzzy.webp", w: 265 },
  { name: "Mestre da Obra", src: "/brands/mestre-da-obra.webp", w: 330 },
]

const SERVICES = [
  {
    icon: <Target className="h-5 w-5" />,
    title: "Gestão de mídia paga",
    desc: "Google, Meta, LinkedIn e TikTok. Estrutura de conta, sistema de criativo, lance e pacing, operados por quem desenhou a estratégia.",
    bullets: ["Leitura semanal com decisão, não planilha", "Critério de manter ou cortar em cada teste", "Medição que fecha com o CRM"],
    format: "Contrato mensal, planejamento em ciclos trimestrais",
  },
  {
    icon: <Bot className="h-5 w-5" />,
    title: "IA aplicada à operação",
    desc: "Agentes, Claude e automações que tiram do seu time o relatório de segunda, a análise de termos e o rascunho de criativo.",
    bullets: ["Fluxos que o seu time controla", "Tudo na sua conta, documentado"],
    format: "Projeto de 4 a 6 semanas",
  },
  {
    icon: <Layers className="h-5 w-5" />,
    title: "Estratégia full-funnel",
    desc: "Oferta, landing, lifecycle e atribuição revisados para a mídia compor resultado, não só gerar clique.",
    bullets: ["Leitura de conta e funil em 7 dias", "Roadmap trimestral"],
    format: "Auditoria pontual ou parte da gestão",
  },
]

type Case = {
  tag: string
  title: string
  body: string
  metrics: [string, string][]
  featured?: boolean
}

const CASES: Case[] = [
  {
    tag: "Healthtech · Google + Meta",
    title: "+329% de leads qualificados com −65% de CPL.",
    body: "Formulário redesenhado para qualificar no mobile: a taxa de leads que viravam orçamento subiu de 34,8% para 60,8%. A verba cresceu 150% sem perder CPL.",
    metrics: [
      ["+329%", "Leads"],
      ["−65%", "CPL"],
      ["60,8%", "Viram orçamento"],
    ],
    featured: true,
  },
  {
    tag: "Healthtech · Alocação por praça",
    title: "Uma praça com ROAS de 12,4x recebia só 24% da verba.",
    body: "Ao cruzar venda com investimento por região, SC entregava 42% da receita com menos de um quarto do orçamento, enquanto SP rodava a 2,4x. A verba foi redistribuída pelo retorno real de cada praça.",
    metrics: [
      ["12,4x", "ROAS em SC"],
      ["42%", "Da receita"],
      ["24%", "Da verba"],
    ],
  },
  {
    tag: "Edtech · Google + Meta + CRM",
    title: "+85% de receita com −13% de CPA.",
    body: "Oferta estruturada da campanha ao lifecycle: busca paga e Meta integrados com CRM e ativação de base, com a receita crescendo mais rápido que o custo de aquisição.",
    metrics: [
      ["+85%", "Receita"],
      ["−13%", "CPA"],
      ["28,1%", "Market share"],
    ],
  },
  {
    tag: "Educação superior · Paid + orgânico",
    title: "Recorde de captação no lançamento de 3 pós-graduações.",
    body: "Aquisição coordenada no lançamento simultâneo de três pós-graduações, com mídia paga, orgânico e comercial medindo pelo mesmo funil.",
    metrics: [
      ["3", "Cursos simultâneos"],
      ["Recorde", "Captação da instituição"],
      ["1 funil", "Paid, orgânico e comercial"],
    ],
  },
  {
    tag: "Serviços B2B · Meta",
    title: "Lead do site custou até 6x menos que o formulário nativo.",
    body: "Com a medição corrigida (telefone no padrão certo e evento de Lead limpo), ficou claro que o lead do formulário do site custava de 24% a 90% menos que o do lead ad. A verba migrou para o que fechava negócio.",
    metrics: [
      ["até −90%", "CPL do site"],
      ["6x", "Maior diferença"],
      ["Lead limpo", "Sem clique contado como lead"],
    ],
  },
  {
    tag: "E-commerce próprio · Laboratório",
    title: "94% das sessões eram robôs. Limpamos o dado antes de gastar.",
    body: "Na nossa própria loja, filtramos o tráfego falso do GA4 e deixamos o catálogo legível para buscas de IA, com preço do site igual ao feed do Meta.",
    metrics: [
      ["94%", "Sessões falsas filtradas"],
      ["100%", "Catálogo legível por IA"],
      ["100%", "Preço do feed = site"],
    ],
  },
]

const BUILDS = [
  {
    icon: <LayoutDashboard className="h-5 w-5" />,
    title: "Painel de growth ao vivo",
    desc: "Mídia, GA4 e CRM lidos todo dia, com comparação ano a ano e alertas por regra. O relatório do dia 5 deixa de existir.",
    stat: "92% · 13%",
    statLabel: "lead → orçamento → venda, conferido com o painel do cliente",
    span: "wide",
  },
  {
    icon: <Coins className="h-5 w-5" />,
    title: "Venda por campanha",
    desc: "O status do CRM cruzado com o investimento: ROAS e CPA reais por campanha, não por lead.",
    stat: "CRM × mídia",
    statLabel: "ROAS e CPA reais, campanha a campanha",
  },
  {
    icon: <ListChecks className="h-5 w-5" />,
    title: "Motor de recomendações",
    desc: "Fila priorizada (negativar termo, pausar criativo, realocar verba). Você aprova e a ação roda na conta, com tudo registrado.",
    stat: "6",
    statLabel: "travas de segurança antes de qualquer ação",
  },
  {
    icon: <ServerCog className="h-5 w-5" />,
    title: "Tracking server-side",
    desc: "Pixel, CAPI e Enhanced Conversions com desduplicação por evento, para o algoritmo aprender com conversão real.",
    stat: "CAPI",
    statLabel: "validado ao vivo, ponta a ponta",
  },
  {
    icon: <Sparkles className="h-5 w-5" />,
    title: "Agentes de IA especializados",
    desc: "Um sistema próprio de agentes que roda auditoria, plano de mídia, criativo e relatório, com portões de qualidade.",
    stat: "100+",
    statLabel: "agentes em squads por especialidade",
  },
]

const STEPS = [
  {
    n: "00",
    title: "Conversa de alinhamento",
    days: "1 dia útil",
    desc: "Você chama no WhatsApp ou por e-mail. Marcamos 30 a 45 minutos: você conta o momento da operação, eu digo com franqueza se faz sentido e o que atacaria primeiro.",
  },
  {
    n: "01",
    title: "Leitura da conta",
    days: "7 dias",
    desc: "Com acesso de leitura, você recebe por escrito onde a verba está escapando e um plano de 90 dias. É aqui que a proposta ganha números.",
  },
  {
    n: "02",
    title: "Reconstrução",
    days: "2 a 4 semanas",
    desc: "Estrutura de conta, sistema de criativo e medição. Não se otimiza fundação quebrada.",
  },
  {
    n: "03",
    title: "Escala",
    days: "Semanal",
    desc: "Experimentos toda semana, revisão mensal e critério claro de manter ou cortar.",
  },
  {
    n: "04",
    title: "Composição",
    days: "Trimestral",
    desc: "Roadmap atrelado à meta de receita. Cada real performa ou sai.",
  },
]

const FIT_YES = [
  "Investe a partir de R$20 mil por mês em mídia",
  "Tem meta de receita ou pipeline, não só de clique",
  "Quer falar com quem executa, sem intermediário",
  "Aceita mudar estrutura quando o dado pede",
]

const FIT_NO = [
  "Ainda está validando se mídia paga funciona para o produto",
  "Procura o menor fee do mercado",
  "Quer alguém só para subir anúncio",
  "Espera resultado sem acesso a dado de venda",
]

const FAQ = [
  {
    q: "Quanto custa?",
    a: "Depende do escopo, dos canais e do momento da operação. A gestão é um fee mensal fixo, sem percentual sobre a verba. Os valores vêm depois da conversa de alinhamento e da leitura da conta, quando já dá para dizer o que muda e quanto isso vale.",
  },
  {
    q: "Como é o formato de contratação?",
    a: "Três formatos: gestão contínua (contrato mensal, com planejamento em ciclos trimestrais), projeto fechado (estruturação de tracking, IA ou funil, de 4 a 6 semanas) e auditoria pontual.",
  },
  {
    q: "Quem executa: você ou um time?",
    a: "Eu conduzo e executo a estratégia. Quando entra um especialista (criativo, desenvolvimento), eu coordeno e respondo por ele. Não existe repasse para júnior.",
  },
  {
    q: "Vocês trabalham na minha conta ou numa conta da agência?",
    a: "Sempre na sua. Contas, dados, painéis e automações ficam com você, documentados.",
  },
  {
    q: "Atendem quem investe menos de R$20 mil por mês?",
    a: "Raramente em gestão contínua. Nesse porte, uma auditoria pontual ou um projeto de estruturação costuma render mais.",
  },
  {
    q: "Em quanto tempo aparece resultado?",
    a: "A leitura da conta sai em 7 dias. Mudança de estrutura costuma aparecer em 4 a 8 semanas, dependendo do volume de conversões.",
  },
  {
    q: "Como a IA entra no trabalho?",
    a: "Em rotinas: relatório, análise de termos, rascunho de criativo, alertas e recomendações. Ela tira o trabalho braçal do julgamento, não o substitui.",
  },
]

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Wisdom Agency",
  url: "https://wisdom-agency.vercel.app",
  logo: "https://wisdom-agency.vercel.app/logo-mark.svg",
  description: "Gestão de mídia paga e IA aplicada para empresas B2B e DTC.",
  areaServed: "BR",
  address: { "@type": "PostalAddress", addressLocality: "Sorocaba", addressRegion: "SP", addressCountry: "BR" },
  founder: {
    "@type": "Person",
    name: "Lucas Guimarães",
    jobTitle: "Growth Marketing Specialist",
    image: "https://wisdom-agency.vercel.app/lucas-guimaraes.webp",
    sameAs: ["https://www.linkedin.com/in/lucas-william-martins-guimaraes/"],
  },
  knowsAbout: [
    "Google Ads",
    "Meta Ads",
    "LinkedIn Ads",
    "TikTok Ads",
    "Mídia paga B2B",
    "Tracking server-side",
    "Meta Conversions API",
    "GA4",
    "Google Tag Manager",
    "IA aplicada a marketing",
    "Growth marketing",
  ],
  serviceType: ["Gestão de mídia paga", "IA aplicada à operação de marketing", "Estratégia full-funnel"],
  sameAs: ["https://www.linkedin.com/company/wisdom-agency", "https://instagram.com/wisdom.agc"],
}

/* ── Building blocks ── */

function Eyebrow({ children, center = false }: { children: React.ReactNode; center?: boolean }) {
  return (
    <div className="wa-section-eyebrow" style={center ? { justifyContent: "center" } : undefined}>
      <span className="wa-section-eyebrow-dot" />
      {children}
    </div>
  )
}

/* ── Page ── */

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col pb-20 md:pb-0">
      <Header />
      <Enhancements />

      <main className="flex-1">
        {/* ── Hero ── */}
        <section className="relative overflow-hidden" aria-labelledby="hero-title">
          <div className="v3-hero-bg" aria-hidden="true" />

          <div className="relative mx-auto max-w-[1200px] px-6 sm:px-8 pt-10 pb-14 sm:pt-14 sm:pb-16 z-10">
            <div className="hero-grid">
              <div>
                <Eyebrow>Mídia paga + IA aplicada · B2B e DTC</Eyebrow>

                <h1 id="hero-title" className="v3-h1">
                  Mídia paga para quem já investe sério e quer saber{" "}
                  <span className="v3-serif">o que cada real está comprando.</span>
                </h1>

                <p className="v3-lead">
                  Google, Meta e LinkedIn para empresas que investem a partir de R$20 mil por mês, com medição que fecha
                  com o CRM e IA nas rotinas que hoje consomem o seu time. Você fala direto com quem executa.
                </p>

                <div className="v3-cta-row">
                  <WhatsAppCta location="hero" />
                  <EmailCta location="hero" />
                </div>
                <p className="v3-micro">{ctaLabels.primaryMicro}</p>

                <dl className="v3-proof">
                  <div>
                    <dt>R$20M+</dt>
                    <dd>em mídia gerenciada na carreira</dd>
                  </div>
                  <div>
                    <dt>+329%</dt>
                    <dd>de leads com −65% de CPL</dd>
                  </div>
                  <div>
                    <dt>100+</dt>
                    <dd>agentes de IA na operação</dd>
                  </div>
                </dl>
              </div>

              <div className="v3-hero-visual">
                <HeroPanel />
              </div>
            </div>
          </div>

          <div className="relative z-10 border-t border-border">
            <Marquee speed={50} />
          </div>
        </section>

        {/* ── Marcas ── */}
        <section className="v3-brands" aria-label="Marcas com quem já trabalhei">
          <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
            <p className="v3-brands__label">Marcas que já passaram pela nossa mesa</p>
            <ul className="v3-brands__row">
              {BRANDS.map((b) => (
                <li key={b.name}>
                  {b.src ? (
                    <Image src={b.src} alt={b.name} width={b.w ?? 260} height={96} className="v3-brand-logo" />
                  ) : (
                    <span className="v3-brand-word">{b.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Problema ── */}
        <section className="v3-section" aria-labelledby="problema-title">
          <div className="mx-auto max-w-[900px] px-6 sm:px-8 text-center" data-reveal>
            <Eyebrow center>O padrão que eu encontro</Eyebrow>
            <h2 id="problema-title" className="v3-h2" style={{ marginTop: 20 }}>
              A conta roda. <span className="v3-serif">Ninguém sabe dizer por que o CPA subiu.</span>
            </h2>
            <p className="v3-body" style={{ marginTop: 24, marginInline: "auto", maxWidth: 680 }}>
              Relatório mensal bonito, otimização que ninguém explica, Performance Max disputando a sua própria busca de
              marca e lance mexido sem supervisão. O problema raramente é falta de verba.{" "}
              <mark className="v3-mark">É falta de critério.</mark>
            </p>
          </div>
        </section>

        {/* ── Serviços ── */}
        <section className="v3-section v3-alt" id="servicos" aria-labelledby="servicos-title">
          <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
            <div className="v3-head" data-reveal>
              <Eyebrow>Serviços</Eyebrow>
              <h2 id="servicos-title" className="v3-h2">
                Mídia paga no centro. <span className="v3-serif">O resto a serviço dela.</span>
              </h2>
              <p className="v3-body">
                Anúncio é o último metro. Quando a oferta, a landing ou a medição travam o resultado, resolvemos junto.
              </p>
            </div>

            <div data-reveal>
            <Carousel label="Serviços" variant="services">
              {SERVICES.map((s) => (
                <article key={s.title} className="wa-spot v3-card">
                  <div className="v3-card__icon">{s.icon}</div>
                  <h3 className="v3-h3">{s.title}</h3>
                  <p className="v3-card__desc">{s.desc}</p>
                  <ul className="v3-checks">
                    {s.bullets.map((b) => (
                      <li key={b}>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <p className="v3-card__format">
                    <span>Formato</span>
                    {s.format}
                  </p>
                </article>
              ))}
            </Carousel>
            </div>
          </div>
        </section>

        {/* ── Cases ── */}
        <section className="v3-section" id="cases" aria-labelledby="cases-title">
          <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
            <div className="v3-head" data-reveal>
              <Eyebrow>Cases</Eyebrow>
              <h2 id="cases-title" className="v3-h2">
                Prova, <span className="v3-serif">não promessa.</span>
              </h2>
              <p className="v3-body">
                Clientes anonimizados por confidencialidade. Os números são reais e o detalhe de cada projeto aparece na
                conversa.
              </p>
            </div>

            <div data-reveal>
            <Carousel label="Cases" variant="cases">
              {CASES.map((c) => (
                <article key={c.title} className="wa-spot v3-case">
                  <span className="v3-beam" aria-hidden="true" />
                  <span className="v3-case__tag">{c.tag}</span>
                  <h3 className="v3-case__title">{c.title}</h3>
                  <p className="v3-case__body">{c.body}</p>
                  <dl className="v3-case__metrics">
                    {c.metrics.map(([v, l]) => (
                      <div key={l}>
                        <dt>{v}</dt>
                        <dd>{l}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </Carousel>
            </div>

            <div style={{ marginTop: 32 }} data-reveal>
              <Link href="/portfolio" className="wa-cta-link">
                Ver os cases em detalhe <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── O que a gente constrói ── */}
        <section className="v3-section v3-alt" id="construimos" aria-labelledby="build-title">
          <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
            <div className="v3-head" data-reveal>
              <Eyebrow>O que a gente constrói</Eyebrow>
              <h2 id="build-title" className="v3-h2">
                Além da mídia: <span className="v3-serif">o sistema que faz ela compor.</span>
              </h2>
              <p className="v3-body">
                Ferramentas que já rodam em operações reais e ficam com você. Nada de caixa-preta.
              </p>
            </div>

            <div className="v3-bento v3-bento--build">
              {BUILDS.map((b, i) => (
                <article
                  key={b.title}
                  className={`wa-spot v3-card v3-build ${b.span === "wide" ? "v3-span-2" : ""}`}
                  data-reveal
                  style={{ transitionDelay: `${(i % 3) * 70}ms` }}
                >
                  <div className="v3-build__top">
                    <p className="v3-build__stat">{b.stat}</p>
                    <span className="v3-card__icon" aria-hidden="true">
                      {b.icon}
                    </span>
                  </div>
                  <p className="v3-build__statlabel">{b.statLabel}</p>
                  <h3 className="v3-h3">{b.title}</h3>
                  <p className="v3-card__desc">{b.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Na prática ── */}
        <section className="v3-section" id="na-pratica" aria-labelledby="pratica-title">
          <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
            <div className="v3-head" data-reveal>
              <Eyebrow>Na prática</Eyebrow>
              <h2 id="pratica-title" className="v3-h2">
                Por dentro do que <span className="v3-serif">a gente entrega.</span>
              </h2>
              <p className="v3-body">
                Telas reais de projetos em produção. Clique para explorar cada parte.
              </p>
            </div>
            <div data-reveal>
              <Showcase />
            </div>
          </div>
        </section>

        {/* ── Quem conduz ── */}
        <section className="v3-section" id="quem" aria-labelledby="quem-title">
          <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
            <div className="v3-founder wa-spot" data-reveal>
              <div className="v3-founder__photo">
                <Image
                  src="/lucas-guimaraes.webp"
                  alt="Lucas Guimarães, fundador da Wisdom Agency, palestrando"
                  width={560}
                  height={700}
                  sizes="(max-width: 800px) 160px, 240px"
                />
              </div>
              <div>
                <Eyebrow>Quem conduz</Eyebrow>
                <h2 id="quem-title" className="v3-h2" style={{ marginTop: 16 }}>
                  Lucas Guimarães. <span className="v3-serif">Quem desenha é quem executa.</span>
                </h2>
                <p className="v3-body" style={{ marginTop: 16 }}>
                  Mais de 5 anos em growth e mídia paga, com passagem por operações in-house e de agência em healthtech,
                  edtech, educação superior, serviços B2B e e-commerce. Já liderei time de 8 pessoas e contas de mais de
                  R$1 milhão por mês. A Wisdom nasceu para entregar esse nível de critério sem a camada de repasse.
                </p>
                <dl className="v3-founder__facts">
                  <div>
                    <dt>R$20M+</dt>
                    <dd>em mídia gerenciada</dd>
                  </div>
                  <div>
                    <dt>R$1M+/mês</dt>
                    <dd>maior conta sob gestão</dd>
                  </div>
                  <div>
                    <dt>8 pessoas</dt>
                    <dd>no maior time liderado</dd>
                  </div>
                </dl>
                <a
                  href="https://www.linkedin.com/in/lucas-william-martins-guimaraes/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v3-founder__linkedin"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  Ver perfil no LinkedIn
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Como funciona ── */}
        <section className="v3-section v3-alt" id="como-funciona" aria-labelledby="como-title">
          <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
            <div className="v3-head" data-reveal>
              <Eyebrow>Como funciona</Eyebrow>
              <h2 id="como-title" className="v3-h2">
                Do primeiro contato <span className="v3-serif">ao trimestre seguinte.</span>
              </h2>
            </div>

            <ol className="v3-timeline" data-reveal>
              {STEPS.map((s) => (
                <li key={s.n} className="v3-step">
                  <span className="v3-step__n">{s.n}</span>
                  <div>
                    <h3 className="v3-h3">
                      {s.title} <span className="v3-step__days">{s.days}</span>
                    </h3>
                    <p className="v3-card__desc">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="v3-inline-cta" data-reveal>
              <p>O primeiro passo leva uma mensagem.</p>
              <WhatsAppCta location="processo" size="md" />
            </div>
          </div>
        </section>

        {/* ── Para quem é ── */}
        <section className="v3-section" id="para-quem" aria-labelledby="fit-title">
          <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
            <div className="v3-head" data-reveal>
              <Eyebrow>Para quem é</Eyebrow>
              <h2 id="fit-title" className="v3-h2">
                Funciona melhor <span className="v3-serif">para quem já passou do teste.</span>
              </h2>
            </div>
            <div className="v3-fit">
              <div className="v3-fit__col v3-fit__col--yes" data-reveal>
                <h3 className="v3-h3">É para você se</h3>
                <ul>
                  {FIT_YES.map((t) => (
                    <li key={t}>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="v3-fit__col" data-reveal style={{ transitionDelay: "80ms" }}>
                <h3 className="v3-h3">Não é para você se</h3>
                <ul>
                  {FIT_NO.map((t) => (
                    <li key={t}>
                      <Minus className="h-4 w-4" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="v3-section v3-alt" id="faq" aria-labelledby="faq-title">
          <div className="mx-auto max-w-[860px] px-6 sm:px-8">
            <div className="v3-head" data-reveal>
              <Eyebrow>Perguntas frequentes</Eyebrow>
              <h2 id="faq-title" className="v3-h2">
                O que costumam <span className="v3-serif">perguntar antes.</span>
              </h2>
            </div>
            <div className="v3-faq" data-reveal>
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        </section>

        {/* ── Instagram ── */}
        <section className="v3-section v3-ig" id="conteudo" aria-labelledby="ig-title">
          <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
            <div className="v3-head" data-reveal>
              <Eyebrow>No Instagram</Eyebrow>
              <h2 id="ig-title" className="v3-h2">
                O que a gente <span className="v3-serif">publica toda semana.</span>
              </h2>
              <p className="v3-body">Bastidores de mídia, tracking e CRM, sem fórmula pronta.</p>
            </div>
          </div>
          <div data-reveal>
            <InstagramFeed />
          </div>
        </section>

        {/* ── Contato ── */}
        <section id="contato" className="v3-section v3-contact" aria-labelledby="contato-title">
          <span id="contact" aria-hidden="true" />
          <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
            <div className="v3-contact__grid">
              <div data-reveal>
                <Eyebrow>Contato</Eyebrow>
                <h2 id="contato-title" className="v3-h2" style={{ marginTop: 16 }}>
                  Vamos conversar <span className="v3-serif">sobre a sua operação.</span>
                </h2>
                <p className="v3-body" style={{ marginTop: 16 }}>
                  O caminho mais rápido é o WhatsApp. Se preferir escrever com calma, use o e-mail ou deixe um brief. A
                  resposta é pessoal, em até 1 dia útil.
                </p>
                <div className="v3-cta-row" style={{ marginTop: 28 }}>
                  <WhatsAppCta location="contato" />
                  <EmailCta location="contato" variant="outline" label={ctaLabels.emailLong} />
                </div>
                <ul className="v3-checks" style={{ marginTop: 28 }}>
                  <li>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Atendimento direto, sem repasse
                  </li>
                  <li>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Sem deck genérico
                  </li>
                  <li>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Se não fizer sentido, você ouve isso na primeira conversa
                  </li>
                </ul>
              </div>
              <div className="v3-brief" data-reveal style={{ transitionDelay: "80ms" }}>
                <h3 className="v3-h3">Prefere mandar um brief?</h3>
                <p className="v3-card__desc" style={{ marginBottom: 20 }}>
                  Quatro campos. Bom para quem precisa de aprovação interna antes de conversar.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileStickyCta />
    </div>
  )
}
