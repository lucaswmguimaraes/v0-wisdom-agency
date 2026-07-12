"use client"

import { useState } from "react"

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[]
  }
}
import { ArrowRight, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

type FormState = "idle" | "loading" | "success" | "error"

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

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle")
  const [errorMsg, setErrorMsg] = useState("")
  const [phone, setPhone] = useState("")
  const [leadData, setLeadData] = useState<{ name: string; email: string; company: string; spend: string } | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState("loading")
    setErrorMsg("")

    const form = e.currentTarget
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: phone,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      spend: (form.elements.namedItem("spend") as HTMLSelectElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!res.ok) throw new Error("Erro no envio")

      // Salva dados do lead para reusar no clique do WhatsApp
      setLeadData({ name: data.name, email: data.email, company: data.company, spend: data.spend })

      // Push rich dataLayer event
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({
        event: "wisdom_form_submit",
        lead_name: data.name,
        lead_email: data.email,
        lead_company: data.company || undefined,
        lead_spend: data.spend,
      })

      // Fire Meta CAPI — Lead (non-blocking)
      fetch("/api/meta-capi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventName: "Lead",
          name: data.name,
          email: data.email,
          phone: data.phone || undefined,
          spend: data.spend,
          sourceUrl: window.location.href,
          clientUserAgent: navigator.userAgent,
          fbp: getCookie("_fbp"),
          fbc: getCookie("_fbc"),
        }),
      }).catch((err) => console.warn("[meta-capi] client error:", err))

      setState("success")
    } catch {
      setState("error")
      setErrorMsg("Algo deu errado. Tente novamente ou me chame no LinkedIn.")
    }
  }

  function handleWhatsAppClick() {
    if (!leadData) return

    // Push dataLayer com dados do lead no clique do WhatsApp
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({
      event: "wisdom_whatsapp_click",
      lead_name: leadData.name,
      lead_email: leadData.email,
      lead_company: leadData.company || undefined,
      lead_spend: leadData.spend,
    })

    // Fire Meta CAPI — Contact (non-blocking)
    fetch("/api/meta-capi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventName: "Contact",
        name: leadData.name,
        email: leadData.email,
        spend: leadData.spend,
        sourceUrl: window.location.href,
        clientUserAgent: navigator.userAgent,
        fbp: getCookie("_fbp"),
        fbc: getCookie("_fbc"),
      }),
    }).catch((err) => console.warn("[meta-capi] whatsapp error:", err))
  }

  if (state === "success") {
    const whatsappUrl =
      "https://wa.me/5511987337655?text=" +
      encodeURIComponent(
        "Oi, acabei de preencher o formulário no site da Wisdom Agency e gostaria de conversar!"
      )

    return (
      <div className="flex flex-col gap-4 p-6 rounded-xl bg-card border border-border">
        <div className="flex items-start gap-3">
          <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: "var(--wa-success)" }} />
          <div>
            <p className="text-foreground font-medium">Mensagem recebida.</p>
            <p className="text-sm text-muted-foreground mt-1">
              Resposta em até 24h. Enquanto isso, você pode nos seguir no{" "}
              <a
                href="https://www.linkedin.com/company/wisdom-agency"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                LinkedIn
              </a>.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-2 border-t border-border">
          <p className="text-sm text-muted-foreground">Prefere falar agora?</p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white w-fit transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#25D366" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Iniciar conversa no WhatsApp
          </a>
        </div>
      </div>
    )
  }

  const selectStyle: React.CSSProperties = {
    width: "100%",
    minHeight: 44,
    borderRadius: 6,
    border: "1px solid var(--wa-border)",
    background: "#10151C",
    color: "#F7F9FC",
    padding: "0 12px",
    fontSize: 15,
    cursor: "pointer",
    appearance: "auto" as const,
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm font-medium text-foreground">
            Nome
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={100}
            placeholder="Seu nome"
            className="input-field w-full"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-foreground">
            Email profissional
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={200}
            placeholder="voce@empresa.com"
            className="input-field w-full"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="phone" className="text-sm font-medium text-foreground">
          WhatsApp / telefone{" "}
          <span className="text-muted-foreground font-normal">(opcional)</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(formatPhoneBR(e.target.value))}
          placeholder="(15) 99999-9999"
          className="input-field w-full"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="company" className="text-sm font-medium text-foreground">
          Empresa / URL do site{" "}
          <span className="text-muted-foreground font-normal">(opcional)</span>
        </label>
        <input
          id="company"
          name="company"
          type="text"
          maxLength={200}
          placeholder="Acme Inc. ou acme.com"
          className="input-field w-full"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="spend" className="text-sm font-medium text-foreground">
          Investimento mensal em anúncios
        </label>
        <select id="spend" name="spend" required defaultValue="" style={selectStyle}>
          <option value="" disabled style={{ background: "#10151C", color: "#94A3B8" }}>Selecione uma faixa</option>
          <option value="Abaixo de R$20k" style={{ background: "#10151C", color: "#F7F9FC" }}>Abaixo de R$20k</option>
          <option value="R$20k – R$50k" style={{ background: "#10151C", color: "#F7F9FC" }}>R$20k – R$50k</option>
          <option value="R$50k – R$250k" style={{ background: "#10151C", color: "#F7F9FC" }}>R$50k – R$250k</option>
          <option value="R$250k – R$1M" style={{ background: "#10151C", color: "#F7F9FC" }}>R$250k – R$1M</option>
          <option value="R$1M+" style={{ background: "#10151C", color: "#F7F9FC" }}>R$1M+</option>
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-medium text-foreground">
          O que você está tentando resolver?{" "}
          <span className="text-muted-foreground font-normal">(opcional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          maxLength={2000}
          placeholder="CPA subiu 40% desde a última atualização, Performance Max está comendo busca de marca..."
          style={{
            width: "100%",
            borderRadius: 6,
            border: "1px solid var(--wa-border)",
            background: "var(--wa-bg)",
            color: "var(--fg-1)",
            padding: "8px 12px",
            fontSize: 14,
            lineHeight: 1.6,
            resize: "none",
          }}
        />
      </div>

      {state === "error" && (
        <p className="text-sm" style={{ color: "var(--wa-danger)" }}>{errorMsg}</p>
      )}

      <div className="flex flex-col gap-2">
        <Button type="submit" size="lg" disabled={state === "loading"} className="w-fit">
          {state === "loading" ? "Enviando..." : "Agendar call"}
          {state !== "loading" && <ArrowRight className="ml-2 h-4 w-4" />}
        </Button>
        <p className="text-xs" style={{ color: "var(--fg-4)" }}>
          Resposta em até 24h. Sem spam. Ao enviar, você concorda com a{" "}
          <a href="/privacidade" className="underline hover:text-foreground" style={{ color: "var(--fg-3)" }}>
            política de privacidade
          </a>
          .
        </p>
      </div>
    </form>
  )
}
