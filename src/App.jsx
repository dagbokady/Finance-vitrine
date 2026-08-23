import { useEffect, useState } from 'react'
import { Logo, Glyph } from './Logo'
import { Icon, Platform } from './Icon'
import { EnvelopeDemo } from './EnvelopeDemo'

import accueilClair from './assets/shots/accueil-clair.png'
import accueilSombre from './assets/shots/accueil-sombre.png'
import calendrier from './assets/shots/calendrier.png'
import projection from './assets/shots/projection.png'
import portefeuilles from './assets/shots/portefeuilles.png'
import dettes from './assets/shots/dettes.png'
import saisie from './assets/shots/saisie.png'
import verrou from './assets/shots/verrou.png'

import './App.css'

const VERSION = '0.1.0'

/* ------------------------------------------------------------------ chrome */

function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="nav-inner">
        <a className="nav-brand" href="#haut">
          <Logo size={30} />
          <span className="nav-name">Finances</span>
        </a>
        <nav className="nav-links t-caption">
          <a href="#principe">Le principe</a>
          <a href="#fonctions">Fonctions</a>
          <a href="#confidentialite">Confidentialité</a>
        </nav>
        <a className="btn btn-primary" href="#telecharger">Télécharger</a>
      </div>
    </header>
  )
}

/** Capture d'écran présentée dans un cadre de fenêtre, barre de titre comprise. */
function Frame({ src, alt, className = '' }) {
  return (
    <figure className={`frame ${className}`}>
      <div className="frame-bar">
        <span className="frame-dot" />
        <span className="frame-dot" />
        <span className="frame-dot" />
      </div>
      <img src={src} alt={alt} loading="lazy" />
    </figure>
  )
}

/* -------------------------------------------------------------------- hero */

