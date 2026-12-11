// Configuração central de contato e CTAs.
// Decisão 11/12/2026: sem agendamento direto na agenda e sem "diagnóstico gratuito".
// O primeiro contato é uma "conversa de alinhamento" por WhatsApp (principal) ou e-mail.

export const WHATSAPP_NUMBER = "5511987337655"

// E-mail de contato vem do ambiente (Vercel → Settings → Environment Variables).
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? ""

export const ctaLabels = {
  primary: "Iniciar conversa",
  primaryMicro: "WhatsApp · resposta pessoal em até 1 dia útil",
  email: "Prefiro e-mail",
  emailLong: "Escrever por e-mail",
  brief: "Enviar brief",
  cases: "Ver cases",
} as const

/** Faixas de investimento mensal usadas no micro-qualificador e no brief. */
export const SPEND_RANGES = [
  { value: "Até R$20k", label: "Até R$20 mil", phrase: "até R$20 mil" },
  { value: "R$20k a R$50k", label: "R$20 a 50 mil", phrase: "entre R$20 e 50 mil" },
  { value: "R$50k a R$250k", label: "R$50 a 250 mil", phrase: "entre R$50 e 250 mil" },
  { value: "Acima de R$250k", label: "Acima de R$250 mil", phrase: "acima de R$250 mil" },
] as const

const NEUTRAL_MESSAGE =
  "Olá, Lucas. Vim pelo site da Wisdom e queria uma conversa de alinhamento sobre a mídia paga da nossa operação."

export function buildWhatsAppMessage(spend?: string): string {
  if (!spend) return NEUTRAL_MESSAGE
  if (spend === "Até R$20k") {
    return "Olá, Lucas. Vim pelo site da Wisdom. Investimos até R$20 mil por mês em mídia e queria entender por onde começar."
  }
  const range = SPEND_RANGES.find((r) => r.value === spend)?.phrase ?? spend
  return `Olá, Lucas. Vim pelo site da Wisdom. Investimos hoje ${range} por mês em mídia e queria uma conversa de alinhamento sobre a nossa operação.`
}

export function buildWhatsAppUrl(spend?: string, customMessage?: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(customMessage ?? buildWhatsAppMessage(spend))}`
}

export const whatsappUrl = buildWhatsAppUrl()

const EMAIL_SUBJECT = "Conversa de alinhamento | [Empresa]"
const EMAIL_BODY =
  "Olá, Lucas.\n\nEmpresa e site: \nInvestimento mensal em mídia: \nCanais ativos: \nO que quero resolver: \nMelhor horário para conversar: \n"

export const mailtoHref = CONTACT_EMAIL
  ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(EMAIL_BODY)}`
  : "/#contato"

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[]
  }
}

export function newEventId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID()
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export function getCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"))
  return match ? match[2] : undefined
}

/**
 * Clique em canal de contato (WhatsApp ou e-mail).
 * dataLayer: wisdom_whatsapp_click | wisdom_email_click → tag Meta Contact (GTM).
 * O mesmo event_id vai para a CAPI (sem PII) para o Meta desduplicar.
 */
export function trackContact(channel: "whatsapp" | "email", location: string, spend?: string) {
  if (typeof window === "undefined") return
  const eventId = newEventId()
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    event: channel === "whatsapp" ? "wisdom_whatsapp_click" : "wisdom_email_click",
    contact_channel: channel,
    cta_location: location,
    event_id: eventId,
    ...(spend ? { lead_spend: spend } : {}),
  })
  const body = JSON.stringify({
    eventName: "Contact",
    eventId,
    contentName: channel,
    contentCategory: location,
    spend,
    sourceUrl: window.location.href,
    clientUserAgent: navigator.userAgent,
    fbp: getCookie("_fbp"),
    fbc: getCookie("_fbc"),
  })
  // keepalive: a aba pode trocar para o WhatsApp/e-mail antes da resposta
  fetch("/api/meta-capi", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {})
}

/** Abertura do micro-qualificador (só análise, sem tag de conversão). */
export function trackCtaOpen(location: string) {
  if (typeof window === "undefined") return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: "wisdom_cta_open", cta_location: location })
}
