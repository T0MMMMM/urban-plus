# État actuel du projet

_Dernière mise à jour : 23 décembre 2026_

Avancement global, étape par étape : [FEUILLE_DE_ROUTE.md](FEUILLE_DE_ROUTE.md). Cocher les cases au fur et à mesure.

Les prototypes cités plus bas (`prototypes/`) sont en local, jamais sur GitHub. Règles de développement : `AGENTS.md`.

## Ce qui a été fait

- **Analyse du site actuel** (urbanplus.fr, Tilda) : offre, publics, structure, problèmes. Résumé dans `PROJET.md`.
- **Prototype 3D exploratoire** : un modèle du Cottage Nature fait avec forma (cube toit plat, façade mélèze, pergola, terrasse, intérieur meublé, enseignes avec le logo), affiché dans une page Three.js avec choix des couleurs, terrasse, enseignes et vue de l'intérieur. Conclusion : pas assez réaliste pour un effet « wow », écarté du hero. Les fichiers sont hors de ce dépôt, dans `Documents/forma/notes/urbanplus/` (`chalet.forma`, `chalet.glb`, `index.html`).
- **Deuxième prototype 3D** (`prototypes/cottage-nature-3d/`, Vite + React Three Fiber) : Cottage Nature modélisé d'après la photo du showroom, récit en cinq actes au défilement (accueil, vue éclatée, pergola et baies, nuit, studio de réglage) et formulaire de devis. Trois niveaux de qualité selon l'appareil, image fixe si WebGL manque. Mesuré à environ 12 ms par image sur un GPU intégré Intel Iris Xe. Il est autonome : il n'engage pas la stack du site. La 3D servirait dans une section à étapes, après le hero (voir `PROJET.md`). Non fait : essai sur un vrai téléphone, envoi du devis, dimensions réelles (celles du modèle sont estimées).
- **Décisions de cadrage** (détail dans `PROJET.md`) :
  - deux publics, campings et particuliers ; conversion = demande de devis ;
  - site statique maintenu par le développeur, pas de CMS ;
  - pas de prix affichés ;
  - visuels en placeholders, visuels définitifs produits plus tard par IA à partir des vraies photos ;
  - structure du site.
- **Technologies de développement validées** (22 décembre 2026) : Astro, React et React Three Fiber, TypeScript, Tailwind, GSAP et Lenis. Détail dans `PROJET.md`.
- **Logo actuel retracé en vectoriel** (`docs/identite/logo/`), en noir et en blanc, avec un symbole simplifié pour les petites tailles, et une version courte « URBAN » avec le plus en haut à droite. Le slogan « Projets & Inspirations » n'est pas repris, trop petit pour rester lisible.
- **Style retenu pour l'instant : noir et lin**, avec en-tête minimal en couleur inversée, glassmorphisme réaliste et angles en squircle (règles et valeurs dans `DIRECTION_ARTISTIQUE.md`). Première maquette, en local : `prototypes/identite/`.
- **Logo de l'en-tête** : « URBAN+ » en Familjen Grotesk majuscules, accordé à « MENU » (`dessiner_logo_texte.py`). Les versions dessinées restent disponibles (`dessiner_logo_court.py`).
- **En-tête validé** : logo, « MENU », icône à quatre carrés qui forme une croix, masque qui inverse les couleurs. Seul essai en cours : « URBAN » agrandi de 4 % pour compenser un effet d'optique.
- **Pictos de contenu abandonnés.** L'idée des cotes d'architecte est gardée pour plus tard (`docs/identite/cotes.svg`).
- **Polices** : Familjen Grotesk pour les titres (majuscules au cas par cas) et l'en-tête, Google Sans pour le texte. Instrument Serif Italic, pour l'instant, pour le titre du hero et la phrase finale de la 3D.
- **Structure décidée** : quatre pages (accueil, campings, particuliers, atelier) et sept sections sur l'accueil. Menu : Nos modèles, Pour les campings, Pour les particuliers, L'atelier, Devis. Détail dans `PROJET.md`.
- **Références notées** dans `REFERENCES.md`. La préférée est Still Form, surtout sa section 3D à étapes. Polices appréciées : Familjen Grotesk (libre) et F37 Bolton (payante), dont l'équivalent libre le plus proche est Instrument Sans.
- **Plan de la vidéo du hero** (`VIDEO_HERO.md`, 23 décembre 2026) : scénario en boucle « 24 heures au Cottage Nature », montage de huit plans en 14 s, avec les prompts des images et des clips. Un brouillon animé, fait avec le modèle 3D, montre les plans et le rythme (`prototypes/video-hero-brouillon/`). Une V1 **d'exemple**, montée avec huit clips générés dans Flow (`prototypes/video-hero-v1/`, 13,5 s en boucle, 5,6 Mo), montre ce qu'on peut obtenir. Elle sert de placeholder pour construire le hero, pas de vidéo à publier.
- **Site créé dans `site/`** (23 décembre 2026) : Astro, TypeScript, Tailwind. Couleurs, polices, tailles, espacements, angles et verre sont codés dans `site/src/styles/`. En place : en-tête, menu, bouton, hero et quatre pages. Sur l'accueil, chaque section a son composant dans `site/src/components/home/` ; toutes sauf le hero contiennent des placeholders. React, Three.js, GSAP et Lenis seront installés quand une section en aura besoin. Architecture : `site/README.md`.
- **Layout du hero choisi** (23 décembre 2026) après trois séries de pistes (`REFERENCES.md`) : vidéo en plein écran et trois phrases courtes qui se succèdent au centre : « Ouvrez la baie. », « Posez vos valises. », « Vous êtes chez vous. » Construit dans `site/` avec la vidéo d'exemple.
- **Menu choisi et construit** (23 décembre 2026) : un panneau lin avec les cinq liens glisse depuis la droite sur la moitié de l'écran, et le site reste visible à gauche. Règles dans `DIRECTION_ARTISTIQUE.md`.
- **Dépôt initialisé** avec les règles pour les agents IA (`AGENTS.md`) et les hooks git (`.githooks/`).

## Ce qui n'est pas encore validé

- La vidéo définitive du hero, à refaire plus tard. Dans l'exemple, l'intérieur des plans 3 et 4 ne correspond pas aux photos. Le retrait des enseignes du toit est à valider avec Urban+ (`VIDEO_HERO.md`).
- « URBAN » agrandi de 4 % dans l'en-tête : à garder ou à annuler.
- Le contenu des pages, leurs adresses, les redirections, et le téléphone et l'e-mail en bas du menu sont des propositions (`PROJET.md`).
- Les tailles, espacements, rayons et réglages du verre marqués « Proposé » dans `DIRECTION_ARTISTIQUE.md`.

Limites actuelles du site : les boutons de devis n'ouvrent pas de formulaire. Vu seulement dans un navigateur Chromium, pas sur un vrai téléphone.

## Ce qui doit être fait maintenant

Méthode : **le visuel d'abord**, les textes et le contenu ensuite.

1. **Créer le visuel de chaque section de l'accueil**, dans l'ordre, directement dans `site/`, sur mobile et sur ordinateur.
2. **Compléter la direction artistique au passage** : états des boutons, mouvement, formulaires.
3. **Demander à Urban+** les informations de l'étape 2 de la feuille de route, et faire valider le logo.

Reste à décider plus tard : l'hébergement, l'envoi des demandes de devis, les analytics et la bascule du domaine depuis Tilda.

## Tâche suivante

Concevoir la section « Construction en 3D », à partir d'un jardin vide. La vidéo définitive viendra plus tard et ne bloque pas la suite.
