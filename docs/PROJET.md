# Refonte du site Urban+

## Le client

**Urban+** (Urban Plus) conçoit et fabrique à Béziers (34) des constructions mobiles à ossature bois, assemblées en atelier et livrées prêtes à l'emploi :

- **Cottage Nature** : mobil-home / cottage bois habitable toute l'année (isolé 4 saisons), posé sur plots, sans fondation.
- **Campisanit 1** et **Campisanit 2** : modules sanitaires mobiles pour campings. Le Campisanit 2 est un double module pour deux emplacements (4,095 × 3,643 m, chauffe-eau 80 L, LED à détection, VMC simple flux, douche thermostatique, WC suspendu, évier extérieur, robinet camping-car).

Fabrication en 7 à 21 jours, installation en 1 à 2 jours, sans équipe de montage sur place.

Site actuel : <https://urbanplus.fr/> (Tilda).

## Objectif de la refonte

Faire du site un outil commercial dont la conversion principale est la **demande de devis**, avec un effet « wow » dès l'arrivée.

Deux publics, avec chacun son parcours :

| Public | Ce qu'il cherche | Produits |
|---|---|---|
| **Campings, parcs de loisirs** | Monter en gamme (zones premium), viabiliser des emplacements, fiabilité, délais | Campisanit 1 et 2, Cottage Nature |
| **Particuliers, investisseurs** | Résidence secondaire ou locative, habitable toute l'année, installation rapide | Cottage Nature |

## Décisions prises

- **Maintenance** : le site est maintenu par le développeur uniquement. Urban+ ne touche pas au code et le contenu change rarement. → Site statique, pas de CMS ni d'interface d'administration.
- **Pas de prix affichés.** Tout passe par la demande de devis.
- **Visuels en placeholders** pour l'instant. Les photos et vidéos définitives seront produites plus tard à partir des vraies photos d'Urban+, retouchées et animées par IA. Règle : l'IA améliore l'environnement (lumière, ciel, mise en scène), jamais le produit lui-même, qui doit rester fidèle à ce que le client recevra.
- **3D écartée du hero.** Un prototype de chalet 3D a été fait (voir `CURRENT_STATE.md`) mais il n'est pas assez réaliste pour un effet « wow ». Une section 3D pourra revenir plus tard, sur la fiche Cottage Nature.

## Non-objectifs

- Pas d'e-commerce, pas de paiement en ligne, pas de prix.
- Pas d'espace client ni de back-office.

## Arborescence retenue

```
Accueil
├── Hero (vidéo placeholder) + « Demander un devis »
├── Double entrée : [Je gère un camping] [Je suis un particulier]
├── Atouts : installé en 1–2 j · sans fondation · fabriqué à Béziers · 4 saisons
├── Nos modèles : Cottage Nature · Campisanit 1 · Campisanit 2
├── Comment ça marche : devis → fabrication 7–21 j → livraison → pose
├── Réalisations (aperçu) · FAQ courte · bandeau devis
│
├── /professionnels      bénéfices pour les campings, viabilisation, zones premium, références
├── /particuliers        résidence secondaire, investissement locatif, réglementation
├── /modeles/cottage-nature
├── /modeles/campisanit-1
├── /modeles/campisanit-2   galerie, dimensions, équipements, plan, options, délais
├── /realisations        galerie de projets livrés
├── /entreprise          histoire, atelier, valeurs
├── /faq
├── /devis               formulaire en étapes : profil → modèle → quantité et lieu → coordonnées
└── mentions légales · politique de confidentialité
```

Le formulaire de devis demande le profil (camping ou particulier), le modèle, la quantité, le lieu d'installation, le délai souhaité, un message et les coordonnées, pour qu'Urban+ reçoive des demandes directement exploitables.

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
- La liste des réalisations et des campings clients qu'on peut citer.
- Les fichiers sources du logo (vectoriel).
