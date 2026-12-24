# Feuille de route

**Objectif final** : un site publié sur urbanplus.fr, impressionnant dès l'arrivée, bien référencé, mesuré, et qui génère des demandes de devis.

On coche une étape de la vue d'ensemble quand toutes ses cases sont cochées. Le détail du moment est dans [CURRENT_STATE.md](CURRENT_STATE.md), les décisions dans [PROJET.md](PROJET.md).

## Vue d'ensemble

- [x] 1. Cadrage
- [ ] 2. Informations à obtenir d'Urban+ _(à lancer maintenant, en parallèle du reste)_
- [ ] 3. Choix techniques _(développement validé)_
- [ ] 4. Identité visuelle _(bases choisies, complétée au fil des sections)_
- [ ] 5. Hero et 3D, en une seule section _(construit, reste à tester sur téléphone et à caler sur les vraies dimensions)_
- [ ] 6. Pages du site **← en cours : « Deux entrées », puis « Nos modèles »**
- [ ] 7. Textes et visuels définitifs
- [ ] 8. Demande de devis
- [ ] 9. Animations, mobile et performances
- [ ] 10. SEO _(plan écrit, à valider par le développeur)_
- [ ] 11. Analytics
- [ ] 12. Mise en ligne
- [ ] 13. Suivi après lancement

## 1. Cadrage

- [x] Analyser le site actuel et ses problèmes
- [x] Définir les publics, le message et la structure du site
- [x] Décider de la place de la 3D : dans le hero

## 2. Informations à obtenir d'Urban+

Sans ces réponses, les étapes 7, 8, 10 et 12 resteront bloquées.

- [ ] Dimensions et équipements réels du Cottage Nature
- [ ] Dimensions et équipements du Campisanit 1
- [ ] Durée d'installation à afficher : 1 jour ou 1 à 2 jours. **Le hero annonce « en 24 heures » : à confirmer avant la mise en ligne**
- [ ] **Statut du Cottage Nature : mobil-home ou construction, et sa surface.** Le hero et la page Particuliers en dépendent ([SEO.md](SEO.md), point 2)
- [ ] Affirmations réglementaires validées (« sans permis », « sans fondation »)
- [ ] Adresse e-mail et téléphone de contact, et personne qui reçoit les devis
- [ ] Photos et vidéos des produits, de l'atelier et des poses
- [ ] Témoignages de clients, avec leur accord, leur nom et une photo du projet livré
- [ ] Ce que le client doit faire lui-même à la pose (calage, raccordements)
- [ ] Informations légales de l'entreprise
- [ ] Accès au nom de domaine et au compte Tilda, ainsi qu'à Google Business Profile et Search Console s'ils existent

## 3. Choix techniques

- [x] Framework du site statique : Astro, avec React pour la 3D
- [x] Méthode de style : Tailwind
- [x] Animations : GSAP et Lenis
- [ ] Essai : garder la 3D affichée d'une page à l'autre
- [ ] Hébergement
- [ ] Service qui reçoit les demandes de devis
- [ ] Outil d'analytics
- [ ] Choix consignés dans `PROJET.md`

## 4. Identité visuelle

Règles : [DIRECTION_ARTISTIQUE.md](DIRECTION_ARTISTIQUE.md). Code : `site/src/styles/`.

- [x] Logo actuel retracé en vectoriel, avec une version courte
- [ ] Logo validé par Urban+
- [x] Trois directions tirées de sites de référence
- [x] Couleurs, pour l'instant : noir et lin
- [x] Logo de l'en-tête : « URBAN+ » en Familjen Grotesk majuscules
- [x] Polices : Google Sans, Familjen Grotesk et, pour l'instant, Instrument Serif Italic
- [x] Direction artistique écrite : couleurs, textes, espacements, angles, en-tête, verre
- [x] Rôle de chaque police
- [x] En-tête validé
- [ ] Utiliser les cotes d'architecte (dimensions du cottage)
- [x] Définir les pages et les sections de l'accueil
- [x] Contenu du menu
- [x] Menu construit : vitre dépolie en plein écran, ouverte au clic
- [ ] Composants : boutons, cartes, navigation, formulaires
- [ ] Langage d'animation : rythme, transitions, réactions au survol et au toucher
- [ ] Maquette de l'accueil validée, mobile puis ordinateur

## 5. Hero et 3D

- [x] Écrire le plan et les prompts de la vidéo du hero ([VIDEO_HERO.md](VIDEO_HERO.md))
- [x] Brouillon animé du trajet, avec le modèle 3D
- [x] Vidéo d'exemple montée en boucle, utilisée comme placeholder
- [x] Choisir les mots du hero : « Un cottage / chez vous / en 24 heures »
- [ ] Caler le modèle 3D sur les vraies dimensions
- [ ] Décider si une vidéo sert plus bas dans la page
- [x] Construire le film du hero dans le site : cottage, camion, jardin, plan vu du dessus
- [x] Choisir les étapes de la section 3D et leurs textes
- [x] Prototype : modèle du Cottage Nature, vue éclatée, jour et nuit, réglages
- [ ] Corriger le modèle avec les vraies dimensions, puis le faire valider par Urban+
- [ ] Rendre la végétation plus réaliste
- [ ] Tester sur de vrais téléphones, iPhone et Android de milieu de gamme
- [ ] Vérifier l'image de remplacement et le mode « réduire les animations »

