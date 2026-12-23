# Règles pour les agents IA

Ces règles s'appliquent à tout assistant IA (Claude, Codex, Copilot, Cursor, Gemini…) qui travaille dans ce dépôt.

## Git

- **Ne jamais pousser** (`git push`, sous quelque forme que ce soit). Seul le développeur pousse.
- **Ne jamais apparaître comme auteur ni co-auteur d'un commit.** Les commits sont faits avec l'identité git du développeur (`git config user.name` / `user.email`), sans ligne `Co-Authored-By`, sans mention « Generated with … » ni aucune autre attribution à une IA dans le message.
- Ne jamais modifier `user.name`, `user.email` ni `core.hooksPath`, et ne jamais contourner les hooks (`--no-verify`).

Les hooks de `.githooks/` font respecter ces règles : `commit-msg` refuse toute attribution IA, `pre-push` bloque les pushs lancés depuis un agent.

## Développement

- **Le visuel d'abord.** On crée le visuel d'une section, puis ses textes et son contenu.
- **Tout en composants.** Une section ou un élément réutilisé est un composant Astro dans `site/src/components/`. Une page ne fait qu'assembler des composants. Avant d'en créer un, vérifier qu'aucun existant ne convient.
- **React seulement pour ce qui en a besoin** : la 3D et le formulaire de devis.
- **Un code propre, toujours.** Noms complets, en anglais. Une responsabilité par fichier. Pas de code mort, pas de copier-coller, pas d'option prévue « au cas où ». Une dépendance s'installe quand on s'en sert.
- **Le style vient de la direction artistique.** Couleurs, tailles de texte, angles et marges sont dans `site/src/styles/tokens.css`. Pas de valeur en double dans un composant.
- **Mobile d'abord.** Une section est finie quand elle est vérifiée sur mobile et sur ordinateur, au clavier, et avec « réduire les animations ».
- `npm run build` doit passer sans erreur ni avertissement avant chaque commit.

L'organisation des dossiers est dans `site/README.md`.

## Prototypes

- **Jamais sur GitHub.** Un essai, une maquette ou un brouillon va dans `prototypes/`, exclu par `.gitignore`. Ne jamais l'ajouter de force (`git add -f`).
- Le site n'importe rien depuis `prototypes/`. Une idée retenue est réécrite proprement dans `site/`.

## Documentation du projet

- Lire `docs/PROJET.md` (description, décisions) et `docs/CURRENT_STATE.md` (où en est le projet) avant de commencer.
- Mettre à jour `docs/CURRENT_STATE.md` à la fin de chaque étape : ce qui a été fait, ce qui reste, la tâche suivante.
