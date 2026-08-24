/**
 * Prépare les fichiers à télécharger.
 *
 * Le site ne doit jamais afficher un bouton qui ne mène nulle part. Ce script
 * regarde ce que le dépôt de l'application a réellement construit, copie ce
 * qu'il trouve dans `public/downloads/`, et écrit un manifeste que la page lit
 * pour savoir quoi proposer — et quoi taire.
 *
 *   node scripts/sync-downloads.mjs [chemin/vers/FinanceManager]
 *   node scripts/sync-downloads.mjs --base https://github.com/…/download/v0.1.0
 *
 * Sans `--base`, les fichiers sont copiés dans le site et servis par lui.
 * Avec, seuls les noms et les tailles sont relevés, et les liens pointent
 * ailleurs — une *release* GitHub, par exemple, qui évite de faire transiter
 * cent quarante mégaoctets par l'hébergement du site.
 *
 * Les fichiers copiés ne sont pas versionnés : ils se régénèrent depuis les
 * artefacts de construction.
 */

import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const args = process.argv.slice(2)
const baseIndex = args.indexOf('--base')
/** Préfixe des liens. Vide = les fichiers sont servis par le site lui-même. */
const BASE = baseIndex === -1 ? null : args[baseIndex + 1]?.replace(/\/$/, '')
const positional = args.filter((_, index) => index !== baseIndex && index !== baseIndex + 1)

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

  if (BASE === null) {
    copyFileSync(join(RELEASE, file), join(OUT, name))
    return { file: name, url: `/downloads/${name}`, bytes: size }
  }
  return { file: name, url: `${BASE}/${name}`, bytes: size }
}

function main() {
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
    const second = find(SECONDARY[platform] ?? [], files.filter((file) => file !== primary))
    if (second) entry.also = take(second)

    manifest[platform] = entry
    const mo = Math.round(entry.bytes / 1e6)
    console.log(`  ✓  ${platform.padEnd(8)} ${entry.file} (${mo} Mo)${entry.also ? ` + ${entry.also.file}` : ''}`)
  }

  writeFileSync(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`)
  console.log(
    BASE === null
      ? '\nFichiers copiés dans public/downloads, manifeste écrit dans src/downloads.json'
      : `\nLiens pointés vers ${BASE}, manifeste écrit dans src/downloads.json`
  )
}

main()
