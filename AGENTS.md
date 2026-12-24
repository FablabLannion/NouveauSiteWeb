# AGENTS.md — Maintenance du site du FabLab de Lannion

Règles à suivre pour modifier le site, destinées aux bénévoles (avec ou sans assistant IA).

## Footer : copié dans chaque page (pas de `fetch`)

Le footer est **recopié en HTML dans chaque page**. Il n'est plus chargé par `fetch("Footer.html")`.

**Règle : toute modification du footer doit être répercutée sur tous les fichiers HTML qui le contiennent.** Après une modification, vérifier avec `grep -L` / `grep -l` qu'aucune page n'a été oubliée.

**Pourquoi ce choix à la place du `fetch` :**
- Le footer chargé par `fetch` n'est pas dans le HTML initial : il est invisible sans JavaScript et pour les robots et agents IA qui n'exécutent pas le JS. Les mentions légales, le contact et le lien GitHub n'étaient donc pas indexables (SEO et lisibilité par les agents).
- Le `fetch` fait apparaître le footer avec un léger retard, ajoute une requête réseau par page et ne fonctionne pas en `file://`.
- Le site est 100 % statique, sans build ni outil d'inclusion : GitHub Pages ne propose pas d'inclusion côté serveur.
- Choix assumé : on accepte le coût de maintenance (plusieurs fichiers à garder synchronisés) en échange de pages statiques simples, robustes et complètes.

## Polices : changer la graisse des titres

Les polices se règlent uniquement dans `fonts.css` (jamais de `font-family` ni de `font-weight` de titre en dur ailleurs).

- **Graisse de tout ce qui est en Fredoka (`h1` à `h6` et `.hero-surtitre`)** : variable `--graisse-titres` dans `fonts.css` (actuellement `600`, SemiBold). `style.css` et `essai-accueil.css` l'appliquent avec un repli (`var(--graisse-titres, 700)`) si `fonts.css` n'est pas chargé.
- Valeurs possibles : de `300` (Light) à `700` (Bold). Le fichier Fredoka est une police variable limitée à ces graisses : `800` est ramené à `700`.
- Changer cette seule valeur modifie tous les titres et surtitres du site. Tout nouvel élément en Fredoka doit utiliser cette variable, pas une graisse en dur. Les boutons, prix et gros chiffres gardent leur graisse propre (dans `style.css`).
- Pourquoi : l'animateur du FabLab a jugé le Bold trop lourd ; le SemiBold a été retenu.

## Accueil : ordre des sections

Ordre actuel de `index.html` : hero → « Ce que vous pouvez faire au FabLab » (services) → infos pratiques (`#infos`) → « Nos ateliers » → « Cette semaine au FabLab » → « Soutenir le FabLab ». Un changement d'ordre doit respecter la logique ci-dessous.

**Services avant les infos pratiques :**
- Le visiteur découvre d'abord ce qu'il peut faire au FabLab (« c'est quoi ? c'est pour moi ? »), et seulement ensuite comment venir. Les horaires et l'adresse servent à quelqu'un déjà convaincu.
- La zone juste sous le hero est la plus lue de la page : elle sert à convaincre. Les services y développent la promesse du titre (« Fabriquer, réparer, apprendre, ensemble ») et les mots-clés du hero.
- Les habitués, qui viennent surtout chercher les horaires, ne sont pas pénalisés : le bouton principal du hero, « Horaires et accès », mène directement à `#infos` (c'était l'ancien bouton « Venir au FabLab », renommé). Le footer reprend aussi l'adresse et le contact.
- Argument inverse écarté faute de statistiques de visite : si la plupart des visiteurs sont des habitués, des infos en haut leur feraient gagner du temps. À revoir si des statistiques le montrent.

