import { useState } from 'react'
import { Logo } from './Logo'
import { Platform } from './Icon'
import { EnvelopeDemo } from './EnvelopeDemo'
import downloads from './downloads.json'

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

/* ---------------------------------------------------------------- chrome */

function UtilityBar() {
  return (
    <div className="utility">
      <div className="wrap utility-inner t-caption-sm">
        <span>Version {VERSION}</span>
        <span aria-hidden="true">·</span>
        <span>macOS, Windows, Linux</span>
        <span aria-hidden="true">·</span>
        <span>Rien à installer d’autre</span>
      </div>
    </div>
  )
}

const NAV = [
  { href: '#principe', label: 'Le principe' },
  { href: '#fonctions', label: 'Fonctions' },
  { href: '#enveloppes', label: 'Enveloppes' },
  { href: '#confidentialite', label: 'Confidentialité' },
]

function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a className="nav-brand" href="#haut" aria-label="Finances, accueil">
          <Logo size={28} />
        </a>
        <nav className="nav-links t-strong">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
        <a className="pill pill-ink t-button-sm" href="#telecharger">Télécharger</a>
      </div>
    </header>
  )
}

/* ------------------------------------------------------------------ hero */

/**
 * Bloc de campagne.
 *
 * Le titre est posé sur le fond encre, pas sur une carte : le système ne
 * connaît qu'un seul étage d'affichage, et il occupe toute la largeur.
 */
