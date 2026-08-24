/**
 * Rend `assets/favicon.svg` dans les formats attendus par les navigateurs.
 *
 * Le rendu passe par Electron, le même moteur que celui qui dessine le site :
 * la pastille est rasterisée exactement comme le SVG s'affiche, et le projet
 * ne gagne aucune dépendance de conversion.
 *
 * Produit :
 *   public/favicon.svg          le vectoriel, servi en premier
 *   public/favicon.ico          16, 32 et 48 px, pour les navigateurs anciens
 *   public/apple-touch-icon.png 180 px, écran d'accueil iOS
 *   public/icone-512.png        512 px, manifeste web et partages
 *
 *   npm run favicon
 */
const { app, BrowserWindow } = require('electron')
const { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } = require('node:fs')
const { tmpdir } = require('node:os')
const { join } = require('node:path')

const ROOT = join(__dirname, '..')
const SOURCE = join(ROOT, 'assets', 'favicon.svg')
const OUT = join(ROOT, 'public')
const ICO_SIZES = [48, 32, 16]

/**
 * Assemble un .ico à partir de PNG déjà rendus.
 *
 * Le format tient en un en-tête et un annuaire ; depuis Windows Vista, chaque
 * entrée peut être un PNG tel quel.
 */
function buildIco(entries) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(entries.length, 4)

  const directory = Buffer.alloc(16 * entries.length)
  let offset = header.length + directory.length

  entries.forEach(({ size, png }, index) => {
    const at = index * 16
    directory.writeUInt8(size >= 256 ? 0 : size, at)
    directory.writeUInt8(size >= 256 ? 0 : size, at + 1)
    directory.writeUInt16LE(1, at + 4)
    directory.writeUInt16LE(32, at + 6)
    directory.writeUInt32LE(png.length, at + 8)
    directory.writeUInt32LE(offset, at + 12)
    offset += png.length
  })

  return Buffer.concat([header, directory, ...entries.map((entry) => entry.png)])
}

app.disableHardwareAcceleration()

app.whenReady().then(async () => {
  mkdirSync(OUT, { recursive: true })
  const svg = readFileSync(SOURCE, 'utf8')
  const stage = mkdtempSync(join(tmpdir(), 'favicon-'))

  writeFileSync(join(stage, 'icone.html'), `<!doctype html>
    <meta charset="utf-8">
    <style>html,body{margin:0;padding:0;background:transparent}
           svg{display:block;width:1024px;height:1024px}</style>
    ${svg}`)

  const window = new BrowserWindow({
    width: 1024, height: 1024, show: false, transparent: true, frame: false,
    useContentSize: true, backgroundColor: '#00000000',
  })
  await window.loadFile(join(stage, 'icone.html'))
  // Une frame de plus : le dégradé n'est pas toujours peint au premier rendu.
  await new Promise((resolve) => setTimeout(resolve, 400))

  const full = await window.webContents.capturePage()
  const at = (size) => full.resize({ width: size, height: size, quality: 'best' })

  copyFileSync(SOURCE, join(OUT, 'favicon.svg'))
  writeFileSync(join(OUT, 'favicon.ico'), buildIco(
    ICO_SIZES.map((size) => ({ size, png: at(size).toPNG() }))
  ))
  writeFileSync(join(OUT, 'apple-touch-icon.png'), at(180).toPNG())
  writeFileSync(join(OUT, 'icone-512.png'), at(512).toPNG())

  rmSync(stage, { recursive: true, force: true })
  console.log('Favicon écrit dans public/ : svg, ico, apple-touch-icon, 512.')
  app.exit(0)
}).catch((error) => { console.error(error); app.exit(1) })
