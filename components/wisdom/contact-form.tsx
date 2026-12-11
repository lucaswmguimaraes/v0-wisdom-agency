"use client"

import { useState } from "react"
import { ArrowRight, CheckCircle, Download } from "lucide-react"
import { WhatsAppIcon } from "@/components/wisdom/contact-cta"
import {
  SPEND_RANGES,
  buildWhatsAppUrl,
  ctaLabels,
  getCookie,
  newEventId,
  trackContact,
} from "@/lib/site-config"

type FormState = "idle" | "loading" | "success" | "error"

// Faixas do brief: as do micro-qualificador + o topo separado
const BRIEF_RANGES = [
  ...SPEND_RANGES.slice(0, 3).map((r) => r.value),
  "R$250k a R$1M",
  "Acima de R$1M",
]

/**
 * Brief assíncrono (4 campos). Gera Lead no Meta (Pixel via GTM + CAPI, mesmo event_id).
 */
export function ContactForm({ location = "brief" }: { location?: string }) {
  const [state, setState] = useState<FormState>("idle")
  const [errorMsg, setErrorMsg] = useState("")
  const [lead, setLead] = useState<{ name: string; spend: string } | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState("loading")
    setErrorMsg("")

    const form = e.currentTarget
    const get = (n: string) => (form.elements.namedItem(n) as HTMLInputElement | null)?.value ?? ""
    const data = {
      name: get("name"),
      email: get("email"),
      spend: get("spend"),
      message: get("message"),
      website: get("website"), // honeypot
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error("Erro no envio")

      const eventId = newEventId()
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({
        event: "wisdom_form_submit",
        event_id: eventId,
        cta_location: location,
        lead_name: data.name,
        lead_email: data.email,
        lead_spend: data.spend,
      })

      fetch("/api/meta-capi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventName: "Lead",
          eventId,
          contentName: "brief_site",
          contentCategory: location,
          name: data.name,
          email: data.email,
          spend: data.spend,
          sourceUrl: window.location.href,
          clientUserAgent: navigator.userAgent,
          fbp: getCookie("_fbp"),
          fbc: getCookie("_fbc"),
        }),
      }).catch(() => {})

      setLead({ name: data.name, spend: data.spend })
      setState("success")
    } catch {
      setState("error")
      setErrorMsg("Não consegui enviar agora. Me chama no WhatsApp ou por e-mail que eu respondo do mesmo jeito.")
    }
  }

  if (state === "success" && lead) {
    const small = lead.spend === "Até R$20k"
    const firstName = lead.name.trim().split(" ")[0]
    const waUrl = buildWhatsAppUrl(
      undefined,
      `Olá, Lucas. Aqui é ${firstName}, acabei de enviar um brief pelo site da Wisdom (investimento: ${lead.spend}). Podemos adiantar por aqui?`,
    )
    return (
      <div className="v3-brief-success" role="status">
        <div className="flex items-start gap-3">
          <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: "var(--wa-success)" }} />
          <div>
            <p className="text-foreground font-medium">Brief recebido, {firstName}.</p>
            <p className="text-sm mt-1" style={{ color: "var(--fg-2)" }}>
              {small
                ? "Respondo até o próximo dia útil no e-mail que você deixou. Enquanto isso, o checklist dos 12 pontos costuma resolver boa parte do desperdício em contas desse porte."
                : "Respondo até o próximo dia útil no e-mail que você deixou. Se quiser adiantar, me chama no WhatsApp."}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 pt-4">
          {small && (
            <a href="/material" className="wa-cta-outline wa-cta--md">
              <Download className="h-4 w-4" aria-hidden="true" />
              Baixar o checklist
            </a>
          )}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContact("whatsapp", `${location}_success`, lead.spend)}
            className="wa-cta-primary wa-cta--md"
          >
            <WhatsAppIcon size={16} />
            Continuar no WhatsApp
          </a>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate={false}>
      {/* Honeypot: invisível para pessoas, preenchido por robôs */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor={`${location}-website`}>Site</label>
        <input id={`${location}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${location}-name`} className="text-sm font-medium text-foreground">
            Nome
          </label>
          <input
            id={`${location}-name`}
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Seu nome"
            className="input-field w-full"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${location}-email`} className="text-sm font-medium text-foreground">
            E-mail profissional
          </label>
          <input
            id={`${location}-email`}
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            placeholder="voce@empresa.com"
            className="input-field w-full"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${location}-spend`} className="text-sm font-medium text-foreground">
          Investimento mensal em mídia
        </label>
        <select id={`${location}-spend`} name="spend" required defaultValue="" className="input-field w-full v3-select">
          <option value="" disabled>
            Selecione uma faixa
          </option>
          {BRIEF_RANGES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${location}-message`} className="text-sm font-medium text-foreground">
          Contexto em 2 linhas <span style={{ color: "var(--fg-3)", fontWeight: 400 }}>(opcional)</span>
        </label>
        <textarea
          id={`${location}-message`}
          name="message"
          rows={3}
          maxLength={2000}
          placeholder="Ex.: o CPA subiu 40% desde setembro e a Performance Max está disputando a busca de marca."
          className="input-field w-full"
          style={{ resize: "none", lineHeight: 1.6 }}
        />
      </div>

      {state === "error" && (
        <p className="text-sm" role="alert" style={{ color: "var(--wa-danger-light)" }}>
          {errorMsg}
        </p>
      )}

      <div className="flex flex-col gap-2">
        <button type="submit" disabled={state === "loading"} className="wa-cta-primary wa-cta--lg w-full sm:w-fit">
          {state === "loading" ? "Enviando..." : ctaLabels.brief}
          {state !== "loading" && <ArrowRight className="wa-cta-arrow" aria-hidden="true" />}
        </button>
        <p className="text-xs" style={{ color: "var(--fg-3)" }}>
          Resposta pessoal em até 1 dia útil. Sem lista de e-mail. Ao enviar, você concorda com a{" "}
          <a href="/privacidade" className="underline hover:text-foreground">
            política de privacidade
          </a>
          .
        </p>
      </div>
    </form>
  )
}
