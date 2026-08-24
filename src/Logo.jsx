import { useId } from 'react'

/**
 * La marque, en SVG inline.
 *
 * Même tracé que `public/logo.svg` et que le composant du même nom dans
 * l'application : le F de Finances, en or, avec une arête de lumière blanche
 * obtenue en décalant la lettre sur son propre contour clair.
 *
 * Chaque instance tire ses propres identifiants de dégradé : deux marques sur
 * une même page partageraient sinon le premier dégradé déclaré, et l'une des
 * deux perdrait son or.
 */

const LETTER =
  'M 326 286 L 698 286 L 672 394 L 434 394 L 434 450 L 630 450 ' +
  'L 604 558 L 434 558 L 434 734 L 326 734 Z'

export function Logo({ size = 40, className }) {
  // `useId` plutôt qu'un compteur de module : deux marques sur une même page
  // partageraient sinon le premier dégradé déclaré, et incrémenter une variable
  // pendant le rendu est un effet de bord , le rendu doit rester pur.
  const id = useId().replace(/:/g, '')

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 1024 1024"
      className={className}
      role="img"
      aria-label="Finances"
    >
      <defs>
        <linearGradient id={`${id}-gold`} x1="0.12" y1="0" x2="0.72" y2="1">
          <stop offset="0" stopColor="#B58A32" />
          <stop offset="0.18" stopColor="#E3C173" />
          <stop offset="0.34" stopColor="#FDF0CF" />
          <stop offset="0.46" stopColor="#E9C87E" />
          <stop offset="0.62" stopColor="#B98F35" />
          <stop offset="0.78" stopColor="#8A6520" />
          <stop offset="0.90" stopColor="#C9A24A" />
          <stop offset="1" stopColor="#8F6A24" />
        </linearGradient>
        <linearGradient id={`${id}-tile`} x1="0" y1="0" x2="0.55" y2="1">
          <stop offset="0" stopColor="#26262A" />
          <stop offset="0.55" stopColor="#161618" />
          <stop offset="1" stopColor="#0D0D0F" />
        </linearGradient>
      </defs>

      <rect x="96" y="96" width="832" height="832" rx="196" fill={`url(#${id}-tile)`} />
      <rect
        x="99" y="99" width="826" height="826" rx="193" fill="none"
        stroke={`url(#${id}-gold)`} strokeOpacity="0.42" strokeWidth="5"
      />
      <g transform="translate(-5 -5)">
        <path d={LETTER} fill="#F6EFDD" />
        <g transform="translate(11 11)">
          <path d={LETTER} fill={`url(#${id}-gold)`} />
        </g>
      </g>
    </svg>
  )
}

/** La lettre seule, sans carreau , pour les filigranes et les puces. */
export function Glyph({ size = 18, className }) {
  const id = useId().replace(/:/g, '')

  return (
    <svg width={size} height={size} viewBox="256 256 512 512" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-gold`} x1="0.12" y1="0" x2="0.72" y2="1">
          <stop offset="0" stopColor="#B58A32" />
          <stop offset="0.34" stopColor="#FDF0CF" />
          <stop offset="0.62" stopColor="#B98F35" />
          <stop offset="1" stopColor="#8F6A24" />
        </linearGradient>
      </defs>
      <path d={LETTER} fill={`url(#${id}-gold)`} />
    </svg>
  )
}
