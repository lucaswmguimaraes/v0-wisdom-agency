import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Cases de mídia paga e growth",
  description:
    "Resultados reais em healthtech, edtech, educação, serviços B2B e e-commerce: +329% de leads com −65% de CPL, +85% de receita com −13% de CPA, +30 mil leads por mês.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Cases | Wisdom Agency",
    description: "Campanhas reais, números com contexto: o que foi feito, como e em quanto tempo.",
    url: "https://wisdom-agency.vercel.app/portfolio",
  },
}

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children
}
