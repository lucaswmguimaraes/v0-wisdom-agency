"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useEffect, useState } from "react"
import { Logo } from "./logo"
import { WhatsAppCta, EmailCta } from "./contact-cta"

const navItems = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/#cases", label: "Cases" },
  { href: "/#na-pratica", label: "Na prática" },
  { href: "/#como-funciona", label: "Como funciona" },
  { href: "/#faq", label: "FAQ" },
  { href: "/content", label: "Conteúdo" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)

  // Some ao rolar para baixo, volta fixo assim que a pessoa rola para cima.
  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false
    const update = () => {
      const y = window.scrollY
      setScrolled(y > 8)
      const delta = y - lastY
      if (y < 120) setHidden(false)
      else if (delta > 6) setHidden(true)
      else if (delta < -6) setHidden(false)
      if (Math.abs(delta) > 6) lastY = y
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className={`v3-header ${scrolled ? "is-scrolled" : ""} ${hidden && !mobileMenuOpen ? "is-hidden" : ""}`}>
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <div className="flex h-[68px] items-center gap-8">
          <Link href="/" className="flex-shrink-0" aria-label="Wisdom Agency, página inicial">
            <Logo className="h-9 w-auto" />
          </Link>

          <nav className="hidden lg:flex items-center gap-7 flex-1" aria-label="Principal">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="v3-nav-link">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-5">
            <EmailCta location="header" label="E-mail" />
            <WhatsAppCta location="header" size="sm" />
          </div>

          <button
            className="lg:hidden p-2 text-muted-foreground hover:text-foreground min-h-[44px] min-w-[44px] flex items-center justify-center ml-auto"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div id="mobile-nav" className="lg:hidden py-4 border-t border-border/40">
            <nav className="flex flex-col gap-1" aria-label="Principal">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="v3-nav-link px-2 py-3 min-h-[44px] flex items-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-3 flex flex-col gap-3">
                <WhatsAppCta location="header_mobile" block />
                <EmailCta location="header_mobile" className="justify-center" />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
