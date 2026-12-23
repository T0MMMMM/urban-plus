# Sites de référence

Sites retenus pour l'identité visuelle et les interactions d'Urban+. Valeurs relevées dans le navigateur le 22 décembre 2026, sur un écran de 1440 × 900. On reprend des principes, pas des contenus ni des images.

## Référence principale : Still Form

<https://stillform.homes/>, architecture résidentielle. **Le préféré du développeur**, surtout pour la section 3D à étapes.

### La section 3D à étapes

Elle reste fixée à l'écran pendant environ dix hauteurs de défilement (Three.js).

1. Une petite photo de la maison apparaît au centre, devant le nom de la marque en très grand.
2. La photo s'agrandit jusqu'à remplir l'écran.
3. Elle se transforme en modèle 3D, **dans le même cadrage**. C'est ce qui donne l'effet « wow ».
4. Le fond passe au bleu d'un plan d'architecte et la maison devient transparente.
5. Sept étapes suivent (vue complète, murs, toit, poteaux, escalier, fenêtres et portes…). À chacune, la caméra bouge et une seule partie reste pleine, le reste en filaire.
6. En bas à gauche, le nom de la partie et une ligne d'explication. En bas à droite, le numéro. Une barre et des points montrent l'avancement.
7. On peut aussi faire tourner le modèle à la main.

### Ce qu'on en tire pour Urban+

- Le hero montre une photo ou une vidéo réelle. La 3D vient ensuite.
- On reprend le principe des étapes au défilement, **pas** la photo qui se transforme en 3D.
- Notre scénario : un jardin vide, puis le cottage se construit au défilement (plots, ossature, bardage, toit, baies vitrées, pergola et terrasse, lumière), puis une phrase sur la rapidité de l'installation.
- L'en-tête très simple, avec le logo à gauche et le menu à droite. C'est un masque qui inverse les couleurs pixel par pixel (texte blanc en `mix-blend-mode: difference`), pas un changement de couleur par section.
- À faire mieux : son modèle 3D est assez pauvre dans la première vue, et la section est longue. Prévoir un moyen de la passer.

### Style

- Polices : Familjen Grotesk (titres de 108 px, lettres serrées de 5 à 7 %) et Instrument Serif.
- Couleurs : lin `#EDE6D6`, nuit `#2A2725`, noir `#0A0A0A`, blanc.
- Images aux coins arrondis de 12 px, colonnes espacées de 20 à 24 px.

## Autres références

