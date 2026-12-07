# Urban+ — refonte du site

Refonte du site [urbanplus.fr](https://urbanplus.fr/) : cottages bois et modules sanitaires mobiles fabriqués à Béziers.

- [Description du projet et décisions](docs/PROJET.md)
- [État actuel et tâche suivante](docs/CURRENT_STATE.md)
- [Règles pour les agents IA](AGENTS.md)

## Mise en place après un clone

Active les hooks git du projet (ils empêchent une IA de pousser ou d'apparaître comme auteur d'un commit) :

```sh
git config core.hooksPath .githooks
```
