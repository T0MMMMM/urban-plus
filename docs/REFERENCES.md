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

Relevés le 23 décembre 2026. Cinq pistes à comparer dans `prototypes/menu-pistes/` (en local). La 2 a été retenue, puis remplacée le 24 décembre (voir plus bas).

| Piste | Principe | Inspiration |
|---|---|---|
| 1. Fil | Les liens se déplient sous « MENU », sans fond | [Still Form](https://stillform.homes/) |
| 2. Moitié | Un volet de lin sur la moitié droite ; à gauche, l'image du lien survolé | [Springs](https://springs.estate/) |
| 3. Baie | La page coulisse comme une baie vitrée et découvre le jardin, avec les liens | Idée propre au projet |
| 4. Verre | Un panneau de verre sort du bouton | [Belgrade Arbor](https://belgradearbor.rs/en) |
| 5. Quatre carrés | Le picto grandit et devient quatre images, « Devis » au centre | Idée propre au projet ; images dans le menu vues chez [Dwell](https://dwell.au/) et [Lightship](https://www.lightshiprv.com/) |

Le 24 décembre 2026, le hero passe sur fond lin : le panneau lin ne s'y détache plus. Cinq pistes à comparer sur fond lin et noir, dans `prototypes/menu-pistes/fonds.html?piste=1` à `5` (en local). **Aucune n'est retenue.**

| Piste | Principe |
|---|---|
| 1. Contraste | Le même panneau, toujours de la couleur opposée à la section |
| 2. Fenêtre | Le même panneau, avec une photo du jardin |
| 3. Bardage | Des lames de bois glissent l'une après l'autre |
| 4. Verre | Une plaque de verre sombre qui flotte à droite |
| 5. Bloc | Un petit panneau sort du bouton, de la couleur opposée à la section |

Nouvelle série le même jour, demandée par le développeur : des textes seuls qui arrivent de la droite, et du verre. À comparer dans `prototypes/menu-pistes/verre.html?piste=1` à `8` (en local, ordinateur seulement). **Retenue : 8. Givre**, construite dans `site/` avec un seul verre, identique sur toutes les sections.

| Piste | Principe |
|---|---|
| 1. Ligne | Sans fond. Les liens se rangent dans l'en-tête, entre le logo et « FERMER » |
| 2. Marge | Sans fond. Les liens s'alignent à droite sous « FERMER », le mot géant s'efface |
| 3. Côte à côte | Sans fond. La page se réduit à gauche, les liens prennent la place |
| 4. Géant | Sans fond. La page s'efface, cinq lignes remplissent l'écran |
| 5. Bandeau | Une barre de verre traverse la page devant le cottage |
| 6. Pastilles | Une plaque de verre par lien, sous « FERMER » |
| 7. Plaque | Une vitre au centre de l'écran |
| 8. Givre | Toute la page passe derrière une vitre dépolie |

## Section Construction en 3D

Le 24 décembre 2026, cinq pistes à comparer dans `prototypes/cottage-nature-3d/construction.html?piste=1` à `5` (en local, configuration `cottage-nature-3d`). Textes provisoires.

| Piste | Principe | Fond |
|---|---|---|
| 1. Un jour au jardin | Un jardin vide, le cottage se monte pièce par pièce, du matin à la nuit | Jardin |
| 2. La pose | Le cottage descend du ciel, déjà fini, et se pose sur ses plots | Jardin |
| 3. Le plan se lève | Un plan d'architecte se dessine, prend du relief, puis devient réel | Lin |
| 4. La maquette | Le modèle s'ouvre et se referme devant des mots géants | Lin |
| 5. De l'atelier au jardin | Le cottage reste au centre, les trois décors défilent derrière lui | Noir, puis jardin |

**La piste 4 est retenue pour le hero**, à la place de la vidéo, et construite dans `site/`. La section Construction n'existe plus : elle fait partie du hero, voir ci-dessous.

### La suite du hero, en une seule section

Le 24 décembre 2026, demandé par le développeur : la 3D continue **dans la même section**, sans coupure, à partir de la dernière image du hero (baies ouvertes, « en 24 heures »). Le cottage ne quitte jamais l'écran et la caméra garde son élan. Cinq suites à comparer dans `prototypes/cottage-nature-3d/suite.html?suite=1` à `5` (en local, configuration `cottage-nature-3d`). Textes provisoires.

| Suite | Principe | Fond |
|---|---|---|
| 1. On entre | La caméra passe la baie ouverte, traverse le séjour et finit dans la chambre | Lin, puis intérieur |
| 2. La journée | 15 h, 19 h, 23 h : le soir tombe, les lampes s'allument | Lin, puis noir comme la section suivante |
| 3. Le jardin pousse | La pelouse s'étend, les arbres sortent de terre, la maquette devient un lieu | Lin, puis jardin |
| 4. Vu d'en haut | Le toit se soulève, la caméra monte jusqu'au plan meublé et légendé | Lin |
| 5. Le voyage | Le module part en camion, traverse un paysage de maquette et se pose | Lin |

**Retenu par le développeur** : un mélange des suites 3, 4 et 5, en un seul film de quatre phases qui commence dès le hero. Prototype : `prototypes/cottage-nature-3d/film.html` (en local).

| Phase | Ce qui se passe | Mot derrière |
|---|---|---|
| 1. La construction | Les murs puis le toit s'assemblent en 2 s, dès l'arrivée sur la page | Un cottage |
| 2. La route | La grue soulève le module, le camion recule dessous et l'emporte. Pas de décor autour, seulement les traits de la route | chez vous |
| 3. La pose | Le jardin pousse, la grue descend le module sur ses plots au bout de ses câbles, puis la terrasse et la pergola arrivent | en 24 heures |
| 4. Vu d'en haut | Le toit se soulève, la caméra monte jusqu'au plan, avec le nom des pièces | Aucun |

**Construit dans le site** le 24 décembre 2026, avec deux changements : le cottage a sa terrasse dès la première image, et les câbles l'emportent jusqu'au jardin, qui ne pousse plus. Règles à jour dans `DIRECTION_ARTISTIQUE.md`.

Textes du hero : cinq versions comparées en local. **Retenu** : « Un cottage / chez vous / en 24 heures », proposé par le développeur. Le délai est à confirmer avec Urban+.

À trancher : le cottage est livré assemblé. Le monter pièce par pièce dans le jardin (piste 1) peut laisser croire à un chantier. À confirmer avec Urban+ : la livraison par grue (piste 2) ou par camion (piste 5).

## Polices

- **Google Sans** : retenue. Libre (OFL), fichier dans `site/src/assets/fonts/`.
- **Familjen Grotesk** : retenue. Libre (OFL), fichier dans `site/src/assets/fonts/`.
- **Instrument Serif Italic** : retenue pour l'instant, pour deux grandes phrases. Libre (OFL), fichier dans `site/src/assets/fonts/`. Still Form utilise aussi Instrument Serif.
- **Instrument Sans** : non retenue. Libre (OFL), c'est la plus proche de F37 Bolton parmi 23 polices libres comparées : 5,5 % d'écart moyen sur la largeur des lettres, même hauteur de minuscules à 1 % près. Différence visible : le bas du g, du j et du y est arrondi, alors qu'il est carré chez Bolton. Radio Canada Big a des largeurs un peu plus proches (4,6 %), mais des minuscules plus hautes et un dessin plus gras.
- **F37 Bolton** : payante. Le site exige une licence web de [F37 Foundry](https://f37.com/information). Une version d'essai gratuite, incomplète, permet de la comparer avant d'acheter. Prix non relevé. Ne pas copier le fichier depuis un autre site.