function Hero() {
  const [theme, setTheme] = useState('sombre')

  return (
    <section className="hero" id="haut">
      <div className="hero-glow" aria-hidden="true" />
      <div className="page hero-inner">
        <p className="eyebrow">Application de bureau · macOS · Windows · Linux</p>

        <h1 className="t-mega hero-title">
          Tes finances au franc près,
          <br />
          <span className="gold">sur ta machine</span> et nulle part ailleurs.
        </h1>

        <p className="t-lead hero-lead">
          Un gestionnaire de finances personnelles en FCFA. Il tourne hors ligne, garde
          tout en local, et ne fait aucune moyenne sur ton dos&nbsp;: ce qu’il annonce,
          c’est ce que tu as saisi.
        </p>

        <div className="hero-actions">
          <a className="btn btn-primary btn-lg" href="#telecharger">
            <Icon name="download" size={18} />
            Télécharger — gratuit
          </a>
          <a className="btn btn-ghost btn-lg" href="#principe">
            Comment ça marche
            <Icon name="arrow-right" size={17} />
          </a>
        </div>

        <p className="t-fine hero-fine">
          Version {VERSION} · Aucun compte, aucun abonnement, aucune donnée envoyée
        </p>

        <div className="hero-shot">
          <div className="shot-switch" role="tablist" aria-label="Apparence">
            {['sombre', 'clair'].map((value) => (
              <button
                key={value}
                role="tab"
                aria-selected={theme === value}
                className={`shot-tab t-caption ${theme === value ? 'shot-tab-on' : ''}`}
                onClick={() => setTheme(value)}
              >
                {value === 'sombre' ? 'Sombre' : 'Clair'}
              </button>
            ))}
          </div>
          <Frame
            src={theme === 'sombre' ? accueilSombre : accueilClair}
            alt={`Tableau de bord de l’application, apparence ${theme}`}
          />
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- principe */

function Principe() {
  return (
    <section className="section" id="principe">
      <div className="page">
        <p className="eyebrow">Le principe</p>
        <h2 className="t-hero section-title">
          Deux choses que la plupart des applications mélangent.
        </h2>

        <div className="split">
          <article className="split-card">
            <span className="split-index t-fine">01</span>
            <h3 className="t-display">Ce qui s’est passé</h3>
            <p className="t-body">
              Ton solde d’aujourd’hui ne vient que des opérations que tu as réellement
              enregistrées. Rien d’autre ne le fait bouger.
            </p>
          </article>

          <article className="split-card">
            <span className="split-index t-fine">02</span>
            <h3 className="t-display">Ce qui est prévu</h3>
            <p className="t-body">
              La projection ne repose que sur tes abonnements et tes dépenses annoncées.
              Aucune moyenne, aucune extrapolation.
            </p>
          </article>
        </div>

        <p className="t-lead principe-note">
          Une échéance d’abonnement n’est <strong>jamais</strong> déduite toute seule&nbsp;:
          elle est projetée sur le calendrier, et ne devient une opération réelle que le
          jour où tu la confirmes. Un virement entre tes portefeuilles n’est pas une
          dépense. Un remboursement reçu n’est pas un revenu.
        </p>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------- fonctions */

const FEATURES = [
  {
    id: 'enveloppes',
    icon: 'target',
    eyebrow: 'Enveloppes mensuelles',
    title: 'Prévenu avant le dépassement, pas après.',
    body: (
      <>
        <p className="t-body">
          Tes catégories se rangent en grands postes — le nécessaire, pour moi,
          l’épargne — et chaque poste porte une enveloppe. L’application croise trois
          choses&nbsp;: la limite que tu t’es fixée, ce qui est <em>déjà dépensé</em>, et
          ce qui est <em>déjà engagé</em> d’ici la fin du mois.
        </p>
        <p className="t-body">
          C’est la troisième qui compte. Elle permet d’annoncer «&nbsp;ce qui est prévu
          dépasse l’enveloppe&nbsp;» pendant qu’il est encore temps.
        </p>
        <p className="t-caption feature-aside">
          Un poste peut n’avoir <strong>aucune limite</strong>&nbsp;: ses dépenses sont
          alors suivies et comptées, jamais plafonnées.
        </p>
      </>
    ),
    demo: <EnvelopeDemo />,
  },
  {
    id: 'calendrier',
    icon: 'calendar',
    eyebrow: 'Calendrier et objectifs journaliers',
    title: 'Un mois qui se lit d’un coup d’œil.',
    body: (
      <>
        <p className="t-body">
          Chaque journée porte ce qui y est tombé et ce qui doit y tomber. Fixe un rythme
          de dépense par jour et le mois se colore&nbsp;: vert quand tu es resté en
          dessous, orange quand tu as dépassé, l’intensité disant de combien.
        </p>
        <p className="t-body">
          C’est différent d’une enveloppe, qui raisonne sur le mois entier. Le calendrier
          raisonne sur la journée.
        </p>
      </>
    ),
    shot: calendrier,
    alt: 'Calendrier mensuel, chaque jour coloré selon la tenue de l’objectif',
  },
  {
    id: 'projection',
    icon: 'trending',
    eyebrow: 'Projection',
    title: 'Où tu en seras dans six mois.',
    body: (
      <>
        <p className="t-body">
          Trois niveaux de lecture, au choix&nbsp;: <strong>engagé</strong> (abonnements
          et échéances certaines), <strong>attendu</strong> (avec les dépenses probables),
          <strong> maximal</strong> (avec les achats seulement envisagés).
        </p>
        <p className="t-body">
          Chaque mois affiche son point bas — le moment où tu seras au plus juste, qui
          n’est presque jamais la fin du mois.
        </p>
      </>
    ),
    shot: projection,
    alt: 'Projection sur six mois avec le point bas de chaque mois',
  },
  {
    id: 'portefeuilles',
    icon: 'wallet',
    eyebrow: 'Portefeuilles',
    title: 'Wave, Orange Money, Djamo, et les espèces.',
    body: (
      <>
        <p className="t-body">
          Ton argent est réparti entre plusieurs endroits, et l’application le sait.
          Chaque portefeuille a son solde, sa couleur et son icône. Les virements de
          l’un à l’autre déplacent l’argent sans créer ni dépense ni revenu.
        </p>
        <div className="chips">
          {['Espèces', 'Wave', 'Orange Money', 'MTN MoMo', 'Moov Money', 'Djamo',
            'Trésor Money', 'Push', 'Western Union', 'Banque', 'Épargne'].map((name) => (
            <span key={name} className="chip t-caption">{name}</span>
          ))}
        </div>
      </>
    ),
    shot: portefeuilles,
    alt: 'Répartition du solde entre onze portefeuilles',
  },
  {
    id: 'dettes',
    icon: 'undo',
    eyebrow: 'Dettes',
    title: 'Ce que tu dois, ce qu’on te doit.',
    body: (
      <p className="t-body">
        Dans les deux sens, avec les remboursements partiels, les échéances et les
        retards. Un remboursement peut créer l’opération correspondante, ou pas —
        si tu l’as déjà saisie à la main.
      </p>
    ),
    shot: dettes,
    alt: 'Suivi des dettes dans les deux sens',
  },
  {
    id: 'saisie',
    icon: 'plus',
    eyebrow: 'Saisie',
    title: 'Une dépense en moins de cinq secondes.',
    body: (
      <>
        <p className="t-body">
          <kbd>⌘N</kbd> pour une dépense, <kbd>⌘⇧N</kbd> pour une entrée d’argent —
          un cadeau, une aide, une vente. Le champ montant accepte
          {' '}<code>5k</code>, <code>1.5k</code>, <code>2M</code> autant que
          {' '}<code>130 000</code>.
        </p>
        <p className="t-body">
          Catégorie et moyen de paiement se choisissent dans des listes rangées par
          grand poste, avec un raccourci vers celles que tu utilises le plus.
        </p>
      </>
    ),
    shot: saisie,
    alt: 'Feuille de saisie rapide d’une dépense',
  },
]

function Fonctions() {
  return (
    <section className="section" id="fonctions">
      <div className="page">
        <p className="eyebrow">Ce que ça fait</p>
        <h2 className="t-hero section-title">
          Six écrans, et rien qui ne serve à rien.
        </h2>
      </div>

      <div className="features">
        {FEATURES.map((feature, index) => (
          <article
            key={feature.id}
            id={feature.id}
            className={`feature ${index % 2 ? 'feature-reverse' : ''}`}
          >
            <div className="page feature-inner">
              <div className="feature-text">
                <p className="eyebrow feature-eyebrow">
                  <Icon name={feature.icon} size={15} />
                  {feature.eyebrow}
                </p>
                <h3 className="t-display feature-title">{feature.title}</h3>
                {feature.body}
              </div>
              <div className="feature-visual">
                {feature.demo ?? <Frame src={feature.shot} alt={feature.alt} />}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------------------------------------------------------- confidentialité */

const PRIVACY = [
  {
    icon: 'database',
    title: 'Un fichier, chez toi',
    body: 'Tes données vivent dans une base locale, dans ton dossier utilisateur. Pas de serveur, pas de compte, pas de synchronisation.',
  },
  {
    icon: 'wifi',
    title: 'Rien ne sort',
    body: 'Le moteur de calcul n’écoute que sur la boucle locale — 127.0.0.1 — et n’accepte que les requêtes portant un jeton régénéré à chaque lancement.',
  },
  {
    icon: 'shield',
    title: 'Un code qui n’est stocké nulle part',
    body: 'L’application se verrouille, seule après dix minutes d’inactivité. Seule l’empreinte du code est conservée : il n’existe nulle part en clair.',
  },
  {
    icon: 'book-open',
    title: 'Le mode d’emploi est dedans',
    body: 'Douze chapitres intégrés, qui expliquent surtout les décisions qui surprennent — et pourquoi elles ont été prises.',
  },
]

function Confidentialite() {
  return (
    <section className="section section-raised" id="confidentialite">
      <div className="page">
        <p className="eyebrow">Confidentialité</p>
        <h2 className="t-hero section-title">
          Personne d’autre ne voit ton argent.
        </h2>
        <p className="t-lead section-lead">
          Ce n’est pas une promesse commerciale, c’est une conséquence de l’architecture&nbsp;:
          il n’y a aucun serveur à qui envoyer quoi que ce soit.
        </p>

        <div className="privacy">
          <ul className="privacy-list">
            {PRIVACY.map((item) => (
              <li key={item.title} className="privacy-item">
                <span className="privacy-icon"><Icon name={item.icon} size={19} /></span>
                <div>
                  <h3 className="t-tagline">{item.title}</h3>
                  <p className="t-body privacy-body">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <Frame src={verrou} alt="Écran de verrouillage de l’application"  />
        </div>

        <p className="t-caption privacy-honest">
          <Icon name="alert" size={15} />
          Le verrou protège l’application, pas le disque. Quelqu’un ayant accès à ta
          session pourrait lire le fichier directement&nbsp;; pour aller plus loin, active
          le chiffrement de ton système.
        </p>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ téléchargement */

const BUILDS = [
  {
    id: 'mac',
    name: 'macOS',
    detail: 'Apple Silicon',
    file: `Finances-${VERSION}-arm64.dmg`,
    note: 'Ouvre le DMG, glisse l’application dans Applications.',
    warn: 'Application non signée : au premier lancement, clic droit sur l’icône → Ouvrir → Ouvrir. Une seule fois.',
  },
  {
    id: 'windows',
    name: 'Windows',
    detail: '64 bits',
    file: `Finances-${VERSION}-setup.exe`,
    alt: `Finances-${VERSION}-portable.exe`,
    note: 'Installation par utilisateur : aucune élévation de privilèges demandée. La version portable ne s’installe pas — un seul fichier, pour une clé USB.',
    warn: 'Non signée : SmartScreen affichera « Windows a protégé votre ordinateur ». Informations complémentaires → Exécuter quand même.',
  },
  {
    id: 'linux',
    name: 'Linux',
    detail: 'AppImage ou .deb',
    file: `Finances-${VERSION}.AppImage`,
    note: 'Rends le fichier exécutable, puis lance-le. Un paquet .deb est aussi fourni.',
  },
]

function Telecharger() {
  return (
    <section className="section" id="telecharger">
      <div className="page">
        <p className="eyebrow">Télécharger</p>
        <h2 className="t-hero section-title">Gratuit, et sans contrepartie.</h2>
        <p className="t-lead section-lead">
          Pas de version d’essai, pas de compte à créer, pas de fonction réservée à un
          abonnement. Il n’y a rien à vendre&nbsp;: l’application ne collecte rien.
        </p>

        <div className="builds">
          {BUILDS.map((build) => (
            <article key={build.id} className="build">
              <span className="build-mark"><Platform name={build.id} size={26} /></span>
              <h3 className="t-tagline">{build.name}</h3>
              <p className="t-caption build-detail">{build.detail}</p>

              <a className="btn btn-primary build-btn" href={`#${build.id}`}>
                <Icon name="download" size={17} />
                Télécharger
              </a>

              <p className="t-fine build-file num">{build.file}</p>
              {build.alt && <p className="t-fine build-file num">{build.alt}</p>}
              <p className="t-caption build-note">{build.note}</p>
              {build.warn && (
                <p className="t-fine build-warn">
                  <Icon name="alert" size={13} />
                  {build.warn}
                </p>
              )}
            </article>
          ))}
        </div>

        <div className="prereq">
          <h3 className="t-tagline">Un prérequis, un seul</h3>
          <p className="t-body">
            <strong>Python 3.12 ou plus récent</strong> doit être installé sur la machine.
            Le moteur de calcul est écrit en Python&nbsp;; l’application crée son propre
            environnement au premier lancement, ce qui prend quelques minutes. Une fenêtre
            te dit où ça en est pendant ce temps.
          </p>
          <p className="t-caption prereq-note">
            Sous Windows, installe-le depuis python.org en cochant
            {' '}<em>« Add python.exe to PATH »</em>. macOS et la plupart des distributions
            Linux le fournissent déjà.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ footer */

function Footer() {
  return (
    <footer className="footer">
      <div className="page footer-inner">
        <div className="footer-brand">
          <Logo size={36} />
          <div>
            <p className="t-tagline">Finances</p>
            <p className="t-caption footer-sub">
              Gestionnaire de finances personnelles en FCFA — local, hors ligne.
            </p>
          </div>
        </div>

        <p className="t-fine footer-fine">
          <Glyph size={13} />
          Version {VERSION} · macOS, Windows, Linux · Usage personnel
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Principe />
        <Fonctions />
        <Confidentialite />
        <Telecharger />
      </main>
      <Footer />
    </>
  )
}
