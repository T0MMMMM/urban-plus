# État actuel du projet

_Dernière mise à jour : 24 décembre 2026_

Avancement global, étape par étape : [FEUILLE_DE_ROUTE.md](FEUILLE_DE_ROUTE.md). Cocher les cases au fur et à mesure.

Les prototypes cités plus bas (`prototypes/`) sont en local, jamais sur GitHub. Règles de développement : `AGENTS.md`.

## Ce qui a été fait

- **Analyse du site actuel** (urbanplus.fr, Tilda) : offre, publics, structure, problèmes. Résumé dans `PROJET.md`.
- **Prototype 3D exploratoire** : un modèle du Cottage Nature fait avec forma (cube toit plat, façade mélèze, pergola, terrasse, intérieur meublé, enseignes avec le logo), affiché dans une page Three.js avec choix des couleurs, terrasse, enseignes et vue de l'intérieur. Conclusion : pas assez réaliste pour un effet « wow », écarté du hero. Les fichiers sont hors de ce dépôt, dans `Documents/forma/notes/urbanplus/` (`chalet.forma`, `chalet.glb`, `index.html`).
- **Deuxième prototype 3D** (`prototypes/cottage-nature-3d/`, Vite + React Three Fiber) : Cottage Nature modélisé d'après la photo du showroom, récit en cinq actes au défilement (accueil, vue éclatée, pergola et baies, nuit, studio de réglage) et formulaire de devis. Trois niveaux de qualité selon l'appareil, image fixe si WebGL manque. Mesuré à environ 12 ms par image sur un GPU intégré Intel Iris Xe. Il est autonome : il n'engage pas la stack du site. Son modèle sert de base au film du hero. Non fait : essai sur un vrai téléphone, envoi du devis, dimensions réelles (celles du modèle sont estimées).
- **Décisions de cadrage** (détail dans `PROJET.md`) :
  - deux publics, campings et particuliers ; conversion = demande de devis ;
  - site statique maintenu par le développeur, pas de CMS ;
  - pas de prix affichés ;
  - visuels en placeholders, visuels définitifs produits plus tard par IA à partir des vraies photos ;
  - structure du site.
- **Technologies de développement validées** (22 décembre 2026) : Astro, React et React Three Fiber, TypeScript, Tailwind, GSAP et Lenis. Détail dans `PROJET.md`.
- **Logo actuel retracé en vectoriel** (`docs/identite/logo/`), en noir et en blanc, avec un symbole simplifié pour les petites tailles, et une version courte « URBAN » avec le plus en haut à droite. Le slogan « Projets & Inspirations » n'est pas repris, trop petit pour rester lisible.
- **Style retenu pour l'instant : noir et lin**, avec en-tête minimal en ton inversé, glassmorphisme réaliste et angles en squircle (règles et valeurs dans `DIRECTION_ARTISTIQUE.md`). Première maquette, en local : `prototypes/identite/`.
- **Logo de l'en-tête** : « URBAN+ » en Familjen Grotesk majuscules, accordé à « MENU » (`dessiner_logo_texte.py`). Les versions dessinées restent disponibles (`dessiner_logo_court.py`).
- **En-tête validé** : logo, « MENU », icône à quatre carrés qui forme une croix, lettres dans le ton inverse du fond, du noir au blanc. Seul essai en cours : « URBAN » agrandi de 4 % pour compenser un effet d'optique.
- **Pictos de contenu abandonnés.** L'idée des cotes d'architecte est gardée pour plus tard (`docs/identite/cotes.svg`).
- **Polices** : Familjen Grotesk pour les titres (majuscules au cas par cas) et l'en-tête, Google Sans pour le texte. Instrument Serif Italic, pour l'instant, pour le titre du hero et la phrase finale de la 3D.
- **Structure décidée** : quatre pages (accueil, campings, particuliers, atelier) et six sections sur l'accueil, le hero et la 3D n'en faisant plus qu'une. Menu : Nos modèles, Pour les campings, Pour les particuliers, L'atelier, Devis. Détail dans `PROJET.md`.
- **Références notées** dans `REFERENCES.md`. La préférée est Still Form, surtout sa section 3D à étapes. Polices appréciées : Familjen Grotesk (libre) et F37 Bolton (payante), dont l'équivalent libre le plus proche est Instrument Sans.
- **Plan de la vidéo du hero** (`VIDEO_HERO.md`, 23 décembre 2026) : scénario en boucle « 24 heures au Cottage Nature », montage de huit plans en 14 s, avec les prompts des images et des clips. Un brouillon animé, fait avec le modèle 3D, montre les plans et le rythme (`prototypes/video-hero-brouillon/`). Une V1 **d'exemple**, montée avec huit clips générés dans Flow (`prototypes/video-hero-v1/`, 13,5 s en boucle, 5,6 Mo), montre ce qu'on peut obtenir. Elle sert de placeholder pour construire le hero, pas de vidéo à publier.
- **Site créé dans `site/`** (23 décembre 2026) : Astro, TypeScript, Tailwind. Couleurs, polices, tailles, espacements, angles et verre sont codés dans `site/src/styles/`. En place : en-tête, menu, bouton, hero et quatre pages. Sur l'accueil, chaque section a son composant dans `site/src/components/home/` ; toutes sauf le hero contiennent des placeholders. GSAP et Lenis seront installés quand une section en aura besoin. Architecture : `site/README.md`.
- **Hero en film 3D** (24 décembre 2026), construit dans `site/src/components/home/film/` : quatre phases au défilement, sur dix hauteurs d'écran. Le cottage avec sa terrasse, le camion, la descente au bout des câbles dans le jardin, le plan vu du dessus avec les pièces nommées. Il remplace la vidéo et la section « Construction en 3D » : c'est maintenant une seule section. Modèle compressé (1,6 Mo) et jardin entièrement calculé, sans image à télécharger. Rien n'est recalculé quand rien ne bouge. Image fixe si l'appareil n'a pas la 3D. Mesuré sur le PC de développement en 1440 × 810 : 90 images par seconde sur le lin, 50 à 58 dans le jardin (avant la descente verticale et la salle de bain : à remesurer).
- **Menu choisi et construit** (24 décembre 2026, remplace le panneau lin) : toute la page passe derrière une vitre dépolie, la même sur toutes les sections, avec cinq grands liens. Règles dans `DIRECTION_ARTISTIQUE.md`.
- **Cinq pistes 3D** (24 décembre 2026), en prototype local. La 4 est devenue le hero. Liste dans `REFERENCES.md`.
- **Audit SEO des deux sites sources et plan SEO** (24 décembre 2026) : urbanplus.fr et untoitenplus.com, dont le nouveau site reprendra les informations. Plan, liste de pages proposée et avis sur les pages de besoin dans [SEO.md](SEO.md). Rien n'est encore codé.
- **Dépôt initialisé** avec les règles pour les agents IA (`AGENTS.md`) et les hooks git (`.githooks/`).

