import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, utmSource, utmMedium, utmCampaign } = await req.json()

    if (!name || !email || !phone) {
      return NextResponse.json({ error: "Nome, email e WhatsApp são obrigatórios" }, { status: 400 })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Email inválido" }, { status: 400 })
    }

    if (String(name).length > 100 || String(email).length > 200) {
      return NextResponse.json({ error: "Dados inválidos" }, { status: 400 })
    }

    // WhatsApp obrigatório: 10-11 dígitos (fixo/celular BR)
    const phoneClean = String(phone).replace(/\D/g, "")
    if (phoneClean.length < 10 || phoneClean.length > 11) {
      return NextResponse.json({ error: "Telefone inválido" }, { status: 400 })
    }

    const trimUtm = (v: unknown) => (v ? String(v).slice(0, 200) : null)

    const { error } = await supabase.from("lead_magnet_leads").insert([
      {
        name: String(name).trim(),
        email: String(email).trim().toLowerCase(),
        phone: phoneClean,
        material: "checklist_desperdicio",
        utm_source: trimUtm(utmSource),
        utm_medium: trimUtm(utmMedium),
        utm_campaign: trimUtm(utmCampaign),
      },
    ])

    if (error) {
      console.error("[lead-magnet] supabase error:", error.message)
      return NextResponse.json({ error: "Erro ao salvar lead" }, { status: 500 })
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: "Erro interno" }, { status: 500 })
  }
}
