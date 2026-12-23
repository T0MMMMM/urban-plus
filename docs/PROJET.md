# Refonte du site Urban+

## Le client

**Urban+** (Urban Plus) conçoit et fabrique à Béziers (34) des constructions mobiles à ossature bois, assemblées en atelier et livrées prêtes à l'emploi :

- **Cottage Nature** : mobil-home / cottage bois habitable toute l'année (isolé 4 saisons), posé sur plots, sans fondation.
- **Campisanit 1** et **Campisanit 2** : modules sanitaires mobiles pour campings. Le Campisanit 2 est un double module pour deux emplacements (4,095 × 3,643 m, chauffe-eau 80 L, LED à détection, VMC simple flux, douche thermostatique, WC suspendu, évier extérieur, robinet camping-car).

Fabrication en 7 à 21 jours, installation en 1 à 2 jours, sans équipe de montage sur place.

Site actuel : <https://urbanplus.fr/> (Tilda).

## Objectif de la refonte

Faire du site un outil commercial dont la conversion principale est la **demande de devis**, avec un effet « wow » dès l'arrivée.

### Le message à faire passer

**Montrer à quel point c'est pratique et facile à mettre en place.** C'est le cœur de l'argumentaire : fabriqué en atelier, livré prêt à l'emploi, posé sur plots sans fondation, installé en 1 à 2 jours, sans équipe de montage sur place. Chaque page doit rendre cette simplicité évidente, en la montrant (étapes, délais, visuels de livraison et de pose) plutôt qu'en l'affirmant.

### Les priorités

