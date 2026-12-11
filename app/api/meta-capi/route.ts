import { NextRequest, NextResponse } from "next/server"
import { createHash } from "crypto"

const PIXEL_ID = process.env.META_PIXEL_ID!
const ACCESS_TOKEN = process.env.META_CAPI_ACCESS_TOKEN!
// v19 foi descontinuada; versão configurável para não quebrar na próxima troca
const GRAPH_VERSION = process.env.META_GRAPH_VERSION || "v24.0"

// Lead = brief do site · Contact = clique em WhatsApp/e-mail · CompleteRegistration = checklist
const ALLOWED_EVENTS = new Set(["Lead", "Contact", "CompleteRegistration"])
const REQUIRES_EMAIL = new Set(["Lead", "CompleteRegistration"])

const ALLOWED_HOSTS = ["wisdom-agency.vercel.app", "localhost"]

// Rate limit simples por IP (memória da instância; suficiente contra abuso casual)
const hits = new Map<string, { n: number; t: number }>()
function rateLimited(ip: string): boolean {
  const now = Date.now()
  const h = hits.get(ip)
  if (!h || now - h.t > 60_000) {
    hits.set(ip, { n: 1, t: now })
    return false
  }
  h.n += 1
  return h.n > 20
}

function originAllowed(req: NextRequest): boolean {
  const origin = req.headers.get("origin") || req.headers.get("referer") || ""
  try {
    const host = new URL(origin).hostname
    // produção, localhost e prévias da Vercel deste projeto
    return (
      ALLOWED_HOSTS.includes(host) ||
      (host.endsWith(".vercel.app") && (host.startsWith("v0-wisdom-agency") || host.startsWith("wisdom-agency")))
    )
  } catch {
    return false
  }
}

function sha256(value: string): string {
  return createHash("sha256").update(value.trim().toLowerCase()).digest("hex")
}

export async function POST(req: NextRequest) {
  try {
    if (!originAllowed(req)) {
      return NextResponse.json({ error: "origem não permitida" }, { status: 403 })
    }
    const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown"
    if (rateLimited(ip)) {
      return NextResponse.json({ error: "muitas requisições" }, { status: 429 })
    }

    const {
      eventName = "Lead",
      eventId,
      contentName,
      contentCategory,
      name,
      email,
      phone,
      spend,
      sourceUrl,
      clientUserAgent,
      fbp,
      fbc,
    } = await req.json()

    if (!ALLOWED_EVENTS.has(eventName)) {
      return NextResponse.json({ error: "evento não permitido" }, { status: 400 })
    }
    if (REQUIRES_EMAIL.has(eventName) && !email) {
      return NextResponse.json({ error: "email obrigatório" }, { status: 400 })
    }

    const userData: Record<string, string> = {}
    if (email) userData.em = sha256(String(email))
    // Telefone melhora o match quality — normaliza para E.164 BR (55 + DDD + número)
    if (phone) {
      const digits = String(phone).replace(/\D/g, "")
      if (digits.length >= 10 && digits.length <= 11) userData.ph = sha256(`55${digits}`)
    }
    const nameParts = String(name || "").trim().split(" ").filter(Boolean)
    if (nameParts[0]) userData.fn = sha256(nameParts[0])
    if (nameParts.length > 1) userData.ln = sha256(nameParts.slice(1).join(" "))
    if (ip !== "unknown") userData.client_ip_address = ip
    if (clientUserAgent) userData.client_user_agent = String(clientUserAgent).slice(0, 400)
    if (fbp) userData.fbp = String(fbp)
    if (fbc) userData.fbc = String(fbc)

    const payload = {
      data: [
        {
          event_name: eventName,
          // event_id compartilhado com o Pixel (browser) para desduplicação no Meta
          ...(eventId ? { event_id: String(eventId).slice(0, 100) } : {}),
          event_time: Math.floor(Date.now() / 1000),
          event_source_url: sourceUrl ? String(sourceUrl).slice(0, 500) : "https://wisdom-agency.vercel.app",
          action_source: "website",
          user_data: userData,
          custom_data: {
            content_name: contentName ? String(contentName).slice(0, 100) : "contato_site",
            content_category: contentCategory ? String(contentCategory).slice(0, 100) : "site",
            ...(spend ? { spend_range: String(spend).slice(0, 40) } : {}),
          },
        },
      ],
    }

    const response = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/${PIXEL_ID}/events?access_token=${ACCESS_TOKEN}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    )

    const result = await response.json()

    if (!response.ok) {
      console.error("[meta-capi] error:", result)
      return NextResponse.json({ error: "Erro ao enviar para CAPI" }, { status: 500 })
    }

    return NextResponse.json({ ok: true, events_received: result.events_received })
  } catch (err) {
    console.error("[meta-capi] unexpected error:", err)
    return NextResponse.json({ error: "Erro interno" }, { status: 500 })
  }
}
