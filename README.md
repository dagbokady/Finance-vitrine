# Site vitrine — Finances

Page de présentation de l'application [Finances](../FinanceManager), gestionnaire de
finances personnelles en FCFA, local et hors ligne.

```bash
npm install
npm run dev      # développement
npm run build    # produit dist/
npm run preview  # sert dist/
npm run lint
```

## Parti pris

**Le site est sombre, et le reste.** Le logotype est de l'or sur noir&nbsp;; une version
claire l'affaiblirait sans rien apporter. C'est le seul endroit où le site s'écarte de
l'application, qui propose les deux apparences.

**Les captures sont réelles.** Aucune maquette, aucun écran redessiné pour la photo&nbsp;:
`src/assets/shots/` vient directement de `npm run verify:ui` dans le dépôt de
l'application — la vérification visuelle de bout en bout, qui lance l'application sur une
base de démonstration et capture chaque écran. Les chiffres affichés sont donc ceux que
l'application calcule vraiment.

Deux captures ont été recadrées sur leur zone utile&nbsp;: les feuilles modales flottent
sur un fond assombri et occupaient un dixième du cadre.

**La démonstration d'enveloppe n'est pas maquillée.** `EnvelopeDemo.jsx` reprend le calcul
du logiciel tel quel (`backend/app/domain/envelopes.py`)&nbsp;: seuil d'alerte à 85&nbsp;%,
et l'état «&nbsp;sera dépassée&nbsp;» qui vient de la comparaison entre l'enveloppe et le
*projeté* — le déjà-dépensé plus le déjà-engagé. Bouger le curseur fait passer la carte
par les mêmes états que l'application.

## Charte

`src/index.css` reprend celle de l'application — mêmes teintes de données, même échelle
typographique, même tracking négatif dès le corps 17 — et lui ajoute l'or de la marque.

| Rôle | Variable | Emploi |
|---|---|---|
| Identité | `--gold` | Le logotype, les intertitres, les noms de fichiers. Jamais un bouton. |
| Action | `--primary` | Tout ce qui est cliquable, et rien d'autre. |
| Entrée d'argent | `--positive` | Repris des captures et de la démonstration. |
| Sortie, dépassement | `--negative` | Idem. |

L'or ne rend jamais rien cliquable&nbsp;: un second accent d'action reviendrait à n'en
avoir aucun. C'est la règle de l'application, tenue ici aussi.

## Structure

| Fichier | Rôle |
|---|---|
| `src/App.jsx` | Les cinq sections de la page, et le contenu |
| `src/Logo.jsx` | La marque en SVG inline — même tracé que `public/logo.svg` |
| `src/Icon.jsx` | Les icônes en trait, reprises de l'application, et les marques système |
| `src/EnvelopeDemo.jsx` | La démonstration interactive d'enveloppe |
| `src/index.css` | Charte, remise à zéro, échelle typographique |
| `src/App.css` | Mise en page des sections |

## À faire avant la mise en ligne

Les boutons de téléchargement pointent sur des ancres (`#mac`, `#windows`, `#linux`)&nbsp;:
il faut les remplacer par les vraies URL des binaires — publiés en *release* GitHub, ou
hébergés ailleurs. Les noms de fichiers annoncés dans les cartes sont ceux que produit
`npm run package:mac` / `:win` / `:linux` dans le dépôt de l'application.

La constante `VERSION` en tête de `src/App.jsx` est à garder alignée sur celle du
`package.json` de l'application.
# Finance-vitrine
