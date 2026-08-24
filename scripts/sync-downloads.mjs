/**
 * Prépare les fichiers à télécharger.
 *
 * Le site ne doit jamais afficher un bouton qui ne mène nulle part. Ce script
 * regarde ce que le dépôt de l'application a réellement construit, copie ce
 * qu'il trouve dans `public/downloads/`, et écrit un manifeste que la page lit
 * pour savoir quoi proposer  et quoi taire.
 *
 *   node scripts/sync-downloads.mjs [chemin/vers/FinanceManager]
 *   node scripts/sync-downloads.mjs --base https://github.com/…/download/v0.1.0
 *   node scripts/sync-downloads.mjs --links liens.json
 *
 * Sans option, les fichiers sont copiés dans le site et servis par lui.
 *
 * `--base` préfixe les noms de fichiers par une adresse  une *release*
 * GitHub, par exemple, qui évite de faire transiter cent cinquante
 * mégaoctets par l'hébergement du site.
 *
 * `--links` lit un JSON `{ "nom-du-fichier": "https://…" }` pour les
 * hébergeurs qui donnent une adresse opaque par fichier  Drive, Dropbox,
 * un stockage objet. Les noms et les tailles restent lus sur les fichiers
 * réels : seule l'adresse vient d'ailleurs.
 *
 * Dans les deux cas, chaque adresse est ensuite **éprouvée** : on demande les
 * premiers octets et on refuse une page HTML déguisée en téléchargement.
 *
 * Les fichiers copiés ne sont pas versionnés : ils se régénèrent depuis les
 * artefacts de construction.
 */

import {
  copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync,
} from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const args = process.argv.slice(2)
function option(name) {
  const index = args.indexOf(name)
  return index === -1 ? null : args[index + 1] ?? null
}

/** Préfixe des liens. Vide = les fichiers sont servis par le site lui-même. */
const BASE = option('--base')?.replace(/\/$/, '') ?? null

/** Adresses explicites, par nom de fichier. */
const LINKS = (() => {
  const path = option('--links')
  if (path === null) return null
  return JSON.parse(readFileSync(resolve(path), 'utf8'))
})()

const consumed = new Set()
for (const name of ['--base', '--links']) {
  const index = args.indexOf(name)
  if (index !== -1) consumed.add(index).add(index + 1)
}
const positional = args.filter((_, index) => !consumed.has(index))

const APP = resolve(positional[0] ?? join(ROOT, '..', 'FinanceManager'))
const RELEASE = join(APP, 'release')
const OUT = join(ROOT, 'public', 'downloads')
const MANIFEST = join(ROOT, 'src', 'downloads.json')

/** Ce qu'on cherche, par plateforme, dans l'ordre de préférence. */
const WANTED = {
  mac: [/-arm64\.dmg$/, /\.dmg$/],
  windows: [/-setup\.exe$/, /\.exe$/],
  linux: [/\.AppImage$/, /\.deb$/],
}

/** Fichier secondaire proposé quand il existe (portable, paquet alternatif). */
const SECONDARY = {
  windows: [/-portable\.exe$/],
  linux: [/\.deb$/],
}

function find(patterns, files) {
  for (const pattern of patterns) {
    const match = files.find((file) => pattern.test(file))
    if (match) return match
  }
  return null
}

function take(file) {
  const name = basename(file)
  const size = statSync(join(RELEASE, file)).size

  if (LINKS !== null) {
    const url = LINKS[name]
    if (!url) {
      console.error(`  ✗ aucune adresse fournie pour ${name} dans --links`)
      process.exitCode = 1
      return null
    }
    return { file: name, url, bytes: size }
  }
  if (BASE !== null) return { file: name, url: `${BASE}/${name}`, bytes: size }

  copyFileSync(join(RELEASE, file), join(OUT, name))
  return { file: name, url: `/downloads/${name}`, bytes: size }
}

/**
 * Une adresse sert-elle vraiment le fichier ?
 *
 * Beaucoup d'hébergeurs grand public répondent par une page  aperçu,
 * avertissement antivirus, mur de connexion  là où on attend un binaire.
 * Le lien « marche » dans un navigateur et livre du HTML au téléchargement.
 * On demande donc les premiers octets, et on regarde ce qui arrive.
 */
