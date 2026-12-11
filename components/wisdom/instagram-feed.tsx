import Image from "next/image"
import { Instagram } from "lucide-react"

const IG_URL = "https://instagram.com/wisdom.agc"

const POSTS = [1, 2, 3, 4, 5, 6, 7].map((n) => ({
  src: `/instagram/post-${n}.webp`,
  alt: `Post ${n} da Wisdom no Instagram`,
}))

/** Faixa de posts reais do Instagram, rolando em loop (pausa no hover). */
export function InstagramFeed() {
  return (
    <div className="ig">
      <div className="ig-rail">
        <div className="ig-track">
          {[0, 1].map((copy) =>
            POSTS.map((p, i) => (
              <a
                key={`${copy}-${i}`}
                href={IG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ig-tile"
                aria-hidden={copy === 1 || undefined}
                tabIndex={copy === 1 ? -1 : undefined}
              >
                <Image src={p.src} alt={copy === 1 ? "" : p.alt} width={480} height={600} sizes="240px" loading="lazy" />
                <span className="ig-tile__over" aria-hidden="true">
                  <Instagram className="h-6 w-6" />
                </span>
              </a>
            )),
          )}
        </div>
      </div>
      <div className="ig-cta">
        <a href={IG_URL} target="_blank" rel="noopener noreferrer" className="ig-follow">
          <Instagram className="h-4 w-4" aria-hidden="true" />
          Seguir @wisdom.agc no Instagram
        </a>
      </div>
    </div>
  )
}
