"use client"

import { useEffect, useState } from "react"
import { Mail } from "lucide-react"
import { WhatsAppCta } from "./contact-cta"
import { mailtoHref, trackContact } from "@/lib/site-config"

/**
 * Barra de CTA fixa no rodapé — só mobile.
 * Aparece depois que o hero sai de vista e some na seção de contato (já tem os CTAs).
 */
export function MobileStickyCta() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let raf = 0
    function onScroll() {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const contact = document.getElementById("contato")
        const inContact = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.6 : false
        setVisible(window.scrollY > 700 && !inContact)
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className={`wa-sticky-cta md:hidden ${visible ? "is-visible" : ""}`} inert={!visible}>
      <div className="flex-1">
        <WhatsAppCta location="sticky_bar" size="md" block />
      </div>
      <a
        href={mailtoHref}
        onClick={() => trackContact("email", "sticky_bar")}
        aria-label="Escrever por e-mail"
        className="wa-cta-outline inline-flex items-center justify-center"
        style={{ minHeight: 48, minWidth: 48, padding: 0 }}
      >
        <Mail className="h-5 w-5" />
      </a>
    </div>
  )
}