async function probe(entry) {
  if (entry === null || entry.url.startsWith('/')) return true

  try {
    const response = await fetch(entry.url, { headers: { Range: 'bytes=0-511' } })
    const type = response.headers.get('content-type') ?? ''
    const length = Number(response.headers.get('content-length') ?? 0)
    const head = Buffer.from(await response.arrayBuffer()).subarray(0, 256).toString('latin1')

    if (!response.ok) {
      console.error(`  ✗ ${entry.file} : HTTP ${response.status}`)
      return false
    }
    if (type.includes('text/html') || /^\s*<(!doctype|html)/i.test(head)) {
      console.error(
        `  ✗ ${entry.file} : l'adresse renvoie une page HTML, pas le fichier.\n`
          + '      C'.concat("'est le comportement de Google Drive au-delà de ~100 Mo : il")
          + '\n      interpose un avertissement antivirus. Voir le README.'
      )
      return false
    }
    // La taille affichée doit être celle du fichier *servi*, pas celle de la
    // construction locale : une release bâtie par l'intégration continue pèse
    // rarement à l'octet près ce qu'on a compilé sur son poste. La réponse
    // partielle porte le total dans `Content-Range: bytes 0-511/<total>` ; à
    // défaut, `Content-Length` fait l'affaire quand la réponse est entière.
    const total = Number(/\/(\d+)$/.exec(response.headers.get('content-range') ?? '')?.[1] ?? 0)
    const real = total > 0 ? total : (response.status === 200 && length > 4096 ? length : 0)
    if (real > 0 && real !== entry.bytes) {
      console.log(`  ·  ${entry.file} : ${entry.bytes} octets ici, ${real} à l'arrivée, on garde ${real}`)
      entry.bytes = real
    }
    return true
  } catch (error) {
    console.error(`  ✗ ${entry.file} : injoignable  ${error.message}`)
    return false
  }
}

async function main() {
  if (!existsSync(RELEASE)) {
    console.error(`Aucun dossier de construction : ${RELEASE}`)
    console.error('Construis d’abord l’application (npm run package:mac dans son dépôt).')
    process.exit(1)
  }

  if (BASE === null) mkdirSync(OUT, { recursive: true })
  const files = readdirSync(RELEASE).filter((file) => !file.endsWith('.blockmap'))

  const manifest = {}
  for (const [platform, patterns] of Object.entries(WANTED)) {
    const primary = find(patterns, files)
    if (primary === null) {
      manifest[platform] = null
      console.log(`  ·  ${platform.padEnd(8)} rien de construit`)
      continue
    }

    const entry = take(primary)
    if (entry === null) {
      manifest[platform] = null
      continue
    }
    const second = find(SECONDARY[platform] ?? [], files.filter((file) => file !== primary))
    if (second) {
      const extra = take(second)
      if (extra !== null) entry.also = extra
    }

    manifest[platform] = entry
    const mo = Math.round(entry.bytes / 1e6)
    console.log(`  ✓  ${platform.padEnd(8)} ${entry.file} (${mo} Mo)${entry.also ? ` + ${entry.also.file}` : ''}`)
  }

  // Les adresses distantes sont éprouvées avant d'être écrites : mieux vaut
  // échouer ici que publier un bouton qui livre une page d'avertissement.
  if (BASE !== null || LINKS !== null) {
    console.log('\nVérification des adresses…')
    const entries = Object.values(manifest).flatMap((e) => (e ? [e, e.also] : [])).filter(Boolean)
    const results = await Promise.all(entries.map(probe))
    if (results.includes(false)) {
      console.error('\nManifeste non écrit : au moins une adresse ne sert pas le fichier.')
      process.exit(1)
    }
    console.log(`  ✓ ${entries.length} adresse(s) servent bien un binaire`)
  }

  writeFileSync(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`)
  console.log(
    BASE === null
      ? '\nFichiers copiés dans public/downloads, manifeste écrit dans src/downloads.json'
      : `\nLiens pointés vers ${BASE}, manifeste écrit dans src/downloads.json`
  )
}

await main()
