"use client"

import { useRef } from "react"
import { ArrowRight, Mail, X } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  SPEND_RANGES,
  buildWhatsAppUrl,
  ctaLabels,
  mailtoHref,
  trackContact,
  trackCtaOpen,
} from "@/lib/site-config"

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

type CtaSize = "md" | "lg" | "sm"

/**
 * CTA principal: abre um micro-qualificador (faixa de investimento, 1 toque)
 * e então o WhatsApp com a mensagem já preenchida.
 * Usa <dialog> nativo: acessível (foco, Esc) e sem dependência.
 */
export function WhatsAppCta({
  location,
  label = ctaLabels.primary,
  size = "lg",
  className,
  block = false,
}: {
  location: string
  label?: string
  size?: CtaSize
  className?: string
  block?: boolean
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  function open() {
    trackCtaOpen(location)
    dialogRef.current?.showModal()
  }

  function close() {
    dialogRef.current?.close()
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        className={cn("wa-cta-primary", `wa-cta--${size}`, block && "w-full", className)}
        aria-haspopup="dialog"
      >
        <WhatsAppIcon size={size === "sm" ? 16 : 18} />
        {label}
        <ArrowRight className="wa-cta-arrow" aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        className="wa-qualifier"
        aria-labelledby={`q-title-${location}`}
        onClick={(e) => {
          // clique no backdrop fecha
          if (e.target === dialogRef.current) close()
        }}
      >
        <div className="wa-qualifier__inner">
          <button type="button" className="wa-qualifier__close" onClick={close} aria-label="Fechar">
            <X className="h-4 w-4" />
          </button>
          <p className="wa-qualifier__eyebrow">Conversa de alinhamento</p>
          <h2 id={`q-title-${location}`} className="wa-qualifier__title">
            Quanto a sua operação investe hoje em mídia, por mês?
          </h2>
          <p className="wa-qualifier__sub">
            Assim eu já chego na conversa com o contexto certo. Um toque e o WhatsApp abre com a mensagem pronta.
          </p>
          <div className="wa-qualifier__grid">
            {SPEND_RANGES.map((r) => (
              <a
                key={r.value}
                href={buildWhatsAppUrl(r.value)}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-qualifier__option"
                onClick={() => {
                  trackContact("whatsapp", location, r.value)
                  close()
                }}
              >
                {r.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
          <div className="wa-qualifier__foot">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackContact("whatsapp", location)
                close()
              }}
            >
              Prefiro não informar
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={mailtoHref}
              onClick={() => {
                trackContact("email", `${location}_qualifier`)
                close()
              }}
            >
              Prefiro e-mail
            </a>
          </div>
        </div>
      </dialog>
    </>
  )
}

export function EmailCta({
  location,
  label = ctaLabels.email,
  variant = "link",
  className,
}: {
  location: string
  label?: string
  variant?: "link" | "outline"
  className?: string
}) {
  return (
    <a
      href={mailtoHref}
      onClick={() => trackContact("email", location)}
      className={cn(variant === "outline" ? "wa-cta-outline wa-cta--lg" : "wa-cta-link", className)}
    >
      <Mail className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  )
}
