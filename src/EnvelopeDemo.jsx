import { useState } from 'react'

/**
 * Démonstration d'une enveloppe mensuelle.
 *
 * Le calcul n'est pas maquillé : c'est celui du logiciel, transposé tel quel
 * (`backend/app/domain/envelopes.py`). Le seuil d'alerte est à 85 %, et l'état
 * « sera dépassée » vient de la comparaison entre l'enveloppe et le *projeté* —
 * le déjà-dépensé plus ce qui reste engagé d'ici la fin du mois. C'est ce
 * dernier qui permet de prévenir avant le dépassement plutôt qu'après.
 */

const BUDGET = 90_000
const PLANNED = 25_000
const THRESHOLD = 0.85

const money = (amount) =>
  // Intl insère une espace fine insécable (U+202F) ou insécable (U+00A0)
  // comme séparateur de milliers ; l'application affiche une espace simple.
  `${new Intl.NumberFormat('fr-FR').format(amount).replace(/[\u202f\u00a0]/g, ' ')} FCFA`

function evaluate(spent, budget, planned) {
  const projected = spent + planned

  if (spent > budget) {
    return {
      status: 'over',
      flag: 'dépassée',
      note: `Dépassement de ${money(spent - budget)}`,
    }
  }
  if (spent >= budget * THRESHOLD) {
    return {
      status: 'near',
      flag: 'presque atteinte',
      note: `Il reste ${money(budget - spent)} sur l’enveloppe`,
    }
  }
  if (projected > budget) {
    return {
      status: 'forecast',
      flag: 'sera dépassée',
      note: `Il reste ${money(budget - spent)} · ${money(planned)} déjà engagés d’ici la fin du mois`,
    }
  }
  return {
    status: 'ok',
    flag: null,
    note: `Il reste ${money(budget - spent)}`,
  }
}

export function EnvelopeDemo() {
  const [spent, setSpent] = useState(48_000)
  const [limited, setLimited] = useState(true)

  const budget = limited ? BUDGET : null
  const projected = spent + PLANNED
  const state = limited ? evaluate(spent, BUDGET, PLANNED) : null

  // Deux segments : ce qui est déjà parti, et ce qui est encore engagé.
  const reference = limited ? Math.max(BUDGET, projected) : Math.max(projected, 1)
  const spentWidth = Math.min((spent / reference) * 100, 100)
  const plannedWidth = Math.min((PLANNED / reference) * 100, 100 - spentWidth)
  const limitAt = limited ? (BUDGET / reference) * 100 : null

  return (
    <div className={`demo demo-${state ? state.status : 'none'}`}>
      <div className="demo-head">
        <span className="demo-dot" />
        <span className="demo-name t-tagline">Le nécessaire</span>
        {state?.flag && (
          <span className="demo-flag t-fine">
            <span className="demo-flag-mark" aria-hidden="true">!</span>
            {state.flag}
          </span>
        )}
        <span className="demo-figures num">
          <strong>{money(spent)}</strong>
          {limited && <span className="demo-budget"> / {money(budget)}</span>}
        </span>
      </div>

      <div className="demo-track">
        <span className="demo-fill" style={{ width: `${spentWidth}%` }} />
        {plannedWidth > 0 && (
          <span className="demo-fill demo-fill-planned" style={{ width: `${plannedWidth}%` }} />
        )}
        {limitAt !== null && limitAt < 100 && (
          <span className="demo-limit" style={{ left: `${limitAt}%` }} />
        )}
      </div>

      <p className="demo-legend t-fine">
        <span className="demo-swatch" /> dépensé
        <span className="demo-swatch demo-swatch-planned" /> déjà engagé
      </p>

      <p className="demo-note t-caption">
        {limited
          ? state.note
          : 'Aucune limite sur ce poste : les dépenses sont suivies, jamais plafonnées.'}
      </p>

      <div className="demo-controls">
        <label className="demo-slider">
          <span className="t-fine demo-label">Dépensé ce mois-ci</span>
          <input
            type="range"
            min={0}
            max={110_000}
            step={1000}
            value={spent}
            onChange={(event) => setSpent(Number(event.target.value))}
            aria-label="Montant dépensé ce mois-ci"
          />
        </label>
        <button
          type="button"
          className={`demo-toggle t-fine ${limited ? '' : 'demo-toggle-on'}`}
          onClick={() => setLimited((value) => !value)}
          aria-pressed={!limited}
        >
          Aucune limite
        </button>
      </div>
    </div>
  )
}