1. **La refonte visuelle.** C'est ce qui compte le plus : il faut créer un vrai style visuel, propre à Urban+, reconnaissable, et non un site générique de plus.
2. **Les animations et les motions.** Transitions de pages, apparitions au défilement, micro-interactions sur les boutons et les cartes, mise en scène des visuels. Elles servent le récit (montrer la simplicité, le passage de l'atelier au terrain) et ne sont jamais gratuites. Elles respectent `prefers-reduced-motion`.
3. **La fluidité de l'UX.** Navigation évidente, aucune saccade, chargement rapide, parcours vers le devis sans friction.
4. **Le mobile, à ne surtout pas négliger.** Le site sera beaucoup consulté sur téléphone. On conçoit d'abord pour le mobile (mobile first) : mise en page, tailles des zones tactiles, navigation au pouce, formulaire de devis confortable sur petit écran, animations et vidéo qui restent fluides et légères sur un téléphone moyen en 4G. Chaque section est validée sur mobile avant d'être considérée comme finie.

Deux publics, avec chacun son parcours :

| Public | Ce qu'il cherche | Produits |
|---|---|---|
| **Campings, parcs de loisirs** | Monter en gamme (zones premium), viabiliser des emplacements, fiabilité, délais | Campisanit 1 et 2, Cottage Nature |
| **Particuliers, investisseurs** | Résidence secondaire ou locative, habitable toute l'année, installation rapide | Cottage Nature |

## Décisions prises

- **Méthode : le visuel d'abord** (23 décembre 2026). On crée le visuel de chaque section directement dans le site, puis on écrit les textes et le contenu. D'ici là, les textes affichés sont provisoires.
- **Maintenance** : le site est maintenu par le développeur uniquement. Urban+ ne touche pas au code et le contenu change rarement. → Site statique, pas de CMS ni d'interface d'administration.
- **Pas de prix affichés.** Tout passe par la demande de devis.
- **Visuels en placeholders** pour l'instant. Les photos et vidéos définitives seront produites plus tard à partir des vraies photos d'Urban+, retouchées et animées par IA. Règle : l'IA améliore l'environnement (lumière, ciel, mise en scène), jamais le produit lui-même, qui doit rester fidèle à ce que le client recevra.
- **Photo ou vidéo dans le hero, puis construction du cottage en 3D** (22 décembre 2026, remplace la 3D dans le hero décidée le même jour). Le hero repose sur une photo ou une vidéo tournée en 4K, dont on sert des versions compressées (à confirmer sur maquette). Précision du 23 décembre 2026 : ce sera une vidéo en boucle, générée avec Gemini à partir des vraies photos (`VIDEO_HERO.md`). Une vidéo d'exemple sert de placeholder ; la définitive sera refaite plus tard. La section suivante montre un jardin vide, puis le défilement construit le cottage en 3D, pièce par pièce. Une phrase conclut, dans l'esprit de : « Vous voyez ? Ça ne prendra pas plus de temps pour l'installer chez vous. » Le passage d'une photo à la 3D, vu chez Still Form, n'est pas repris. Base de travail : `prototypes/cottage-nature-3d/`.
- **Style visuel** (22 décembre 2026) : noir et lin pour l'instant, Google Sans, Familjen Grotesk et un peu d'Instrument Serif Italic, en-tête minimal en masque inversé, glassmorphisme réaliste, angles en squircle. Toutes les règles et valeurs sont dans `DIRECTION_ARTISTIQUE.md`.
- **Logo** : on garde le logo actuel, retracé par nos soins en vectoriel (décidé le 22 décembre 2026). Fichiers dans `docs/identite/logo/`. Dans l'en-tête, « URBAN » est écrit en Familjen Grotesk, en majuscules, avec le plus en haut à droite. La version dessinée « lisible » et ses déclinaisons restent disponibles. Blanc sur fond sombre, noir sur fond clair, jamais coloré.
- **Technologies de développement** (validées le 22 décembre 2026) :
  - Astro pour les pages, générées à l'avance en HTML ;
  - React et React Three Fiber pour la 3D et le formulaire de devis ;
  - TypeScript, Tailwind pour le style, GSAP et Lenis pour les animations.
  - Hébergement, envoi des devis et analytics : à décider plus tard.

## Non-objectifs

- Pas d'e-commerce, pas de paiement en ligne, pas de prix.
- Pas d'espace client ni de back-office.

## Structure du site

**Décidé** (22 décembre 2026) : quatre pages. Cela remplace l'arborescence de départ et l'idée d'un site en une seule page.

| Page | Adresse (proposée) | Contenu (proposé) |
|---|---|---|
| **Accueil** | `/` | Les sept sections ci-dessous |
| **Pour les campings** | `/campings` | Bénéfices, Campisanit 1 et 2 en détail, Cottage Nature en location, témoignages de campings |
| **Pour les particuliers** | `/particuliers` | Cottage Nature en détail, usages, terrain et réglementation, témoignages de particuliers |
| **L'atelier** | `/atelier` | Béziers, l'équipe, la fabrication, les matériaux |

S'y ajoutent les mentions légales, la politique de confidentialité et la page 404. Il n'y a ni page Réalisations (la section « Nos modèles » de l'accueil en tient lieu), ni page par modèle : le détail des produits va dans les pages campings et particuliers.

### Sections de l'accueil

| | Section | Ce que le visiteur doit se dire | Forme |
|---|---|---|---|
| 1 | **Hero** | « C'est beau, je veux le même » | Vidéo ou photo plein écran, titre, bouton devis |
| 2 | **Construction en 3D** | « C'est aussi simple que ça ? » | Jardin vide, cottage qui se monte, phrase finale |
| 3 | **Deux entrées** | « C'est fait pour moi » | Deux grandes images : camping, particulier |
| 4 | **Vivre dedans** | « Je m'y vois » | Intérieur, terrasse, été et hiver, fiches en verre |
| 5 | **Nos modèles** (`#modeles`) | « Il y a celui qu'il me faut » | Cottage Nature en grand, les deux Campisanit ensuite |
| 6 | **Témoignages** | « D'autres l'ont fait » | Avis de clients, avec une photo de leur projet livré |
| 7 | **Devis** (`#devis`) | « Je me lance » | Une phrase, le formulaire, deux ou trois questions fréquentes |

Le devis est une ancre de l'accueil, pas une page. Les témoignages viennent de vrais clients, avec leur accord.

Le formulaire de devis demande le profil (camping ou particulier), le modèle, la quantité, le lieu d'installation, le délai souhaité, un message et les coordonnées, pour qu'Urban+ reçoive des demandes directement exploitables.

### Menu

**Décidé** (22 décembre 2026), dans l'ordre :

1. Nos modèles (ancre `#modeles` de l'accueil)
2. Pour les campings
3. Pour les particuliers
4. L'atelier
5. Devis (ancre `#devis` de l'accueil), pour contacter Urban+ facilement

Le logo ramène à l'accueil. Proposé en plus, en petit : téléphone et e-mail.

### Redirections à la mise en ligne (proposé)

`/campisanit1` et `/campisanit2` vers `/campings`, `/info` vers `/atelier`.

## Pages du site actuel

Relevées le 22 décembre 2026 à partir du plan du site et des liens.

| Adresse | Contenu |
|---|---|
| `/` | Accueil, avec des ancres : modules sanitaires, cottage, avantages, galerie, contact |
| `/campisanit1` | Équipements détaillés du Campisanit 1, formulaire |
| `/campisanit2` | Équipements détaillés du Campisanit 2, formulaire |
| `/info` | Présentation de l'entreprise et de son fondateur, formulaire |

Le Cottage Nature n'a pas de page. Les mêmes trois pages existent aussi en double sous `/page31801111.html`, `/page31801313.html` et `/page31801386.html`. À la mise en ligne, les rediriger comme les adresses principales.

## Problèmes du site actuel à corriger

- Contenu inachevé : phrase du hero coupée (« C'est une excellente solution pour | »), champ « Dimensions » vide pour le Cottage Nature, « © 2022 », fautes (« une mobil-home »).
- Informations contradictoires : installation « 1 jour » sur la fiche contre « 1–2 jours » dans la FAQ ; deux adresses e-mail différentes.
- Le logo renvoie vers google.com au lieu de l'accueil.
- Aucune fiche technique du cottage, aucune réalisation détaillée, pas de bouton devis.
- Formulaire sans champ message, images sans texte alternatif, bandeau cookies sans lien vers une politique.

## À confirmer avec Urban+

- L'adresse e-mail de contact à garder.
- La durée d'installation à afficher (1 jour ou 1–2 jours).
- Les dimensions et équipements du Cottage Nature.
- Les affirmations réglementaires (« sans permis », « sans fondation ») : à valider avant publication.
- Les témoignages de clients (campings et particuliers), avec leur accord, leur nom et une photo du projet livré.
- Ce que le client doit faire lui-même : le site actuel annonce une « installation clé en main », mais les fiches Campisanit disent que la terrasse et les marches sont « à caler par le client », et l'évier « à poser » et « à raccorder ».
- Le logo que nous aurons refait en vectoriel.