function Hero() {
  const [colorway, setColorway] = useState('sombre')

  return (
    <section className="campaign" id="haut">
      <div className="wrap campaign-inner">
        <div className="campaign-copy">
          <h1 className="t-campaign">
            Tes comptes.<br />Ta machine.<br />Rien d’autre.
          </h1>
          <p className="t-body campaign-lead">
            Un gestionnaire de finances personnelles en FCFA, pour macOS, Windows et
            Linux. Hors ligne, sans compte, sans serveur  et rien à installer à côté.
          </p>
          <a className="pill pill-canvas t-button campaign-cta" href="#telecharger">
            Télécharger
          </a>
        </div>

        <figure className="campaign-shot">
          <img
            src={colorway === 'sombre' ? accueilSombre : accueilClair}
            alt={`Tableau de bord de l’application, apparence ${colorway}`}
          />
          {/*
            Les deux apparences se choisissent comme un coloris : deux pastilles
            sous l'image, pas un interrupteur de réglages.
          */}
          <figcaption className="swatches">
            {[
              { id: 'sombre', label: 'Apparence sombre', fill: '#161618' },
              { id: 'clair', label: 'Apparence claire', fill: '#f5f5f7' },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                className={`swatch ${colorway === option.id ? 'swatch-on' : ''}`}
                style={{ '--fill': option.fill }}
                aria-pressed={colorway === option.id}
                aria-label={option.label}
                onClick={() => setColorway(option.id)}
              />
            ))}
            <span className="t-caption-sm swatch-label">2 apparences</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------- principe */

const PRINCIPE = [
  {
    label: 'Ce qui s’est passé',
    body: 'Ton solde d’aujourd’hui ne vient que des opérations que tu as réellement enregistrées. Rien d’autre ne le fait bouger.',
  },
  {
    label: 'Ce qui est prévu',
    body: 'La projection ne repose que sur tes abonnements et tes dépenses annoncées. Aucune moyenne, aucune extrapolation.',
  },
  {
    label: 'Ce qui ne se déduit jamais tout seul',
    body: 'Une échéance d’abonnement est projetée sur le calendrier, et ne devient une opération que le jour où tu la confirmes. Un virement entre tes portefeuilles n’est pas une dépense. Un remboursement reçu n’est pas un revenu.',
  },
]

function Principe() {
  return (
    <section className="band" id="principe">
      <div className="wrap">
        <h2 className="t-h-xl band-title">Le principe</h2>
        <dl className="rows">
          {PRINCIPE.map((row) => (
            <div className="row" key={row.label}>
              <dt className="t-h-md row-label">{row.label}</dt>
              <dd className="t-body row-body">{row.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------- fonctions */

const CARDS = [
  {
    shot: calendrier,
    name: 'Calendrier',
    sub: 'Objectifs journaliers',
    body: 'Vert en dessous du rythme, orange au-dessus, l’intensité disant de combien.',
  },
  {
    shot: projection,
    name: 'Projection',
    sub: 'Six mois, trois niveaux',
    body: 'Engagé, attendu, maximal. Chaque mois affiche son point bas.',
  },
  {
    shot: portefeuilles,
    name: 'Portefeuilles',
    sub: 'Mobile money, banque, espèces',
    body: 'Wave, Orange Money, Djamo, MTN MoMo. Les virements ne créent ni dépense ni revenu.',
  },
  {
    shot: dettes,
    name: 'Dettes',
    sub: 'Dans les deux sens',
    body: 'Remboursements partiels, échéances, retards.',
  },
  {
    shot: saisie,
    name: 'Saisie',
    sub: 'Dépense ou entrée d’argent',
    body: 'Le champ montant accepte 5k, 1.5k, 2M autant que 130 000.',
  },
  {
    shot: verrou,
    name: 'Verrou',
    sub: 'Code d’accès local',
    body: 'Automatique après dix minutes. Le code n’est conservé nulle part, pas même en empreinte.',
  },
]

function Fonctions() {
  return (
    <section className="band" id="fonctions">
      <div className="wrap">
        <h2 className="t-h-xl band-title">Ce que ça fait</h2>
        <ul className="grid">
          {CARDS.map((card) => (
            <li className="card" key={card.name}>
              <div className="card-stage">
                <img src={card.shot} alt={`Écran ${card.name} de l’application`} loading="lazy" />
              </div>
              <p className="t-strong card-name">{card.name}</p>
              <p className="t-caption card-sub">{card.sub}</p>
              <p className="t-body card-body">{card.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ enveloppes */

function Enveloppes() {
  return (
    <section className="band band-cloud" id="enveloppes">
      <div className="wrap enveloppes">
        <div className="enveloppes-copy">
          <h2 className="t-h-xl band-title">Prévenu avant, pas après</h2>
          <p className="t-body">
            Chaque grand poste porte une enveloppe. L’application croise la limite que tu
            t’es fixée, ce qui est déjà dépensé, et ce qui est déjà engagé d’ici la fin du
            mois. C’est le troisième qui permet d’annoncer le dépassement pendant qu’il est
            encore temps.
          </p>
          <p className="t-body">
            Un poste peut n’avoir aucune limite. Ses dépenses sont alors suivies et
            comptées, jamais plafonnées.
          </p>
          <p className="t-caption enveloppes-note">
            Le calcul ci-contre est celui du logiciel, repris tel quel.
          </p>
        </div>
        <EnvelopeDemo />
      </div>
    </section>
  )
}

/* -------------------------------------------------------- confidentialité */

const PRIVACY = [
  {
    label: 'Un fichier chiffré, chez toi',
    body: `Tes données vivent dans une base locale, chiffrée en AES-256. Ouvert avec un éditeur, le fichier ne montre que du bruit : ni texte, ni structure. Pas de serveur, pas de compte, pas de synchronisation.`,
  },
  {
    label: 'Rien ne sort',
    body: `Le moteur de calcul n’écoute que sur la boucle locale 127.0.0.1  et n’accepte que les requêtes portant un jeton régénéré à chaque lancement.`,
  },
  {
    label: 'Un code stocké nulle part',
    body: `La clé de chiffrement dérive du code d’accès, et ne vit qu’en mémoire. Rien n’est conservé, pas même une empreinte : ouvrir la base *est* la vérification du code. Il n’y a donc aucune récupération possible en cas d’oubli.`,
  },
  {
    label: 'Ce que le verrou ne fait pas',
    body: `Verrouiller referme la base et oublie la clé. Mais tant que le coffre est ouvert, les données sont lisibles : le chiffrement protège le disque, pas une session laissée ouverte devant quelqu’un.`,
  },
]

function Confidentialite() {
  return (
    <section className="band" id="confidentialite">
      <div className="wrap">
        <h2 className="t-h-xl band-title">Confidentialité</h2>
        <p className="t-body band-lead">
          Ce n’est pas une promesse commerciale. Il n’y a aucun serveur à qui envoyer
          quoi que ce soit.
        </p>
        <dl className="rows">
          {PRIVACY.map((row) => (
            <div className="row" key={row.label}>
              <dt className="t-h-md row-label">{row.label}</dt>
              <dd className="t-body row-body">{row.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------- téléchargement */

/**
 * Ce qui est réellement téléchargeable.
 *
 * `src/downloads.json` est écrit par `npm run sync:downloads`, qui regarde ce
 * que le dépôt de l'application a construit. Une plateforme sans fichier
 * n'obtient pas de bouton : mieux vaut le dire que promettre un lien mort.
 */
const BUILDS = [
  {
    id: 'mac',
    name: 'macOS',
    detail: 'Apple Silicon',
    note: 'Ouvre le DMG, glisse l’application dans Applications. Signée ad hoc, pas par Apple : au premier lancement, macOS prévient que le développeur n’est pas identifié. Réglages Système, Confidentialité et sécurité, Ouvrir quand même. Une seule fois.',
  },
  {
    id: 'windows',
    name: 'Windows',
    detail: '64 bits',
    note: 'Installation par utilisateur, sans élévation de privilèges. Non signée : SmartScreen demandera une confirmation. La version portable ne s’installe pas.',
  },
  {
    id: 'linux',
    name: 'Linux',
    detail: 'AppImage ou .deb',
    note: 'Rends le fichier exécutable, puis lance-le.',
  },
]

const megabytes = (bytes) => `${Math.round(bytes / 1e6)} Mo`

function Telecharger() {
  return (
    <section className="band band-cloud" id="telecharger">
      <div className="wrap">
        <h2 className="t-h-xl band-title">Télécharger</h2>
        <p className="t-body band-lead">
          Pas de version d’essai, pas de compte, pas de fonction réservée à un abonnement.
        </p>

        <ul className="grid grid-3">
          {BUILDS.map((build) => {
            const release = downloads[build.id]
            const extra = release?.also

            return (
              <li className="build" key={build.id}>
                <span className="build-mark"><Platform name={build.id} size={28} /></span>
                <p className="t-h-lg build-name">{build.name}</p>
                <p className="t-caption build-detail">{build.detail}</p>
                {/* L'or tient ici le rôle du prix : c'est le seul signal chromatique. */}
                <p className="t-caption build-price">{release ? 'Gratuit' : 'Pas encore construit'}</p>

                {release ? (
                  <>
                    <a className="pill pill-ink t-button build-cta" href={release.url} download>
                      Télécharger · {megabytes(release.bytes)}
                    </a>
                    <ul className="build-files">
                      <li className="t-caption-sm num build-file">{release.file}</li>
                      {extra && (
                        <li className="t-caption-sm build-file">
                          <a className="build-alt" href={extra.url} download>
                            {extra.file} · {megabytes(extra.bytes)}
                          </a>
                        </li>
                      )}
                    </ul>
                    <p className="t-caption build-note">{build.note}</p>
                  </>
                ) : (
                  <p className="t-caption build-note build-pending">
                    Ce système n’est pas encore compilé. Le moteur de calcul ne peut être
                    construit que sur la plateforme qu’il vise&nbsp;: l’installeur paraîtra
                    dès la première version publiée.
                  </p>
                )}
              </li>
            )
          })}
        </ul>

        <dl className="rows rows-flush">
          <div className="row">
            <dt className="t-h-md row-label">Aucun prérequis</dt>
            <dd className="t-body row-body">
              Rien à installer à côté : pas de runtime, pas de base de données, pas de
              compte. Le moteur de calcul voyage compilé dans l’application. Tu
              télécharges, tu ouvres, ça marche.
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- footer */

const COLUMNS = [
  {
    title: 'L’application',
    items: ['Le principe', 'Enveloppes mensuelles', 'Objectifs journaliers', 'Projection', 'Portefeuilles', 'Dettes'],
  },
  {
    title: 'Plateformes',
    items: [
      'macOS, Apple Silicon', 'Windows, installeur', 'Windows, portable',
      'Linux, AppImage', 'Linux, .deb',
    ],
  },
  {
    title: 'Données',
    items: [
      'Base chiffrée AES-256', 'Aucune synchronisation', 'Verrou par code',
      'Moteur embarqué', 'Manuel intégré',
    ],
  },
]

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-columns">
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <p className="t-strong footer-title">{column.title}</p>
              <ul className="footer-list">
                {column.items.map((item) => (
                  <li className="t-caption footer-item" key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="footer-brand">
            <Logo size={32} />
            <p className="t-caption footer-item">
              Gestionnaire de finances personnelles en FCFA. Local, hors ligne.
            </p>
          </div>
        </div>

        <p className="t-utility footer-fine">
          Finances {VERSION} · Usage personnel · Aucune donnée n’est collectée, transmise
          ni stockée en dehors de ta machine
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <UtilityBar />
      <Nav />
      <main>
        <Hero />
        <Principe />
        <Fonctions />
        <Enveloppes />
        <Confidentialite />
        <Telecharger />
      </main>
      <Footer />
    </>
  )
}
