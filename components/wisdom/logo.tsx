// Logo Wisdom Agency · símbolo "Folded Ribbon" (v2, 06/12/2026).
// Geometria gerada por cerebro/clientes/_minha-empresa/logo-v2/final/build_logo.py — não editar à mão.
interface LogoProps {
  variant?: "mark" | "lockup"
  className?: string
}

const FONT = "var(--font-geist), system-ui, sans-serif"

export function Logo({ variant = "lockup", className }: LogoProps) {
  if (variant === "mark") {
    return <LogoMark className={className} />
  }

  return (
    <svg
      viewBox="0 0 499 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Wisdom Agency"
    >
      <polygon points="69.3,30.7 98.3,30.7 133.0,106.0 103.9,106.0" fill="#8A94A6"/>
        <polygon points="0.0,30.7 29.0,30.7 63.7,106.0 34.6,106.0" fill="#F7F9FC"/>
        <polygon points="69.3,30.7 98.3,30.7 63.7,106.0 34.6,106.0" fill="#F7F9FC"/>
        <polygon points="103.9,106.0 133.0,106.0 175.3,14.0 146.3,14.0" fill="#F7F9FC"/>
        <polygon points="49.2,74.4 34.6,106.0 63.7,106.0" fill="#8A94A6"/>
        <polygon points="146.3,14.0 175.3,14.0 166.6,32.9" fill="#3B82F6"/>
      <text x="209.3" y="72" fontFamily={FONT} fontSize="70" fontWeight="700" letterSpacing="-2.2" fill="#F7F9FC">
        wisdom
      </text>
      <rect x="471.3" y="58" width="14" height="14" fill="#3B82F6" />
      <text x="212.3" y="112" fontFamily={FONT} fontSize="34" fontWeight="500" letterSpacing="9.5" fill="#8A94A6">
        agency
      </text>
    </svg>
  )
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-label="Wisdom Agency">
      <rect width="48" height="48" rx="10" fill="#0B0F14" />
      <polygon points="20.4,18.2 26.1,18.2 32.9,33.1 27.2,33.1" fill="#8A94A6"/>
        <polygon points="6.7,18.2 12.4,18.2 19.3,33.1 13.6,33.1" fill="#F7F9FC"/>
        <polygon points="20.4,18.2 26.1,18.2 19.3,33.1 13.6,33.1" fill="#F7F9FC"/>
        <polygon points="27.2,33.1 32.9,33.1 41.3,14.9 35.6,14.9" fill="#F7F9FC"/>
        <polygon points="16.4,26.8 13.6,33.1 19.3,33.1" fill="#8A94A6"/>
        <polygon points="35.6,14.9 41.3,14.9 39.6,18.7" fill="#3B82F6"/>
    </svg>
  )
}