## 6. Pages du site

- [x] Projet Astro créé dans `site/`, avec la direction artistique dans le code
- [ ] Base commune : en-tête et menu faits ; restent le pied de page et les transitions
- [ ] Accueil
  - [x] Hero et 3D, en une seule section
  - [ ] Deux entrées : choix entre camping et particulier **← prochaine**
  - [ ] Nos modèles **← ensuite**
  - [ ] Vivre dedans
  - [ ] Témoignages
  - [ ] Devis et questions fréquentes
- [ ] Pour les campings
- [ ] Pour les particuliers
- [ ] L'atelier
- [ ] Mentions légales et politique de confidentialité
- [ ] Page 404
- [ ] Redirections des anciennes adresses

## 7. Textes et visuels définitifs

- [ ] Textes de vente par public : bénéfices, objections, preuves, appel au devis
- [ ] Récit de la simplicité : atelier, livraison, pose
- [ ] Photos retouchées, sans jamais modifier le produit
- [ ] Vidéos courtes et légères
- [ ] Fiches techniques des trois modèles
- [ ] Tous les placeholders remplacés
- [ ] Contenu relu et validé par Urban+

## 8. Demande de devis

- [ ] Formulaire en étapes : profil, modèle, quantité et lieu, coordonnées
- [ ] Reprise de la configuration choisie dans la 3D
- [ ] Envoi réel à Urban+ et e-mail de confirmation au client
- [ ] Protection anti-spam
- [ ] RGPD : information, durée de conservation, mentions obligatoires
- [ ] Page de remerciement avec la suite et le délai de réponse
- [ ] Accès au devis visible sur chaque page, avec téléphone cliquable sur mobile

## 9. Animations, mobile et performances

- [ ] Transitions entre les pages et apparitions au défilement
- [ ] Micro-interactions
- [ ] Chaque page validée sur téléphone
- [ ] Core Web Vitals au vert sur mobile : LCP < 2,5 s, INP < 200 ms, CLS < 0,1
- [ ] Accessibilité : contrastes, clavier, lecteur d'écran, textes alternatifs
- [ ] Tests sur Chrome, Safari, Firefox et Edge

## 10. SEO

Plan détaillé : [SEO.md](SEO.md).

- [x] Audit des deux sites sources et plan SEO
- [ ] **Plan SEO relu et validé par le développeur**
- [ ] Liste des pages validée, avec ou sans les trois pages proposées
- [ ] Contradictions entre les deux sites tranchées avec Urban+
- [ ] Recherche des mots-clés : campings, sanitaires mobiles, cottage bois, secteur de Béziers
- [ ] Un sujet principal, un titre et une description par page
- [ ] Contenu essentiel lisible dans le HTML, sans dépendre de la 3D
- [ ] Données structurées : entreprise, produits, fil d'Ariane
- [ ] Images de partage pour les réseaux sociaux
- [ ] Sitemap, robots.txt et URL canoniques
- [ ] Redirections 301 des anciennes adresses Tilda
- [ ] Fiche Google Business Profile à jour

## 11. Analytics

- [ ] Installer la mesure d'audience
- [ ] Bandeau de consentement, si l'outil choisi l'exige
- [ ] Suivre le parcours du devis : ouverture, chaque étape, envoi
- [ ] Suivre les clics sur le téléphone et l'e-mail
- [ ] Suivre l'usage de la 3D
- [ ] Tableau de bord simple : visites, demandes, taux de conversion, provenance

## 12. Mise en ligne

- [ ] Version de test validée par Urban+
- [ ] Sauvegarde du contenu du site Tilda
- [ ] Relevé des réglages du domaine, pour ne pas couper les e-mails
- [ ] Vérification complète : liens, formulaires, textes, mobile
- [ ] Bascule de urbanplus.fr avec HTTPS
- [ ] Blocage de l'indexation retiré sur le site publié
- [ ] Devis de test reçu depuis le site en ligne
- [ ] Redirections et mesure d'audience vérifiées en ligne
- [ ] Sitemap envoyé à Google Search Console

## 13. Suivi après lancement

- [ ] Semaine 1 : erreurs, indexation et réception des devis
- [ ] Mois 1 : analyse du parcours et correction des points d'abandon
- [ ] Mois 3 : bilan des positions Google et des demandes, puis priorités suivantes
- [ ] Ajout régulier de témoignages et de photos de projets livrés
