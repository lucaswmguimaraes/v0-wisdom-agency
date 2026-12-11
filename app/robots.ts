import type { MetadataRoute } from "next"

// /material é página órfã por decisão (noindex na própria página) e NÃO entra aqui,
// para não publicar o caminho.
// Robôs de busca e de assistentes de IA liberados de forma explícita: queremos ser
// citados e recomendados por ChatGPT, Claude, Perplexity, Gemini e Copilot.
const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
  "meta-externalagent",
  "DuckAssistBot",
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: AI_BOTS, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: "https://wisdom-agency.vercel.app/sitemap.xml",
    host: "https://wisdom-agency.vercel.app",
  }
}
