# Règles pour les agents IA

Ces règles s'appliquent à tout assistant IA (Claude, Codex, Copilot, Cursor, Gemini…) qui travaille dans ce dépôt.

## Git

- **Ne jamais pousser** (`git push`, sous quelque forme que ce soit). Seul le développeur pousse.
- **Ne jamais apparaître comme auteur ni co-auteur d'un commit.** Les commits sont faits avec l'identité git du développeur (`git config user.name` / `user.email`), sans ligne `Co-Authored-By`, sans mention « Generated with … » ni aucune autre attribution à une IA dans le message.
- Ne jamais modifier `user.name`, `user.email` ni `core.hooksPath`, et ne jamais contourner les hooks (`--no-verify`).

Les hooks de `.githooks/` font respecter ces règles : `commit-msg` refuse toute attribution IA, `pre-push` bloque les pushs lancés depuis un agent.

## Documentation du projet

- Lire `docs/PROJET.md` (description, décisions) et `docs/CURRENT_STATE.md` (où en est le projet) avant de commencer.
- Mettre à jour `docs/CURRENT_STATE.md` à la fin de chaque étape : ce qui a été fait, ce qui reste, la tâche suivante.
