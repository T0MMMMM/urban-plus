# Site Urban+

Site statique : Astro, TypeScript et Tailwind.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # vérifie les types, puis génère dist/
```

## Où mettre quoi

| Dossier | Contenu |
|---|---|
| `src/pages/` | Une page par adresse. Elle assemble des sections, sans style propre. |
| `src/layouts/` | Le cadre commun : polices, en-tête, menu |
| `src/components/` | Les éléments communs à plusieurs pages |
| `src/components/home/` | Les sections propres à l'accueil. Même principe pour les autres pages. |
| `src/styles/tokens.css` | **Toutes les valeurs de la direction artistique** |
| `src/styles/base.css` | Le style par défaut des balises |
| `src/styles/glass.css` | Le verre |
| `src/scripts/` | Le code exécuté dans le navigateur |
| `src/assets/` | Polices, images et vidéos |

## Règles de style

- Une couleur, une taille de texte ou un rayon vient toujours de `tokens.css`. Les couleurs, tailles et rayons par défaut de Tailwind sont retirés.
- Ton d'une section : `tone-black` ou `tone-linen`. Le texte (`text-text`), le texte secondaire (`text-quiet`) et les filets (`border-line`) s'adaptent.
- Angles : `squircle-panel`, `squircle-inset`, `squircle-button`, `squircle-option`.
- Marges : `px-margin` et `py-section`.
- Titres : `h1`, `h2` et `h3` ont déjà leur style. `title-serif` est réservé au titre du hero et à la phrase finale de la 3D.
- Classes Tailwind pour la mise en page. Un bloc `<style>` dans le composant pour ce qui lui est propre.
