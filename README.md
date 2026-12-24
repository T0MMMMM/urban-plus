# Urban+ — refonte du site

Refonte du site [urbanplus.fr](https://urbanplus.fr/) : cottages bois et modules sanitaires mobiles fabriqués à Béziers.

Le code du site est dans [`site/`](site/README.md), les règles de développement dans [`AGENTS.md`](AGENTS.md). Les prototypes restent en local et ne sont pas dans ce dépôt.

- [Description du projet et décisions](docs/PROJET.md)
- [Feuille de route](docs/FEUILLE_DE_ROUTE.md)
- [Direction artistique](docs/DIRECTION_ARTISTIQUE.md)
- [Plan SEO](docs/SEO.md), à valider
- [Vidéo du hero, mise de côté](docs/VIDEO_HERO.md)
- [Sites de référence](docs/REFERENCES.md)
- [État actuel et tâche suivante](docs/CURRENT_STATE.md)
- [Règles de développement et règles pour les IA](AGENTS.md)

## Mise en place après un clone

Active les hooks git du projet (ils empêchent une IA de pousser ou d'apparaître comme auteur d'un commit) :

```sh
git config core.hooksPath .githooks
```
