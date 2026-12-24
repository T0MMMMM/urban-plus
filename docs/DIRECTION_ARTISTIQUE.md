# Direction artistique

Ce document fait foi pour le style du site. Ses valeurs sont codées dans [`site/src/styles/tokens.css`](../site/src/styles/tokens.css) : quand l'un change, changer l'autre. Les sites dont il s'inspire sont dans [REFERENCES.md](REFERENCES.md).

Deux niveaux :

- **Décidé** : demandé ou validé par le développeur.
- **Proposé** : valeur utilisée dans le site, à ajuster librement.

Les tailles sont calculées avec 1 rem = 16 px.

## L'idée

Un site net et impressionnant, où le cottage fait le spectacle. Beaucoup d'espace, de très grands titres, deux couleurs, et du verre posé sur les images. Le bois apporte la seule couleur chaude.

## Couleurs

**Décidé, pour l'instant** : noir et lin.

| Nom | Valeur | Usage |
|---|---|---|
| Noir | `#0E0F0F` | Fond principal, texte sur lin |
| Lin | `#F5F1EA` | Fond des sections claires, texte sur noir |

**Proposé** :

- Texte secondaire : 66 % de la couleur du texte, mélangée au fond.
- Filets et contours : 18 % de la couleur du texte, mélangée au fond.
- Pas de couleur d'accent. Le bouton principal prend la couleur du texte : lin sur noir, noir sur lin.
- Les sections noires et lin alternent pour rythmer la page.

## Logo

**Décidé** :

- Dans l'en-tête : « URBAN » écrit en Familjen Grotesk, en majuscules, avec le plus en haut à droite.
- La version avec cadre reste celle du logo actuel, retracée.
- Blanc sur fond sombre, noir sur fond clair, jamais coloré. Dans l'en-tête, c'est le masque qui donne la couleur.

Fichiers dans `identite/logo/` : `urban-plus-texte-*.svg` (en-tête, Familjen Grotesk), `urban-plus-*.svg` (avec cadre), `urban-plus-symbole-*.svg` (petites tailles). La version dessinée « lisible » et ses déclinaisons compact, ouvert et carré restent disponibles.

## Polices

**Décidé** : **Google Sans**, **Familjen Grotesk** et, pour l'instant, **Instrument Serif Italic**. Les trois sont libres (OFL), avec leurs fichiers et licences dans `site/src/assets/fonts/`.

- **Familjen Grotesk** : les titres, sauf les deux phrases ci-dessous, le logo de l'en-tête et le mot « MENU ».
- **Google Sans** : le texte courant et les boutons (proposé).
- **Instrument Serif Italic** : très peu présente. Proposé : la phrase qui conclut la 3D, nulle part ailleurs. Le hero ne l'utilise plus depuis le 23 décembre 2026. Graisse 400, interlettrage 0, espace entre les mots +0,05 em. Viaoda Libre a été essayée puis écartée.

Les titres ne sont pas forcément en majuscules : cela se décide au cas par cas. Par défaut, ils sont en casse normale. Le logo de l'en-tête et « MENU » sont toujours en majuscules.

## Tailles de texte

**Proposé.** Peu de tailles, avec un grand écart entre les titres et le reste. Les titres grandissent avec l'écran.

