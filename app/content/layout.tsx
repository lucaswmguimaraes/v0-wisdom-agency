import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Conteúdo sobre mídia paga e IA aplicada",
  description:
    "Artigos práticos sobre Google Ads, Meta Ads, lances, tracking e IA aplicada a marketing de performance, escritos por quem opera as contas.",
  alternates: { canonical: "/content" },
}

export default function ContentLayout({ children }: { children: React.ReactNode }) {
  return children
}