**« Cette semaine » reste après « Nos ateliers » :**
- L'agenda cite des activités (Club 3D, Repair-Café…) sans les expliquer : il vient après leur présentation pour dire « quand y aller ».
- Il peut être vide quand aucun événement n'est publié : placé haut, un bloc vide donnerait l'image d'un lieu inactif.
- Les ateliers (robots, 3D, réparation) doivent être mis en avant, à la demande du président de l'association.
- On pourra le remonter juste après les infos pratiques quand il affichera, s'il n'y a aucun événement, les rendez-vous réguliers (horaires d'ouverture, clubs).

## Emojis : toujours masqués aux lecteurs d'écran
- Tout emoji affiché sur le site (texte HTML ou généré en JavaScript, par exemple les emojis des événements du planning) est placé dans `<span aria-hidden="true">…</span>`.
- Pourquoi : un lecteur d'écran lit chaque emoji par son nom (« pingouin, ordinateur portable, pingouin, Café Linux »), ce qui allonge et brouille l'écoute. Les emojis sont décoratifs : le texte qui les suit doit porter seul le sens.

## Vocabulaire du FabLab
- **Atelier libre** : les créneaux d'ouverture en accès libre, en dehors des formations et ateliers (mercredi, vendredi, samedi).
- **Atelier partagé** : un autre nom du lieu lui-même (le FabLab).
- **Ateliers / formations** : les événements de l'agenda, sur inscription.
- Ne pas confondre : des horaires d'ouverture sont ceux de l'« atelier libre ».

## Horaires : informations recopiées à plusieurs endroits
- Le site est statique, sans build ni `fetch` (voir « Footer ») : une même information peut être écrite dans plusieurs pages.
- Chaque copie est précédée d'un commentaire repère `<!-- HORAIRES-… : à modifier aussi dans … -->`. Avant de changer un horaire : `grep -rn "HORAIRES-" --include="*.html" .`, puis modifier **toutes** les copies listées.
  - `HORAIRES-ATELIER-LIBRE` : horaires de l'atelier libre, dans `index.html` (section `#infos`, source de référence) et `essai-accueil-a.html`.
  - `HORAIRES-CLUB-3D` : `index.html`, `essai-accueil-a.html`, `club-3d.html` (2 fois).
- `actualites.html` n'affiche pas les horaires : son bandeau renvoie vers `index.html#infos`. Ne pas y recopier les horaires.
- Pourquoi : les copies avaient déjà divergé (format différent, mention « en autonomie » manquante). Moins de copies = moins d'erreurs.

## Images : WebP obligatoire
- Toute image publiée sur le site est en **WebP** (photos, vignettes d'affiches…) ou en **SVG** (logos, icônes). Pas de JPG ni de PNG publiés, sauf les favicons (`favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`), que les navigateurs attendent dans ces formats.
- `width` et `height` toujours renseignés, à la taille réelle du fichier.
- Les affiches en PDF restent en PDF (document téléchargeable), mais sont compressées (images internes en JPEG) et leur poids est indiqué dans le lien.
- Pourquoi : le WebP pèse deux à trois fois moins qu'un JPG de qualité équivalente (vignettes des clubs : 78 → 34 Ko et 113 → 59 Ko), ce qui accélère l'affichage sur mobile et sur les connexions lentes.

## Homogénéité entre les pages : éléments communs
Les mesures communes sont des **variables CSS dans `:root` de `style.css`**, commentées : c'est la seule source des valeurs (ne pas les recopier ailleurs). Toute nouvelle page réutilise ces variables et classes au lieu d'en créer de nouvelles.
- **Haut de page** : lien d'évitement « Aller au contenu », `<nav-bar>`, `<main id="contenu">`, un seul `h1`. La barre de navigation fixe est déjà compensée par le `padding-top` du `body` : ne pas ajouter `--hauteur-navbar` en plus.
- **Hauteur du titre** : l'espace entre la barre et le `h1` est `--marge-haut-page`, appliqué en `padding-top` de la première section de chaque page (Actualités : `.planning-mensuel-section` ; Tarifs : `.tarifs`). Vérification : le `h1` doit être à la même distance du haut que sur `actualites.html` (185 px à l'écriture de cette règle, mobile et ordinateur).
- **Largeurs** : deux seulement. Largeur de page = classe `.container` (variable `--largeur-contenu`) pour toute section, grille ou planning : bords alignés sur la navbar et le footer. Texte courant (introductions, encarts `.bloc-texte`, pages de texte) = `max-width: var(--largeur-lecture)`, centré. Aucun `max-width` ni largeur en dur ailleurs.
- **`h1`** : style commun de `style.css` (couleur `--heading`, police des titres). Pas de taille propre à une page, pas de dégradé ni de texte transparent (`background-clip:text`) : invisible en mode contraste élevé.
- **Boutons** : hauteur ≥ 2,75rem (44 px), texte centré, pas d'ombre permanente ; mouvement au survol seulement dans `@media (prefers-reduced-motion: no-preference)`. Réutiliser une classe de bouton existante.
- **Liens dans le texte** : couleur `var(--link)` et soulignés. Liens externes : classe `.lien-externe`, `rel="noopener noreferrer"` et « (nouvel onglet) » en `.sr-only`.
- **Fonds de section rythmés** : classes communes de `style.css`, posées explicitement sur chaque `section`, jamais `nth-child` (ajouter ou retirer une section décalerait toutes les couleurs) : `section-fond--teinte-1` (bleu pâle), `section-fond--teinte-2` (vert pâle), `section-fond--accent` (violet plein, texte, liens et boutons inversés en blanc, focus `--focus-sur-accent`). Contrastes vérifiés dans les deux thèmes (ratios en commentaire des variables `--bg-section-*`). Pas deux sections colorées à la suite : alterner avec le fond neutre.
- **Panacher les couleurs de la charte** : toute page créée ou retouchée varie les 4 couleurs (violet, bleu, vert, ardoise) au lieu de rester en neutre, **en réutilisant le CSS existant** plutôt qu'en créant de nouvelles règles : fonds `section-fond--*` ci-dessus, et repères décoratifs du type liseré/pastille (modèle : `--famille-*` et `.tarifs-famille--*` de `tarifs.html`). La couleur reste décorative, jamais seule porteuse d'information (un titre ou un texte dit la même chose). Respecter les restrictions de la charte : pas de vert en texte sur fond clair, bleu réservé au grand texte, aux bordures et aux icônes en thème clair, violet en petit texte seulement en thème clair.
- **Gabarit de page de contenu** : bandeau `.tarifs` (h1 + intro + `.tarifs-sommaire`), sections `.tarifs-section` avec `.section-title` aligné à gauche, bloc final `.tarifs-suite` sur `section-fond--accent` avec `.tarifs-bouton`. Partagé par `tarifs.html` et `partenaires.html` malgré le préfixe « tarifs » : le réutiliser tel quel pour toute nouvelle page de ce type (renommage générique possible plus tard, sur toutes les pages à la fois).
- **Éléments non cliquables** (cartes de prix…) : aucun effet de survol, qui ferait croire à un lien.
- Pourquoi : en passant d'Actualités à Tarifs, le titre « sautait » de 52 px (marges différentes) ; chaque page avait aussi ses propres boutons et dégradés. Une valeur unique par mesure garde le site homogène quand une page est ajoutée ou modifiée.