| Site | Activité | À retenir | Polices | Couleurs |
|---|---|---|---|---|
| [Lightship](https://www.lightshiprv.com/) | Caravanes électriques | Hero plein écran, titres de 64 à 76 px en graisse normale, 100 à 200 px entre les sections | F37 Bolton | Noir, blanc, `#FAF6EF`, `#FA5C40` |
| [Vaulk](https://vaulk.com/fr-FR) | Abris modulaires français | Site sombre, modèle dessiné au trait, message en une phrase avec le délai | Telegraf | `#0E0F0F`, `#ECEEED`, `#F4682B` |
| [Springs](https://springs.estate/) | Résidences près d'un parc naturel | Deux couleurs seulement, très grands titres à empattements | Victor Serif, TT Commons Pro | `#162D24`, `#F5E8D1` |
| [Koto](https://koto.co.uk/) | Cabanes préfabriquées | Beaucoup de vide, photos naturelles, 96 px entre les sections | Proxima Nova | `#F5F1EA`, `#1A1A18` |
| [Base Habitation](https://basehabitation.com/fr/) | Cabanes modulaires, site en français | Vocabulaire et parcours proches des nôtres | Inter, IvyPresto Display | Blanc, `#F5F5E7`, `#FF3B36` |
| [Samara](https://www.samara.com/) | Maisons livrées finies | Très sobre, une photo et une phrase par produit | Regola | Blanc, noir |

## Layouts de hero

Relevés le 23 décembre 2026 sur un écran de 1440 × 810. Cinq pistes en sont tirées, plus la version actuelle, à comparer dans `prototypes/hero-pistes/` (en local). Aucune n'est retenue.

| Piste | Principe | Vu chez |
|---|---|---|
| 1. Horizon | La phrase coupée en deux, aux deux bords de l'image, sur une même ligne | [Lightship](https://www.lightshiprv.com/) |
| 2. Plein ciel | Titre en haut à gauche, deux liens dessous, le bas de l'image libre | [Still Form](https://stillform.homes/) |
| 3. Fenêtre sur le jardin | Mots dispersés autour d'une petite vidéo, sur une image de nature | [Dwell](https://dwell.au/) |
| 4. Cadre sur lin | Texte sur fond clair, image dans un cadre dessous | [Koto](https://koto.co.uk/), [Samara](https://www.samara.com/) |
| 5. Signature | Le nom de la marque sur toute la largeur | [montarville](https://montarville.ca/) |
| 6. Version actuelle | Titre en bas à gauche, fiche en verre à droite | [BCG](https://bcgbuildingdesign.com.au/) pour le titre |

### Pistes en plein écran

Deuxième série, demandée le 23 décembre 2026 : la vidéo reste en plein écran, seuls la position, la police et la taille du texte changent. À comparer dans `prototypes/hero-pistes/plein-ecran.html` (en local). **La piste B est retenue comme base** ; elle est déclinée plus bas. Les polices sont des essais, hors direction artistique.

| Piste | Position | Police |
|---|---|---|
| A. Bandeau | Une ligne en bas, d'un bord à l'autre, en capitales | Sofia Sans Extra Condensed |
| B. Murmure | Très petit, au centre de l'écran | Geist |
| C. Affiche | Grand titre centré en haut | Bodoni Moda |
| D. Escalier | Trois lignes fines en diagonale | Hanken Grotesk |
| E. Chiffre | « 1 à 2 jours » en géant, le reste en petit | Archivo large |

### Variantes de Murmure

Troisième série, partie de la piste B : texte petit, vidéo en plein écran, en-tête avec l'icône du menu. À comparer dans `prototypes/hero-pistes/murmure.html` (en local). **Retenue : 3. Relais**, construite dans `site/`.

| Variante | Principe |
|---|---|
| 1. Italique | Au centre, en Instrument Serif Italic |
| 2. Sous-titre | En bas au centre, comme dans un film |
| 3. Relais | Au centre, trois phrases qui se succèdent |
| 4. Marge | À mi-hauteur, contre le bord gauche, en Familjen Grotesk |
| 5. Verre | Au centre, avec le bouton de devis en verre juste dessous |
| 6. Trois temps | Trois parties de même longueur, réparties à espaces égaux sur toute la largeur, en Familjen Grotesk capitales |

## Menus

Relevés le 23 décembre 2026. Cinq pistes à comparer dans `prototypes/menu-pistes/` (en local). **Retenue : 2. Moitié**, construite dans `site/` sans les images : le site reste visible à gauche.

| Piste | Principe | Inspiration |
|---|---|---|
| 1. Fil | Les liens se déplient sous « MENU », sans fond | [Still Form](https://stillform.homes/) |
| 2. Moitié | Un volet de lin sur la moitié droite ; à gauche, l'image du lien survolé | [Springs](https://springs.estate/) |
| 3. Baie | La page coulisse comme une baie vitrée et découvre le jardin, avec les liens | Idée propre au projet |
| 4. Verre | Un panneau de verre sort du bouton | [Belgrade Arbor](https://belgradearbor.rs/en) |
| 5. Quatre carrés | Le picto grandit et devient quatre images, « Devis » au centre | Idée propre au projet ; images dans le menu vues chez [Dwell](https://dwell.au/) et [Lightship](https://www.lightshiprv.com/) |

## Polices

- **Google Sans** : retenue. Libre (OFL), fichier dans `site/src/assets/fonts/`.
- **Familjen Grotesk** : retenue. Libre (OFL), fichier dans `site/src/assets/fonts/`.
- **Instrument Serif Italic** : retenue pour l'instant, pour deux grandes phrases. Libre (OFL), fichier dans `site/src/assets/fonts/`. Still Form utilise aussi Instrument Serif.
- **Instrument Sans** : non retenue. Libre (OFL), c'est la plus proche de F37 Bolton parmi 23 polices libres comparées : 5,5 % d'écart moyen sur la largeur des lettres, même hauteur de minuscules à 1 % près. Différence visible : le bas du g, du j et du y est arrondi, alors qu'il est carré chez Bolton. Radio Canada Big a des largeurs un peu plus proches (4,6 %), mais des minuscules plus hautes et un dessin plus gras.
- **F37 Bolton** : payante. Le site exige une licence web de [F37 Foundry](https://f37.com/information). Une version d'essai gratuite, incomplète, permet de la comparer avant d'acheter. Prix non relevé. Ne pas copier le fichier depuis un autre site.