## Ce qui n'est pas encore validé

- **Le plan SEO** ([SEO.md](SEO.md)) : à relire par le développeur, plus tard. Rien n'en est codé d'ici là.
- **Le statut du Cottage Nature** : le site actuel le vend comme un mobil-home, qui ne s'installe pas dans un jardin privé, alors que le hero le montre. À éclaircir avec Urban+ avant d'écrire la page Particuliers (`SEO.md`, point 2).
- **Trois pages en plus** pour le référencement : sanitaires, Cottage Nature, réglementation (`SEO.md`, point 3).
- **« en 24 heures » dans le hero** : à confirmer avec Urban+ avant la mise en ligne. Leur site annonce « 1 jour » sur la fiche et « 1–2 jours » dans la FAQ.
- Le film du hero : rythme, cadrages et réalisme du jardin, à valider par le développeur. Livraison par camion et pose à la grue à confirmer avec Urban+. La salle de bain est un aménagement d'exemple, dans la pièce de droite que le modèle laissait vide : demander le vrai plan.
- Le modèle 3D : dimensions estimées d'après photo, à caler sur les vraies.
- « URBAN » agrandi de 4 % dans l'en-tête : à garder ou à annuler.
- Le contenu des pages, leurs adresses, les redirections, et le téléphone et l'e-mail en bas du menu sont des propositions (`PROJET.md`).
- Les tailles, espacements, rayons et réglages du verre marqués « Proposé » dans `DIRECTION_ARTISTIQUE.md`.

Limites actuelles du site : les boutons de devis n'ouvrent pas de formulaire. Vu seulement dans un navigateur Chromium, pas sur un vrai téléphone.

## Ce qui doit être fait maintenant

Méthode : **le visuel d'abord**, les textes et le contenu ensuite.

1. **Section « Deux entrées »** : le choix entre camping et particulier, juste après le film. Fichier : `site/src/components/home/Audiences.astro`.
2. **Section « Nos modèles »**, juste après. Fichier : `site/src/components/home/Models.astro`. Dans la page, elle est encore placée après « Vivre dedans » : la remonter dans `site/src/pages/index.astro`.
3. **Plan SEO** : relecture et validation par le développeur, quand il le souhaite. Cela ne bloque pas les deux sections.

En parallèle :

- Compléter la direction artistique au passage : états des boutons, mouvement, formulaires.
- Demander à Urban+ les informations de l'étape 2 de la feuille de route, et faire valider le logo.
- Essayer le film du hero sur un vrai téléphone, puis sur Safari et Firefox.

Reste à décider plus tard : l'hébergement, l'envoi des demandes de devis, les analytics et la bascule du domaine depuis Tilda.

## Tâche suivante

Créer le visuel de la section « Deux entrées » : le choix entre camping et particulier.
