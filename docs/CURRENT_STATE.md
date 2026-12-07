# État actuel du projet

_Dernière mise à jour : 7 décembre 2026_

## Ce qui a été fait

- **Analyse du site actuel** (urbanplus.fr, Tilda) : offre, publics, structure, problèmes. Résumé dans `PROJET.md`.
- **Prototype 3D exploratoire** : un modèle du Cottage Nature fait avec forma (cube toit plat, façade mélèze, pergola, terrasse, intérieur meublé, enseignes avec le logo), affiché dans une page Three.js avec choix des couleurs, terrasse, enseignes et vue de l'intérieur. Conclusion : pas assez réaliste pour un effet « wow », écarté du hero. Les fichiers sont hors de ce dépôt, dans `Documents/forma/notes/urbanplus/` (`chalet.forma`, `chalet.glb`, `index.html`).
- **Décisions de cadrage** (détail dans `PROJET.md`) :
  - deux publics, campings et particuliers ; conversion = demande de devis ;
  - site statique maintenu par le développeur, pas de CMS ;
  - pas de prix affichés ;
  - visuels en placeholders, visuels définitifs produits plus tard par IA à partir des vraies photos ;
  - arborescence retenue.
- **Dépôt initialisé** avec les règles pour les agents IA (`AGENTS.md`) et les hooks git (`.githooks/`).

## Ce qui doit être fait maintenant

**Étape 1 : choisir les technologies.** Les sections sont définies ; il reste à décider :

1. **Le framework du site statique**, en tenant compte du besoin de pages riches en médias (vidéo en hero, galeries) et d'animations soignées.
2. **Le style** : CSS pur, Tailwind ou autre.
3. **Le formulaire de devis** : comment les demandes arrivent chez Urban+ (e-mail, service de formulaires, fonction serverless), avec protection anti-spam et respect du RGPD.
4. **L'hébergement et le nom de domaine** : bascule de urbanplus.fr depuis Tilda.
5. **Les animations et la vidéo** : bibliothèque d'animation éventuelle, formats et poids de la vidéo du hero.

## Tâche suivante

Comparer 2 ou 3 options pour chacun de ces points, avec leurs avantages et inconvénients, puis arrêter les choix et les consigner dans `PROJET.md`.

Une fois les technologies choisies : **étape 2**, créer le squelette du site (toutes les pages de l'arborescence, navigation, mise en page responsive) avec des placeholders pour tous les visuels.
