/**
 * Jeu d'icônes en trait, repris de l'application.
 *
 * Aucun emoji : un emoji change de forme selon la plateforme et casse
 * l'alignement optique. Seules les icônes réellement utilisées par le site
 * sont reprises , inutile d'embarquer le jeu complet.
 */

const PATHS = {
  calendar:
    'M3.5 8.5h17M7 3.5v3M17 3.5v3M4.5 5.5h15a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1Z',
  trending: 'M3 17.5 9.5 11l4 4L21 7.5M21 7.5h-5M21 7.5v5',
  repeat: 'M4 9a5 5 0 0 1 5-5h11M20 15a5 5 0 0 1-5 5H4M17 1.5 20.5 4 17 6.5M7 17.5 3.5 20 7 22.5',
  wallet:
    'M3 7.5A2.5 2.5 0 0 1 5.5 5H19v3M3 7.5V18a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2.5M3 7.5h16a2 2 0 0 1 2 2v2H17a2 2 0 0 0 0 4h4',
  undo: 'M3 8h11a6 6 0 0 1 0 12H8M3 8l4-4M3 8l4 4',
  target:
    'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z',
  plus: 'M12 5v14M5 12h14',
  check: 'M4.5 12.5 9.5 17.5 19.5 7',
  'arrow-down': 'M12 5v14M18 13l-6 6-6-6',
  'arrow-right': 'M5 12h14M13 5l7 7-7 7',
  alert:
    'M12 8.5v5M12 17h.01M10.3 3.9 2.5 17.4A2 2 0 0 0 4.2 20.5h15.6a2 2 0 0 0 1.7-3.1L13.7 3.9a2 2 0 0 0-3.4 0Z',
  database:
    'M12 8.5c4.4 0 8-1.2 8-2.75S16.4 3 12 3 4 4.2 4 5.75 7.6 8.5 12 8.5ZM4 5.75v12.5C4 19.8 7.6 21 12 21s8-1.2 8-2.75V5.75M4 12c0 1.55 3.6 2.75 8 2.75s8-1.2 8-2.75',
  'book-open':
    'M12 6.5C10.5 5 8.5 4.5 3 4.5v14c5.5 0 7.5.5 9 2 1.5-1.5 3.5-2 9-2v-14c-5.5 0-7.5.5-9 2ZM12 6.5v14',
  shield: 'M12 21.5s7.5-3.5 7.5-9.5V5.5L12 2.5 4.5 5.5V12c0 6 7.5 9.5 7.5 9.5Z',
  wifi: 'M2.5 9a15 15 0 0 1 19 0M6 12.5a10 10 0 0 1 12 0M9.5 16a5 5 0 0 1 5 0M12 19.5h.01',
  download: 'M12 3.5v12M7.5 11l4.5 4.5 4.5-4.5M4 20.5h16',
}

export function Icon({ name, size = 20, className, strokeWidth = 1.6, style }) {
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={PATHS[name]} />
    </svg>
  )
}

/**
 * Marques des systèmes, en formes pleines.
 *
 * Elles ne suivent pas la grammaire du trait : ce sont des logos, pas des
 * icônes d'interface, et un contour les rendrait méconnaissables.
 */
export function Platform({ name, size = 22 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true, fill: 'currentColor' }

  if (name === 'mac') {
    return (
      <svg {...common}>
        <path d="M16.4 12.7c0-2.2 1.8-3.3 1.9-3.3-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.7.8-3.3.8-.7 0-1.7-.8-2.8-.8-1.5 0-2.8.8-3.6 2.1-1.5 2.6-.4 6.5 1.1 8.7.7 1 1.6 2.2 2.7 2.2 1.1 0 1.5-.7 2.8-.7s1.6.7 2.8.7c1.2 0 1.9-1.1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.2-.9-2.2-3.4ZM14.2 6.3c.6-.7 1-1.7.9-2.7-.9 0-2 .6-2.6 1.3-.6.6-1.1 1.7-.9 2.6 1 .1 2-.5 2.6-1.2Z" />
      </svg>
    )
  }
  if (name === 'windows') {
    return (
      <svg {...common}>
        <path d="M3 5.6 10.4 4.6v7.1H3V5.6ZM11.5 4.4 21 3v8.7h-9.5V4.4ZM3 12.8h7.4v7.1L3 18.9v-6.1ZM11.5 12.8H21V21l-9.5-1.3v-6.9Z" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <path d="M12 2c-1.9 0-3 1.5-3 3.4 0 .8.2 1.4.2 2 0 .8-.6 1.5-1.3 2.5-.8 1.1-1.7 2.4-1.7 4.2 0 .8-.5 1.3-1 1.9-.4.4-.7.8-.7 1.3 0 .8.7 1.1 1.5 1.4.7.2 1.5.5 2 1.1.4.5 1 .9 1.9 1 .3 0 .7.1 1.1.1.5 0 1 0 1.4-.1.9-.1 1.5-.5 1.9-1 .5-.6 1.3-.9 2-1.1.8-.3 1.5-.6 1.5-1.4 0-.5-.3-.9-.7-1.3-.5-.6-1-1.1-1-1.9 0-1.8-.9-3.1-1.7-4.2-.7-1-1.3-1.7-1.3-2.5 0-.6.2-1.2.2-2C15 3.5 13.9 2 12 2Zm-1.4 3.6c.4 0 .7.4.7 1s-.3 1-.7 1-.7-.4-.7-1 .3-1 .7-1Zm2.8 0c.4 0 .7.4.7 1s-.3 1-.7 1-.7-.4-.7-1 .3-1 .7-1Z" />
    </svg>
  )
}
