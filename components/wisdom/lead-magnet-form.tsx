"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { buildWhatsAppUrl, trackContact } from "@/lib/site-config"
import { WhatsAppIcon } from "@/components/wisdom/contact-cta"

type FormState = "idle" | "loading" | "success" | "error"

const PDF_URL = "/downloads/checklist-12-pontos-desperdicio-wisdom.pdf"

function getCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"))
  return match ? match[2] : undefined
}

// Máscara BR: (15) 99999-9999 — formata conforme digita, aceita fixo e celular
function formatPhoneBR(value: string): string {
  const d = value.replace(/\D/g, "").slice(0, 11)
  if (d.length === 0) return ""
  if (d.length <= 2) return `(${d}`
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export function LeadMagnetForm() {
  const [state, setState] = useState<FormState>("idle")
  const [errorMsg, setErrorMsg] = useState("")
  const [phone, setPhone] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    // WhatsApp obrigatório: 10-11 dígitos (fixo/celular BR)
    const phoneDigits = phone.replace(/\D/g, "")
    if (phoneDigits.length < 10 || phoneDigits.length > 11) {
      setState("error")
      setErrorMsg("Informe um WhatsApp válido com DDD, ex.: (15) 99999-9999.")
      return
    }

    setState("loading")
    setErrorMsg("")

    const form = e.currentTarget
    const params = new URLSearchParams(window.location.search)
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: phone,
      utmSource: params.get("utm_source") || undefined,
      utmMedium: params.get("utm_medium") || undefined,
      utmCampaign: params.get("utm_campaign") || undefined,
    }

    try {
      const res = await fetch("/api/lead-magnet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!res.ok) throw new Error("Erro no envio")

      // event_id único compartilhado entre Pixel (via GTM) e CAPI — desduplicação no Meta
      const eventId = crypto.randomUUID()

      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({
        event: "wisdom_leadmagnet_submit",
        lead_name: data.name,
        lead_email: data.email,
        event_id: eventId,
      })

      // Fire Meta CAPI — Lead (non-blocking)
      fetch("/api/meta-capi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // CompleteRegistration = download do material; "Lead" fica reservado ao form principal (pedido de diagnóstico)
          eventName: "CompleteRegistration",
          eventId,
          contentName: "checklist_desperdicio",
          contentCategory: "lead_magnet",
          name: data.name,
          email: data.email,
          phone: data.phone || undefined,
          sourceUrl: window.location.href,
          clientUserAgent: navigator.userAgent,
          fbp: getCookie("_fbp"),
          fbc: getCookie("_fbc"),
        }),
      }).catch((err) => console.warn("[meta-capi] lead magnet error:", err))

      setState("success")
    } catch {
      setState("error")
      setErrorMsg("Algo deu errado. Tente novamente em alguns segundos.")
    }
  }

  if (state === "success") {
    return (
      <div className="flex flex-col gap-5 p-6 rounded-xl bg-card border border-border" style={{ boxShadow: "var(--shadow-sm), var(--inset-hairline)" }}>
        <div className="flex items-start gap-3">
          <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: "var(--wa-success)" }} />
          <div>
            <p className="text-foreground font-medium">Pronto. Seu checklist está liberado.</p>
            <p className="text-sm text-muted-foreground mt-1">
              Baixe agora e reserve 30 minutos para percorrer os 12 pontos na sua conta.
            </p>
          </div>
        </div>

        <Button asChild size="lg" className="w-full sm:w-fit">
          <a href={PDF_URL} download>
            <Download className="mr-2 h-4 w-4" />
            Baixar o checklist (PDF)
          </a>
        </Button>

        <div className="flex flex-col gap-2 pt-3 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Quer uma segunda opinião sobre o que encontrou na sua conta? Me chama.
          </p>
          <a
            href={buildWhatsAppUrl(undefined, "Olá, Lucas. Baixei o checklist dos 12 pontos e queria conversar sobre o que encontrei na nossa conta.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContact("whatsapp", "material_success")}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline w-fit"
          >
            <WhatsAppIcon size={16} />
            Conversar no WhatsApp
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6 rounded-xl bg-card border border-border" style={{ boxShadow: "var(--shadow-sm), var(--inset-hairline)" }}>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="lm-name" className="text-sm font-medium text-foreground">
          Nome
        </label>
        <input
          id="lm-name"
          name="name"
          type="text"
          required
          maxLength={100}
          placeholder="Seu nome"
          className="input-field w-full"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="lm-email" className="text-sm font-medium text-foreground">
          Email
        </label>
        <input
          id="lm-email"
          name="email"
          type="email"
          required
          maxLength={200}
          placeholder="voce@empresa.com"
          className="input-field w-full"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="lm-phone" className="text-sm font-medium text-foreground">
          WhatsApp
        </label>
        <input
          id="lm-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          value={phone}
          onChange={(e) => setPhone(formatPhoneBR(e.target.value))}
          placeholder="(15) 99999-9999"
          className="input-field w-full"
        />
      </div>

      {state === "error" && (
        <p className="text-sm" style={{ color: "var(--wa-danger)" }}>{errorMsg}</p>
      )}

      <Button type="submit" size="lg" disabled={state === "loading"} className="w-full">
        {state === "loading" ? "Liberando..." : "Baixar o checklist gratuito"}
        {state !== "loading" && <ArrowRight className="ml-2 h-4 w-4" />}
      </Button>

      <p className="text-xs leading-relaxed" style={{ color: "var(--fg-4)" }}>
        Sem spam. Ao enviar, você concorda com a{" "}
        <Link href="/privacidade" className="underline hover:text-foreground" style={{ color: "var(--fg-3)" }}>
          política de privacidade
        </Link>
        .
      </p>
    </form>
  )
}