| Rôle | Taille | Graisse | Interligne | Espacement des lettres |
|---|---|---|---|---|
| Grand titre (h1, h2) | de 44 à 100 px : `clamp(2.75rem, 6vw, 6.25rem)` | 500 | 1 | −4,5 % |
| Mots géants du hero, en Familjen Grotesk | `min(18.6vw, 36svh)` | 500 | 0,9 | −6,5 % |
| Phrase finale de la 3D, en Instrument Serif Italic | comme un grand titre | 400 | 1 | 0 |
| « MENU » (« URBAN » : 20,8 px, à l'essai) | 20 px (`1.25rem`) | 600 | 1 | −2 % |
| Liens du menu | `min(11.5vw, 2rem + 4.8vw, 13svh, 7.5rem)` | 500 | 1,05 | −5,5 % |
| Petit titre (h3) | 18 px (`1.125rem`) | 600 | 1,2 | −1 % |
| Texte courant | 18 px (`1.125rem`) | 400 | 1,45 | normal |
| Boutons et commandes | 16 px (`1rem`) | 550 | 1,2 | normal |

- Titres courts, coupés en lignes équilibrées (`text-wrap: balance`), sur 11 à 15 caractères de large environ.
- Le texte courant et les boutons ne sont jamais tout en majuscules.
- Pas de petite étiquette au-dessus des titres, pas de mot mis en couleur dans un titre.

## Espacements

**Proposé**, à partir des mesures faites sur les sites de référence.

| Rôle | Valeur |
|---|---|
| Haut et bas d'une section | de 96 à 160 px : `clamp(6rem, 11vw, 10rem)` |
| Marges gauche et droite | de 20 à 60 px : `clamp(1.25rem, 4.2vw, 3.75rem)` |
| Entre le titre d'une section et son contenu | 64 px (`4rem`) |
| Entre les colonnes | 24 px (`1.5rem`) |
| Entre deux blocs du hero | 32 px (`2rem`) |
| Intérieur d'une fiche en verre | 24 à 28 px (`1.5rem` à `1.75rem`) |
| Entre les éléments d'une fiche | 20 px (`1.25rem`) |
| Lignes d'un tableau de caractéristiques | 20 px (`1.25rem`) en haut et en bas |
| Intérieur d'un bouton | 16 px en hauteur, 26 px en largeur (`1rem 1.6rem`) |

- Le hero occupe tout l'écran (`100svh`), une grande photo 85 % de sa hauteur, 70 % sur mobile.
- Sous 768 px de large (`48rem`), tout passe sur une colonne.
- Sur mobile, les grandes photos vont presque jusqu'aux bords : 12 px de marge (`0.75rem`).

## Angles

**Décidé** : `corner-shape: squircle`, un arrondi plus doux et continu qu'un arc de cercle. Il s'utilise toujours avec `border-radius`, qui en fixe la taille.

```css
.squircle {
  border-radius: var(--radius);
  corner-shape: squircle;
}
```

**Proposé** pour les rayons :

| Élément | `border-radius` |
|---|---|
| Grandes photos, cartes | 32 px (`2rem`) |
| Fiche posée dans une photo déjà arrondie | 24 px (`1.5rem`) |
| Boutons, barre de commandes | 20 px (`1.25rem`) |
| Option à l'intérieur d'une barre de commandes | 16 px (`1rem`) |

- Un élément placé dans un autre a toujours un rayon plus petit que son contenant.
- Les sections pleine largeur gardent des bords droits.
- Un navigateur qui ne connaît pas `corner-shape` affiche un arrondi classique de même rayon. C'est acceptable, rien à compenser.

## En-tête

**Validé, ne plus y toucher** (22 décembre 2026). La version de référence est `site/src/components/Header.astro`.

- Très simple : logo en haut à gauche, « MENU » et son icône en haut à droite, rien d'autre.
- Le logo et « MENU » doivent paraître de la même hauteur : même police, même graisse, même ligne de base. À taille égale, « MENU » semble plus grand à cause de son M large. « URBAN » est donc agrandi de 4 % (**à l'essai**). L'icône du menu a la hauteur des capitales et s'aligne dessus.
- Au survol de « MENU », les quatre carrés s'écartent un peu. Au clic, ils forment une croix et le menu s'ouvre (**décidé** le 23 décembre 2026, remplace l'ouverture au survol).
- Chaque lettre prend le **ton inverse du fond, sans couleur** : noire sur le lin et le ciel, blanche sur l'herbe, les arbres et la vitre du menu, grise au passage (**décidé** le 24 décembre 2026, remplace l'inversion des couleurs, violette sur le vert). Quand la limite entre deux fonds passe derrière le logo, elle le coupe en deux tons, comme chez [Still Form](https://stillform.homes/). Ce n'est pas un changement de couleur par section.
- Le réglage est dans `site/src/styles/inverted-tone.css`. Les mots sont des masques SVG, dessinés par `docs/identite/logo/dessiner_entete.py` : le relancer si la police, la graisse ou l'interlettrage change.

Taille de « MENU » : 20 px ; du logo : 20,8 px, à l'essai. Contenu du menu : voir `PROJET.md`.

**À surveiller** : sur une image, éviter un fond de ton moyen et gris derrière l'en-tête, seul cas où les lettres restent grises.

### Menu ouvert

**Décidé** (24 décembre 2026, remplace le panneau lin). Code dans `site/src/components/Menu.astro`, verre dans `site/src/styles/glass.css` (`frosted-glass`).

- Toute la page passe derrière une vitre dépolie, qui arrive de la droite en 0,9 s. **Le verre est le même sur toutes les sections**, claires ou sombres : flou de 26 px, image assombrie à 45 %, couleurs ravivées, voile noir à 25 %.
- Les cinq liens, très grands, arrivent de la droite l'un après l'autre. Ils sont à gauche, au milieu de l'écran ; en bas sur mobile, près du pouce.
- Au survol ou au clavier, les autres liens s'estompent.
- « MENU » devient « FERMER », à la même place. L'en-tête devient blanc de lui-même sur la vitre. Le menu se ferme aussi avec Échap, en cliquant sur la vitre ou en choisissant un lien.

## Glassmorphisme

**Décidé** : un vrai effet de verre, **pas un simple flou**. L'image reste visible derrière.

**Proposé**, ce qui fait le verre (`site/src/styles/glass.css` et `site/src/scripts/glass-lens.ts`) :

1. **Déformation** : sur 34 px le long des bords, l'image se courbe comme à travers une lentille, avec un décalage maximal de 46 px.
2. **Flou très léger** : 2,5 px, juste assez pour lire le texte.
3. **Couleurs ravivées** : saturation à 135 %.
4. **Teinte noire** à 36 %, avec un voile de lumière en diagonale. 66 % pour une commande qui peut passer au-dessus d'un fond clair.
5. **Arêtes** : une ligne claire en haut à gauche, un reflet plus faible en bas à droite.
6. **Ombre portée** douce, pour détacher la plaque de l'image.

Où l'utiliser :

- **Oui** : fiches et commandes posés sur une photo, une vidéo ou la 3D.
- **Non** : sur un fond uni, où l'effet ne se voit pas, ni sur le bouton principal, qui reste plein.

Contraintes techniques :

- La déformation (`backdrop-filter` avec un filtre SVG) ne marche que dans les navigateurs Chromium, comme Chrome et Edge. Ailleurs, le verre garde un flou de 9 px, ses arêtes et son ombre. Safari et Firefox restent à tester.
- Avec le réglage système « réduire la transparence », le verre devient un fond noir plein.
- L'effet coûte du calcul : peu de plaques visibles en même temps, et un essai sur de vrais téléphones est nécessaire.

## Icône du menu

**Décidé** : quatre petits carrés qui s'écartent au survol et se rejoignent en croix à l'ouverture, en 0,5 s. Code dans `site/src/components/MenuIcon.astro`.

## Pictos et cotes

**Décidé** : pas de famille de pictos. Deux essais ont été écartés : des pictos tous faits de quatre carrés, puis huit pictos au trait.

**À garder pour plus tard** : l'idée des **cotes**, ces lignes de mesure fermées par deux petits traits, comme sur un plan d'architecte. Elles se tracent quand l'élément apparaît. Dessin de départ : [identite/cotes.svg](identite/cotes.svg).

Pistes d'utilisation, à discuter :

- afficher la longueur, la largeur et la hauteur autour du cottage en 3D ;
- présenter les dimensions des modèles sur les pages campings et particuliers.

Les cotes affichées devront être les vraies dimensions, à obtenir d'Urban+.

## Hero et 3D

**Décidé** (24 décembre 2026) : le hero et la section 3D ne font qu'une seule section, un film joué au défilement.

| Phase | À l'image | Mots |
|---|---|---|
| 1. Le cottage | Il s'assemble à l'arrivée sur la page, complet, avec terrasse et pergola | Un cottage |
| 2. Le camion | La terrasse s'écarte, la grue pose le cottage sur le camion, le camion roule sur une route à deux voies, avec bornes et lignes blanches | chez vous |
| 3. Le jardin | La route s'éloigne vers le bas, puis le cottage descend au bout des câbles : le jardin, déjà planté, monte comme un panneau au bord net et recouvre les mots, derrière le cottage. Les câbles passent derrière les mots. Rien ne pousse | en 24 heures |
| 4. Le plan | Le toit s'ouvre, on passe au-dessus sans reculer. Légende du plan | |

- **Barre des phases** : quatre traits de 4 px aux bouts ronds, sur toute la largeur, en bas, sans fond. La phase active est toujours noire et monte de 6 px, sans grossir ; même mouvement au survol. Un clic l'active aussitôt et y emmène lentement (1,5 s + 0,75 s par hauteur d'écran, 8 s au plus). Depuis la section suivante, le retour au film prend 0,6 s. Écart entre les traits : 4 px. Molette, toucher ou clavier reprennent la main.
- **Légende du plan** : comme des cotes d'architecte. Deux traits fins alignés sur la largeur du cottage, un derrière et un devant, avec un repère à chaque mur et le nom centré sur chaque pièce. Sans article, sur une ligne, taille `text-label`. Les traits restent horizontaux et n'apparaissent qu'une fois la caméra arrivée.
- Pas de lien de devis dans le hero.
- Avec « réduire les animations », le cottage ne s'assemble pas, ne suit pas la souris, et le film suit le défilement sans inertie. Sans 3D sur l'appareil, une image fixe et le premier mot, sur un seul écran.

## Images

**Décidé** : l'IA peut améliorer la lumière, le ciel et le décor, jamais le produit.

## Accessibilité

- Contour visible sur l'élément actif au clavier : 2 px, à 4 px de distance.
- Réglage « réduire les animations » respecté : pas de défilement animé, et une version calme du film 3D.
- Contrastes calculés : 17,1 pour 1 entre noir et lin ; pour le texte secondaire, 7,7 sur noir et 5,9 sur lin. Le minimum recommandé est de 4,5.
- Texte lisible sur le verre, même quand l'image derrière est claire.

## Reste à définir

- Les formulaires, les états des boutons (survol, appui, désactivé) et les messages d'erreur.
- Le langage d'animation : durées, courbes, transitions entre les pages.
