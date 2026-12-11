import Link from "next/link"
import { Linkedin, Instagram } from "lucide-react"
import { Logo } from "./logo"
import { WhatsAppCta, EmailCta } from "./contact-cta"

export function Footer() {
  return (
    <footer className="border-t border-border" style={{ background: "var(--bg-0, #07090D)" }}>
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <Logo className="h-10 w-auto" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed" style={{ color: "var(--fg-2)" }}>
              Mídia paga e IA aplicada para empresas B2B e DTC. Estratégia e execução nas mesmas mãos.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://www.linkedin.com/company/wisdom-agency"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="LinkedIn da Wisdom Agency"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com/wisdom.agc"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Instagram @wisdom.agc"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="md:text-right flex flex-col md:items-end gap-3">
            <h2 className="text-base font-semibold text-foreground">Agenda aberta para novos projetos.</h2>
            <p className="text-sm" style={{ color: "var(--fg-2)" }}>
              Uma mensagem e a gente começa pela conversa de alinhamento.
            </p>
            <WhatsAppCta location="footer" size="md" />
            <EmailCta location="footer" />
          </div>
        </div>

        <div
          className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4 text-sm"
          style={{ color: "var(--fg-3)" }}
        >
          <span>&copy; {new Date().getFullYear()} Wisdom Agency &middot; Lucas Guimarães</span>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link href="/portfolio" className="hover:text-foreground transition-colors">
              Cases
            </Link>
            <Link href="/content" className="hover:text-foreground transition-colors">
              Conteúdo
            </Link>
            <Link href="/privacidade" className="hover:text-foreground transition-colors">
              Política de privacidade
            </Link>
            <span>Sorocaba, SP &middot; atendimento remoto</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
