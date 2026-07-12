import type { Metadata } from "next"
import { Header } from "@/components/wisdom/header"
import { Footer } from "@/components/wisdom/footer"

export const metadata: Metadata = {
  title: "Política de privacidade — Wisdom Agency",
  description:
    "Como a Wisdom Agency coleta, usa e protege seus dados pessoais, em conformidade com a LGPD (Lei nº 13.709/2018).",
}

const sectionTitle = "mt-10 text-lg font-semibold text-foreground"
const paragraph = "mt-3 text-sm leading-relaxed"

export default function PrivacidadePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-[760px] px-8 py-16 md:py-24">
        <span className="wa-section-eyebrow">
          <span className="wa-section-eyebrow-dot" aria-hidden="true" />
          LGPD · Lei nº 13.709/2018
        </span>
        <h1
          className="mt-5 font-bold text-foreground"
          style={{ fontSize: "clamp(30px, 5vw, 44px)", letterSpacing: "-0.03em", lineHeight: 1.1 }}
        >
          Política de privacidade
        </h1>
        <p className="mt-4 text-sm" style={{ color: "var(--fg-4)" }}>
          Última atualização: 12 de julho de 2026
        </p>

        <div style={{ color: "var(--fg-2)" }}>
          <h2 className={sectionTitle}>1. Quem somos</h2>
          <p className={paragraph}>
            Wisdom Agency é a marca de Lucas Guimarães, especialista em growth marketing, com sede em
            Sorocaba, SP. Para fins da Lei Geral de Proteção de Dados (LGPD), o controlador dos dados
            tratados neste site é Lucas Guimarães, contato:{" "}
            <a href="mailto:lucaswmguimaraes@gmail.com" className="text-primary hover:underline">
              lucaswmguimaraes@gmail.com
            </a>
            .
          </p>

          <h2 className={sectionTitle}>2. Quais dados coletamos</h2>
          <p className={paragraph}>
            Coletamos apenas os dados que você informa nos formulários deste site: nome, email,
            telefone/WhatsApp (opcional), empresa (opcional), faixa de investimento em mídia
            (opcional) e a mensagem que você escreve. Também coletamos, de forma automática, dados de
            navegação por meio de cookies e tecnologias similares (páginas visitadas, origem do
            acesso, identificadores de anúncio), usados exclusivamente para mensuração.
          </p>

          <h2 className={sectionTitle}>3. Para que usamos os dados</h2>
          <p className={paragraph}>
            Usamos seus dados para: (a) entregar o material gratuito que você solicitou; (b) responder
            ao seu contato e, quando solicitado, agendar o diagnóstico gratuito; (c) enviar, no
            máximo, um follow-up relacionado ao material baixado; e (d) medir a performance das
            nossas campanhas de aquisição. Não vendemos seus dados. Não enviamos email em massa.
          </p>

          <h2 className={sectionTitle}>4. Base legal</h2>
          <p className={paragraph}>
            O tratamento se baseia no seu <strong className="text-foreground">consentimento</strong>{" "}
            (art. 7º, I, da LGPD), manifestado no envio voluntário dos formulários, e no legítimo
            interesse (art. 7º, IX) para a mensuração de campanhas. Você pode revogar o consentimento
            a qualquer momento pelo email indicado na seção 1.
          </p>

          <h2 className={sectionTitle}>5. Compartilhamento com terceiros</h2>
          <p className={paragraph}>
            Para mensuração de anúncios, eventos de conversão são compartilhados com a{" "}
            <strong className="text-foreground">Meta</strong> (Pixel e API de Conversões) e com o{" "}
            <strong className="text-foreground">Google</strong> (Google Tag Manager e Google
            Analytics). Nesses eventos, email e telefone são enviados apenas em formato
            criptografado (hash SHA-256), conforme prática padrão dessas plataformas. Os dados dos
            formulários são armazenados no Supabase (infraestrutura de banco de dados) e o site é
            hospedado na Vercel. Todos esses provedores operam sob seus próprios termos de proteção
            de dados.
          </p>

          <h2 className={sectionTitle}>6. Por quanto tempo guardamos</h2>
          <p className={paragraph}>
            Mantemos os dados de contato enquanto durar a relação comercial ou por até 24 meses após
            o último contato, o que ocorrer primeiro. Após esse prazo, os dados são excluídos ou
            anonimizados, salvo obrigação legal de retenção.
          </p>

          <h2 className={sectionTitle}>7. Seus direitos</h2>
          <p className={paragraph}>
            Nos termos do art. 18 da LGPD, você pode solicitar a qualquer momento: confirmação de que
            tratamos seus dados, acesso a eles, correção, anonimização, portabilidade, informação
            sobre compartilhamento, e eliminação dos dados tratados com base no consentimento. Para
            exercer qualquer direito, escreva para{" "}
            <a href="mailto:lucaswmguimaraes@gmail.com" className="text-primary hover:underline">
              lucaswmguimaraes@gmail.com
            </a>{" "}
            — respondemos em até 15 dias.
          </p>

          <h2 className={sectionTitle}>8. Cookies</h2>
          <p className={paragraph}>
            Usamos cookies de mensuração (Meta Pixel, Google Tag Manager, Vercel Analytics) para
            entender de onde vêm os visitantes e medir conversões. Você pode bloquear cookies nas
            configurações do seu navegador — o site continua funcionando normalmente.
          </p>

          <h2 className={sectionTitle}>9. Alterações nesta política</h2>
          <p className={paragraph}>
            Esta política pode ser atualizada para refletir mudanças no site ou na legislação. A data
            da última atualização aparece no topo da página.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
