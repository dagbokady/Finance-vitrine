# Site vitrine , Finances

Page de présentation de l'application [Finances](../FinanceManager), gestionnaire de
finances personnelles en FCFA, local et hors ligne.

```bash
npm install
npm run dev      # développement
npm run build    # produit dist/
npm run preview  # sert dist/
npm run lint
```

## Les fichiers à télécharger

Les installeurs ne sont **pas** hébergés par le site : ils pèsent de 120 à 170 Mo, plus que
la limite d'un fichier versionné sur GitHub, et `public/downloads/` est ignoré par Git. Un
site déployé depuis le dépôt n'aurait donc aucun binaire à servir, et chaque bouton
répondrait « Fichier non disponible sur le site ».

Les boutons pointent vers les fichiers joints à la *release* du dépôt de l'application. Le
manifeste se régénère depuis le dossier de construction, avec l'adresse de la release :

```bash
npm run sync:downloads -- --base https://github.com/dagbokady/FinanceManager/releases/download/v0.1.0
```

Chaque adresse est éprouvée avant l'écriture du manifeste : on demande les premiers octets,
on refuse une page HTML déguisée en binaire, et la taille affichée sur le site est celle du
fichier *servi*, pas celle de la construction locale.

Sans `--base`, le script copie les fichiers dans `public/downloads/` et le site les sert
lui-même. C'est commode en local, mais cela ne survit pas au déploiement.

## Système de design

Le site suit le système **Nike** (`DESIGN-nike.md`), avec la palette de la marque.

Son principe : l'image parle, le chrome se tait. Contraste typographique extrême , un seul
étage d'affichage en capitales au-dessus d'un chrome en 12–16 px, sans rien entre les deux ,
noir et blanc plus un gris d'atelier, **aucun dégradé, aucune ombre, aucun angle arrondi sur
les conteneurs**. La pilule est réservée aux actions, et c'est tout le vocabulaire de forme.

Substitutions de fontes documentées par le système, toutes deux embarquées via
`@fontsource` , le site ne fait aucune requête vers l'extérieur&nbsp;:

| Étage | Fonte du système | Substitut |
|---|---|---|
| Affichage campagne | Nike Futura ND | **Bebas Neue** 96 px / 0,9 / capitales |
| Chrome | Helvetica Now | **Inter** 12–16 px, graisses 400 et 500 |

Les captures d'écran remplacent la photographie de campagne&nbsp;: c'est le produit qui
fournit la matière colorée, comme le vêtement chez Nike.

**Les captures sont réelles.** Aucune maquette, aucun écran redessiné pour la photo&nbsp;:
`src/assets/shots/` vient directement de `npm run verify:ui` dans le dépôt de
l'application , la vérification visuelle de bout en bout, qui lance l'application sur une
base de démonstration et capture chaque écran. Les chiffres affichés sont donc ceux que
l'application calcule vraiment.

Les captures sont recadrées sur leur zone utile&nbsp;: la barre latérale se répète sur
chacune et n'apprend rien à la taille d'une carte, et les feuilles modales flottent sur un
fond assombri où elles occupaient un dixième du cadre.

**La démonstration d'enveloppe n'est pas maquillée.** `EnvelopeDemo.jsx` reprend le calcul
du logiciel tel quel (`backend/app/domain/envelopes.py`)&nbsp;: seuil d'alerte à 85&nbsp;%,
et l'état «&nbsp;sera dépassée&nbsp;» qui vient de la comparaison entre l'enveloppe et le
*projeté* , le déjà-dépensé plus le déjà-engagé. Bouger le curseur fait passer la carte
par les mêmes états que l'application.

## Charte

`src/index.css` reprend celle de l'application , mêmes teintes de données, même échelle
typographique, même tracking négatif dès le corps 17 , et lui ajoute l'or de la marque.

| Rôle | Variable | Emploi |
|---|---|---|
| Tout | `--ink`, `--canvas` | ~95 % de la surface du chrome |
| Atelier | `--soft-cloud` | Le fond de chaque capture, comme le gris studio des produits |
| Filets | `--hairline` | La seule profondeur du système , pas une ombre nulle part |
| Signal | `--gold` | **Une** chose : le prix. « Gratuit », et rien d'autre. |

L'or tient exactement le rôle que le rouge « solde » tient chez Nike&nbsp;: un signal de
prix, jamais du décor, jamais un bouton. Le seul autre endroit où il apparaît est le
logotype, qui porte sa propre matière.

La démonstration d'enveloppe garde, elle, les couleurs de l'application&nbsp;: c'est une
surface de produit, et une photographie garde ses couleurs.

## Structure

| Fichier | Rôle |
|---|---|
| `src/App.jsx` | Les cinq sections de la page, et le contenu |
| `src/Logo.jsx` | La marque en SVG inline , même tracé que `public/logo.svg` |
| `src/Icon.jsx` | Les marques système (macOS, Windows, Linux), en formes pleines |
| `src/EnvelopeDemo.jsx` | La démonstration interactive d'enveloppe |
| `src/index.css` | Charte, remise à zéro, échelle typographique |
| `src/App.css` | Mise en page des sections |

## À faire avant la mise en ligne

Les boutons de téléchargement pointent sur des ancres (`#mac`, `#windows`, `#linux`)&nbsp;:
il faut les remplacer par les vraies URL des binaires , publiés en *release* GitHub, ou
hébergés ailleurs. Les noms de fichiers annoncés dans les cartes sont ceux que produit
`npm run package:mac` / `:win` / `:linux` dans le dépôt de l'application.

La constante `VERSION` en tête de `src/App.jsx` est à garder alignée sur celle du
`package.json` de l'application.

Le site annonce qu'il n'y a **rien à installer**  c'est vrai depuis que le moteur de calcul
voyage compilé dans l'application. Si cette promesse changeait, la barre utilitaire, le
chapeau du bloc de campagne et la ligne « Aucun prérequis » seraient à revoir ensemble.
# Finance-vitrine
