import type { Metadata } from "next"
import Link from "next/link"
import { Check } from "lucide-react"
import { Logo } from "@/components/wisdom/logo"
import { LeadMagnetForm } from "@/components/wisdom/lead-magnet-form"

// Página órfã: só quem tem a URL (anúncio) chega aqui.
// noindex,nofollow — e nunca adicionar /material ao robots.txt (publicaria o caminho).
export const metadata: Metadata = {
  title: "Checklist gratuito: os 12 pontos onde contas de R$20k+/mês desperdiçam verba",
  description:
    "Baixe o checklist com 12 verificações de 2 minutos para encontrar desperdício de verba na sua conta de Google Ads e Meta Ads.",
  robots: { index: false, follow: false },
}

const POINTS = [
  "Conversões duplicadas — Pixel e CAPI sem desduplicação",
  "Campanha otimizando para o evento errado",
  "Placements automáticos entregando em posicionamento vazio",
  "Campanhas fragmentadas que nunca saem do aprendizado",
  "Público frio sem exclusão de quem já converteu",
  "Criativos quase idênticos competindo entre si",
  "Termos de busca sem negativação há 30+ dias",
  "Correspondência ampla sem estratégia de lance",
  "Landing page sem correspondência de mensagem com o anúncio",
  "UTM inconsistente — atribuição cega no analytics",
  "Relatório sem CPL/CAC por canal",
  "Nenhuma rotina semanal de otimização documentada",
]

const STATS = [
  { value: "+329%", label: "de leads em 4 meses numa conta que assumimos" },
  { value: "-65%", label: "de custo por lead no mesmo período" },
  { value: "R$1M+", label: "por mês em mídia gerenciada" },
]

const FAQ = [
  {
    q: "É gratuito mesmo?",
    a: "Sim. Sem cartão, sem trial, sem pegadinha. Você preenche nome e email e baixa o PDF na hora.",
  },
  {
    q: "Serve para a minha conta?",
    a: "O checklist foi escrito para contas que investem R$20k+/mês em Google Ads e Meta Ads — mas as verificações funcionam em qualquer conta ativa. Cada ponto leva 2 minutos para checar.",
  },
  {
    q: "Vou receber spam?",
    a: "Não. Você recebe o material e, no máximo, um follow-up perguntando se ajudou. Seus dados não são vendidos nem compartilhados além da mensuração descrita na política de privacidade.",
  },
  {
    q: "Por que isso é de graça?",
    a: "Porque parte de quem baixa percebe que quer um segundo par de olhos na conta — e me chama para uma conversa de alinhamento. É assim que eu conheço boa parte dos clientes.",
  },
]

export default function MaterialPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Top bar mínima — página de campanha, sem navegação do site */}
      <header className="border-b border-border">
        <div className="mx-auto max-w-[1200px] px-8 py-4 flex items-center justify-between">
          <Link href="/" aria-label="Wisdom Agency">
            <Logo className="h-8 w-auto" />
          </Link>
          <span className="text-xs uppercase tracking-widest" style={{ color: "var(--fg-4)" }}>
            Material gratuito
          </span>
        </div>
      </header>

      <main>
        {/* Hero + form */}
        <section className="relative overflow-hidden">
          <div className="aurora" aria-hidden="true" />
          <div className="relative mx-auto max-w-[1200px] px-8 py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
              <div>
                <span className="wa-section-eyebrow">
                  <span className="wa-section-eyebrow-dot" aria-hidden="true" />
                  Checklist em PDF · leitura de 15 min
                </span>
                <h1
                  className="mt-5 font-bold text-foreground"
                  style={{ fontSize: "clamp(32px, 6vw, 52px)", letterSpacing: "-0.03em", lineHeight: 1.06 }}
                >
                  Os 12 pontos onde contas de R$20k+/mês{" "}
                  <span style={{ color: "var(--primary)" }}>desperdiçam verba</span>
                </h1>
                <p className="mt-5 text-base md:text-lg leading-relaxed" style={{ color: "var(--fg-3)", maxWidth: 520 }}>
                  Cada ponto tem uma verificação de 2 minutos que você faz na própria conta — sem
                  ferramenta paga, sem depender de ninguém. Escrito por quem gerencia mídia paga de
                  verdade, não por quem vende curso.
                </p>

                {/* Prova social — números âncora */}
                <div className="mt-8 grid grid-cols-3 gap-px rounded-xl overflow-hidden border border-border" style={{ background: "var(--border)" }}>
                  {STATS.map((s) => (
                    <div key={s.value} className="p-4 md:p-5" style={{ background: "var(--card)" }}>
                      <div className="text-xl md:text-2xl font-extrabold" style={{ color: "var(--fg-1)", letterSpacing: "-0.02em" }}>
                        {s.value}
                      </div>
                      <div className="mt-1 text-[11px] md:text-xs leading-snug" style={{ color: "var(--fg-3)" }}>
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div id="form" className="lg:sticky lg:top-8">
                <LeadMagnetForm />
              </div>
            </div>
          </div>
        </section>

        {/* Preview dos 12 pontos */}
        <section className="border-t border-border" style={{ background: "var(--bg-0)" }}>
          <div className="mx-auto max-w-[1200px] px-8 py-16 md:py-20">
            <h2 className="wa-section-h2" style={{ fontSize: "clamp(26px, 4vw, 36px)" }}>
              O que você vai <span className="wa-grad">verificar</span>
            </h2>
            <p className="wa-section-sub">
              Os 12 pontos do checklist. Cada um com o erro, a verificação de 2 minutos e o custo
              típico de ignorar.
            </p>
            <ol className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-3">
              {POINTS.map((p, i) => (
                <li
                  key={p}
                  className="flex items-start gap-4 p-4 rounded-xl border border-border"
                  style={{ background: "var(--card)", boxShadow: "var(--inset-hairline)" }}
                >
                  <span
                    className="font-mono text-sm font-semibold flex-shrink-0 mt-0.5"
                    style={{ color: "var(--primary)", minWidth: 24 }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-relaxed" style={{ color: "var(--fg-2)" }}>
                    {p}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-[760px] px-8 py-16 md:py-20">
            <h2 className="wa-section-h2" style={{ fontSize: "clamp(26px, 4vw, 36px)" }}>
              Perguntas diretas, respostas diretas
            </h2>
            <div className="mt-8 flex flex-col gap-6">
              {FAQ.map((item) => (
                <div key={item.q} className="pb-6 border-b border-border last:border-b-0 last:pb-0">
                  <h3 className="text-base font-semibold text-foreground flex items-start gap-3">
                    <Check className="h-4 w-4 mt-1 flex-shrink-0" style={{ color: "var(--primary)" }} />
                    {item.q}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed pl-7" style={{ color: "var(--fg-3)" }}>
                    {item.a}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <a
                href="#form"
                className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-medium text-white transition-colors"
                style={{ background: "var(--primary)", boxShadow: "var(--shadow-glow)" }}
              >
                Baixar o checklist gratuito
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer mínimo */}
      <footer className="border-t border-border" style={{ background: "var(--bg-0, #07090D)" }}>
        <div className="mx-auto max-w-[1200px] px-8 py-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs" style={{ color: "var(--fg-4)" }}>
          <span>&copy; 2026 Wisdom Agency &middot; Lucas Guimarães</span>
          <Link href="/privacidade" className="hover:text-foreground underline">
            Política de privacidade
          </Link>
        </div>
      </footer>
    </div>
  )
}
