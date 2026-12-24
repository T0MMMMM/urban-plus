# Vidéo du hero

_Troisième version, 23 décembre 2026._ **Mise de côté le 24 décembre 2026** : le hero montre la maquette 3D. Une vidéo pourrait servir plus bas, dans « Vivre dedans » (à décider). **La V1 montée est un exemple** : ne pas la publier. Images et vidéo générées avec Gemini, à partir des vraies photos du Cottage Nature.

Les fichiers cités dans `prototypes/` existent seulement en local, pas sur GitHub.

## L'idée : 24 heures au Cottage Nature

Un vrai film promotionnel de 14 secondes : **huit plans courts, tous en mouvement**, du crépuscule au crépuscule suivant. On tourne autour du cottage, on frôle le bois, on entre, le matin se lève, on ressort, le soleil balaie la terrasse, puis un grand survol doré ramène au soir.

- **Du rythme** : un nouveau plan toutes les 1 à 2 secondes. C'est entre Lightship (environ 2,5 s par plan) et Airstream (environ 1,4 s), les deux heros les plus dynamiques relevés.
- **De la variété** : large, détail, traversée, intérieur, ras du sol, survol. Deux plans qui se suivent n'ont jamais la même distance ni la même lumière.
- **Une boucle sans raccord** : la vidéo commence et finit **au milieu du même plan**. La dernière image est suivie de la première, comme dans le clip d'origine. Rien à cacher, rien à fondre.
- **Moins de risque** : chaque clip part d'une seule image, sans image de fin imposée, et on ne garde que son meilleur moment.
- **Ce qu'on ne montre pas** : la construction du cottage, qui est le rôle de la section 3D.

## Déroulé

| À l'écran | Plan | Durée | Lumière | Mouvement |
|---|---|---|---|---|
| 0,0 s | **1. Crépuscule en glissé** (seconde moitié) | 1,9 s | Heure bleue | Arc au ras de l'herbe, vers la droite |
| 1,9 s | **2. L'applique et le bois** | 1,2 s | Nuit | Travelling très près du bardage |
| 3,1 s | **3. L'entrée** | 1,6 s | Nuit | La caméra fonce et passe la baie |
| 4,7 s | **4. Le salon au matin** | 1,1 s | Lever du soleil | Glissé latéral bas |
| 5,8 s | **5. La vue dehors** | 1,4 s | Matin | La caméra ressort vers le jardin |
| 7,2 s | **6. La terrasse au ras des marches** | 1,5 s | Fin de matinée | Travelling rasant, vers la droite |
| 8,7 s | **7. Les ombres de la pergola** | 1,4 s | Après-midi | Arc, et les ombres défilent |
| 10,1 s | **8. Le grand survol doré** | 2,3 s | Fin de journée | Drone rapide, vers la gauche |
| 12,4 s | **1. Crépuscule en glissé** (première moitié) | 1,6 s | Coucher du soleil | Le même arc, qui mène à l'image de départ |

Le mouvement ne s'arrête jamais à une coupe : on coupe **pendant** le geste, ce qui donne l'énergie.

### Vidéos comparées

Relevées sur les sites le 23 décembre 2026.

| Site | Durée | Coupes | Effet |
|---|---|---|---|
| [Lightship](https://www.lightshiprv.com/) | 15 s | 5 | Dynamique : drone, véhicule, lumières variées |
| [Airstream](https://www.airstream.com/) | 8 s | environ 5 | Très rythmé, porté par des personnes |
| [Den](https://denoutdoors.com/) | 30 s | 3 | Drone fluide autour d'une maison en bois |
| [Base Habitation](https://basehabitation.com/fr/) | 30 s | 0 | Presque une photo : beau, mais calme |

Versions écartées : une prise de 21 s avec quatre arrêts, trop lente, puis une prise continue de 12 s, qui manquait de changements de plan.

## Brouillon animé

`prototypes/video-hero-brouillon/` : `brouillon.mp4`, et `index.html` avec le titre et l'en-tête. **Il sert à juger les plans et le rythme, pas l'image** : l'intérieur du modèle 3D n'est pas celui du vrai cottage.

Pour le voir : lancer la configuration `video-hero-brouillon`, puis ouvrir `/prototypes/video-hero-brouillon/index.html`. Les plans se règlent dans `prototypes/cottage-nature-3d/src/brouillon-video.tsx`.

## Outils

**Page de travail** : `prototypes/guide-video-hero.html`, à ouvrir dans un navigateur. Elle reprend toutes les étapes, avec les photos et les prompts à copier.

Vérifié dans l'aide et la documentation de Google le 23 décembre 2026.

### Avec l'abonnement Google AI Pro : oui, dans Flow

L'abonnement donne **1 000 crédits Flow par mois**, non reportés d'un mois à l'autre. Flow est disponible en France.

| Modèle dans Flow | Image de début et de fin | Durée | Coût en 720p |
|---|---|---|---|
| Veo 3.1 Lite | Oui | 4, 6 ou 8 s | 10 crédits par clip, soit jusqu'à 100 essais par mois |
| Gemini Omni 1.2 Flash, plus récent | L'aide ne le précise pas : à essayer | de 3 à 10 s | 3 crédits par seconde, soit 12 pour 4 s |

- **Dans Flow** : réglages vidéo, « Frames », puis « Add start frame » avec l'image de départ du plan.
- **Définition** : 720p. Avec Pro, Flow peut agrandir les vidéos Omni en 1080p sans crédit supplémentaire jusqu'à 10 s. Pour Veo 3.1 Lite, à vérifier dans Flow. Le 4K est réservé à l'abonnement Ultra.
- **Application Gemini** : elle fait des vidéos de 3 à 10 s avec Pro, mais ne mentionne pas d'image de fin. L'utiliser pour les images seulement.
- **API Gemini** : a priori facturée à part de l'abonnement. Omni y accepte bien les deux images. À garder en secours.
- **Images** : dans Flow aussi, avec Nano Banana 3. Elles ne coûtent aucun crédit : jusqu'à 75 par jour en 2K avec Pro.
- **Non confirmé** : la présence d'un filigrane visible avec Pro, et les conditions d'usage commercial. À vérifier sur le premier clip et dans les conditions de Google avant publication.

Avec ce montage, l'image de fin n'est plus nécessaire : **Omni et Veo 3.1 Lite conviennent tous les deux**. Faire le même plan avec les deux et garder le meilleur. Huit clips de 4 s coûtent 80 crédits avec Veo 3.1 Lite, soit une douzaine de séries complètes par mois.

## Photos de départ

À joindre aux prompts. Demander les **originaux** à Urban+ si possible : celles-ci viennent du site actuel et sont petites.

| Nom | Photo | Sert à |
|---|---|---|
| Réf. 1 | [Cottage au salon professionnel](https://static.tildacdn.net/tild6437-3762-4238-a335-316234616266/photo.jpeg), 1024 × 768 | **La vérité sur le produit** |
| Réf. 2 | [Cottage dans un jardin](https://static.tildacdn.net/tild3661-6537-4463-b864-386635303737/Photo2.jpg), 1680 × 1121 (montage) | Ambiance du jardin |
| Réf. 3 | [Salon vu depuis la baie](https://static.tildacdn.net/tild6632-3762-4461-b335-353964313131/IMG_0513.jpg), 1680 × 2240 | L'intérieur |
| Réf. 4 | [Salon vu vers la baie](https://static.tildacdn.net/tild3438-3166-4634-b532-623737353639/IMG_0471.jpg), 1680 × 2240 | Canapé, rideaux et baie |

Ne pas utiliser les rendus du prototype 3D (`prototypes/identite/images/`) : leur intérieur a des murs clairs, alors que les vrais sont anthracite.

## Règles de cadrage

- **Plans 1 et 8** : bas de l'image sombre ou peu chargé, sous le titre et la fiche en verre.
- **En-tête** : il s'efface sur les tons moyens. Un dégradé noir en haut de l'image est nécessaire sur le site.
- **Seulement ce que les photos montrent** : la façade, le petit côté gauche, la terrasse, la pergola et l'intérieur. Jamais l'arrière, le côté droit ni le dessus du toit, que l'IA inventerait.
- **Enseignes du toit retirées** : l'IA déforme les textes en mouvement.
- **De la profondeur partout** : un premier plan flou près de l'objectif (feuilles, herbes, rideau, branche), le sujet net, un fond plus doux. Le premier plan reste sur les bords, 15 % de l'image au plus. Seule l'image maître n'en a pas, car elle sert de modèle.
- **Intérieur chic et épuré** : peu d'objets, tous alignés, en anthracite, bois, blanc cassé et sable. On change le décor (coussins, plaid, rideau, tapis, objets), jamais les murs, le sol, le plafond, la cuisine, les ouvertures ni la taille de la pièce.
- **Pas de personnes** : visages et gestes trahissent vite l'IA.

## Dans Flow : le mode Agent

Flow s'ouvre sur une discussion (« Que voulez-vous créer ? »), où l'agent choisit les réglages. Les prompts contiennent donc les réglages voulus. Avant chaque lancement, vérifier que l'agent annonce le bon modèle, le bon format et, pour une vidéo, une image de début et 4 secondes.

## Étape 1 : l'image maître

À faire en premier. Elle fixe le cottage et le jardin pour tous les autres plans. Joindre les réf. 1 et 2, en 16:9 et dans la plus grande définition proposée.

```text
Generate 1 image with Nano Banana 3, 16:9, 2K, using the attached images as references.

Create a photorealistic 16:9 architectural photograph of the exact timber cottage shown in the attached photos. The first photo is the ground truth for the building. The second photo is only a guide for the garden.

Keep the building strictly faithful to the photos: flat-roofed rectangular volume, natural light-pine vertical cladding on the long facade, dark charcoal-stained vertical cladding on the short left side, anthracite corner trims and roof edge, two large anthracite sliding glass bays, two white wall lights, black slatted pergola on the right with horizontal screen, stepped pine deck. Same proportions, same number of openings, same materials. Do not add, remove or redesign any architectural element. No rooftop signs, no text, no logo.

The right-hand glass bay is slid fully open and the curtains are drawn aside. Keep the lounge chair, the white table and chairs under the pergola, and the potted bamboo, all neatly aligned. The deck is immaculate and uncluttered. Through the glass, the interior looks tidy and elegant, with plain off-white bed linen and curtains, no yellow fabric, no patterns.

Setting: a quiet, natural clearing in the south of France, short lawn, soft grasses, tall pines and birches behind the cottage, no other building, no fence, no road.

Camera: front left three-quarter view like the first photo, eye level, 28mm lens, straight verticals. Bright late-morning sun, pale luminous sky.

Photorealistic high-end architecture film still, natural color, fine material detail, realistic glass reflections, no HDR look, no people, no text, no watermark.
```

**Contrôle** : mêmes ouvertures, même terrasse et mêmes matériaux que sur la réf. 1. Tant que cette image n'est pas juste, ne pas passer à la suite.

## Étape 2 : les huit plans

**Ordre conseillé pour les images : 1, 4, puis les autres.** L'image du plan 4 fixe le décor du salon et sert de modèle aux plans 3 et 5.

Pour chaque plan : générer l'image de départ, la contrôler, puis l'animer. Clips de 4 s, 16:9, 720p.

Pour corriger une image, demander une seule chose à la fois : `Keep everything identical. Only fix: …`

### Plan 1 : crépuscule en glissé

But : le plan d'ouverture et de fin. Joindre : réf. 1 et image maître.

Image de départ :

```text
Generate 1 image with Nano Banana 3, 16:9, 2K, using the attached images as references.

Create a photorealistic 16:9 photograph of the exact cottage shown in the attached images, at dusk.

Keep the building strictly faithful to the photos: flat-roofed rectangular volume, natural light-pine vertical cladding on the long facade, dark charcoal-stained vertical cladding on the short left side, anthracite corner trims and roof edge, two large anthracite sliding glass bays, two white wall lights, black slatted pergola on the right with horizontal screen, stepped pine deck. Same proportions, same number of openings, same materials. Do not add, remove or redesign any architectural element. No rooftop signs, no text, no logo.

Camera: very low, about 1 meter above the lawn, front left three-quarter view, 35mm lens, slightly farther to the left than the attached view. The cottage sits slightly right of center. The lower quarter is dark and simple, the upper quarter is clean sky.

Light: a few minutes after sunset. Dark mauve and deep blue sky, almost black at the top. Warm 2700K light glows through both glass bays and spills onto the deck. The two wall lights draw soft beams on the pine cladding.

Depth: three clear layers. Foreground: large out-of-focus leaves and grass tips very close to the lens, dark against the dusk, along the left edge and in the lower corners. Middle ground: the main subject, perfectly sharp. Background: softer, with natural atmospheric depth. The foreground covers no more than 15 percent of the image and never hides the main subject. Shallow cinematic depth of field.

Photorealistic high-end architecture film still, natural color, fine material detail, realistic glass reflections, no HDR look, no people, no text, no watermark.
```

Animation :

```text
Animate the attached image. Use it as the exact START FRAME of the video, not as a loose reference. No end frame.
Settings: Omni Flash 1.2, 16:9, 720p, 4 seconds, 1 output, no music, no speech.

The camera glides sideways to the right in a wide, low arc around the front of the cottage, just above the grass, with strong parallax between the foreground grass, the deck steps and the trees behind. During the shot, dusk slowly deepens into blue hour and the warm interior light becomes more intense.

Depth: the blurred leaves and grass slide quickly past the lens, while the background moves much more slowly. This strong parallax between foreground, subject and background is visible during the whole shot. The main subject stays sharp.

One single shot, no cut, no dissolve. The movement is already under way on the first frame and continues at a constant speed until the last frame, without any pause. The building and furniture are rigid: nothing bends, morphs, appears or disappears. Photorealistic premium architecture film, natural motion blur. No people, no text.
```

### Plan 2 : l'applique et le bois

But : un détail de matière, la nuit. Joindre : réf. 1 et image du plan 1.

Image de départ :

```text
Generate 1 image with Nano Banana 3, 16:9, 2K, using the attached images as references.

Create a photorealistic 16:9 close-up photograph of the facade of the exact cottage shown in the attached images, at blue hour.

Keep the building strictly faithful to the photos: flat-roofed rectangular volume, natural light-pine vertical cladding on the long facade, dark charcoal-stained vertical cladding on the short left side, anthracite corner trims and roof edge, two large anthracite sliding glass bays, two white wall lights, black slatted pergola on the right with horizontal screen, stepped pine deck. Same proportions, same number of openings, same materials. Do not add, remove or redesign any architectural element. No rooftop signs, no text, no logo.

Camera: close to the facade, about 1.5 meters away, slightly below the wall light, looking along the wall at an angle, 50mm lens, shallow depth of field. One white cylindrical wall light is the hero of the frame, between the two glass bays. Its warm beams graze the vertical pine boards and reveal every grain and knot. Part of an anthracite window frame is visible on the side, with the warm interior behind it, out of focus.

Depth: three clear layers. Foreground: a few out-of-focus bamboo leaves very close to the lens along the right edge, lit from behind by the wall light. Middle ground: the main subject, perfectly sharp. Background: softer, with natural atmospheric depth. The foreground covers no more than 15 percent of the image and never hides the main subject. Shallow cinematic depth of field.

Photorealistic high-end architecture film still, natural color, fine material detail, realistic glass reflections, no HDR look, no people, no text, no watermark.
```

Animation :

```text
Animate the attached image. Use it as the exact START FRAME of the video, not as a loose reference. No end frame.
Settings: Omni Flash 1.2, 16:9, 720p, 4 seconds, 1 output, no music, no speech.

Smooth macro slider shot: the camera tracks to the right along the pine facade, very close to the wood, past the glowing wall light. The warm light rakes across the grain. Shallow depth of field, soft bokeh from the interior.

Depth: the blurred bamboo leaves slide past the lens, while the background moves much more slowly. This strong parallax between foreground, subject and background is visible during the whole shot. The main subject stays sharp.

One single shot, no cut, no dissolve. The movement is already under way on the first frame and continues at a constant speed until the last frame, without any pause. The building and furniture are rigid: nothing bends, morphs, appears or disappears. Photorealistic premium architecture film, natural motion blur. No people, no text.
```

### Plan 3 : l'entrée

But : on entre chez soi. Joindre : réf. 1, réf. 3, image du plan 1 et image du plan 4.

Image de départ :

```text
Generate 1 image with Nano Banana 3, 16:9, 2K, using the attached images as references.

Create a photorealistic 16:9 photograph taken from the deck of the exact cottage shown in the attached images, at night, facing the right-hand glass bay.

Keep the building strictly faithful to the photos: flat-roofed rectangular volume, natural light-pine vertical cladding on the long facade, dark charcoal-stained vertical cladding on the short left side, anthracite corner trims and roof edge, two large anthracite sliding glass bays, two white wall lights, black slatted pergola on the right with horizontal screen, stepped pine deck. Same proportions, same number of openings, same materials. Do not add, remove or redesign any architectural element. No rooftop signs, no text, no logo.

The right-hand glass bay is slid fully open and the curtains are drawn fully aside. The path from the camera to the living room is empty. Through the opening we see the warm living room of the interior photo: smooth gray sofa with two plain off-white and sand cushions placed symmetrically, plain off-white curtain, anthracite walls, wood plank ceiling, oak floor. The room is immaculate, chic and uncluttered, styled exactly like the attached living room image.

Camera: standing on the deck about 4 meters from the opening, eye level, 28mm lens, straight verticals. The opening is centered, the pine facade and one lit wall light frame it. Warm reflections on the deck boards.

Depth: three clear layers. Foreground: out-of-focus bamboo leaves very close to the lens on the left and right edges only, framing the open bay. The center of the image and the path to the room stay completely clear. Middle ground: the main subject, perfectly sharp. Background: softer, with natural atmospheric depth. The foreground covers no more than 15 percent of the image and never hides the main subject. Shallow cinematic depth of field.

Photorealistic high-end architecture film still, natural color, fine material detail, realistic glass reflections, no HDR look, no people, no text, no watermark.
```

Animation :

```text
Animate the attached image. Use it as the exact START FRAME of the video, not as a loose reference. No end frame.
Settings: Omni Flash 1.2, 16:9, 720p, 4 seconds, 1 output, no music, no speech.

Fast, perfectly stabilized gimbal push-in: the camera flies straight forward over the deck and through the open glass bay into the warm living room. The door frame rushes past the edges of the image.

Depth: the blurred leaves on both sides rush out of the frame in the first second, while the background moves much more slowly. This strong parallax between foreground, subject and background is visible during the whole shot. The main subject stays sharp.

One single shot, no cut, no dissolve. The movement is already under way on the first frame and continues at a constant speed until the last frame, without any pause. The building and furniture are rigid: nothing bends, morphs, appears or disappears. Photorealistic premium architecture film, natural motion blur. No people, no text.
```

### Plan 4 : le salon au matin

But : le soleil entre. Joindre : réf. 3 et réf. 4.

Image de départ :

```text
Generate 1 image with Nano Banana 3, 16:9, 2K, using the attached images as references.

Create a photorealistic 16:9 interior photograph of the exact living room shown in the attached photos, early in the morning.

The photos are the ground truth for the architecture only, not for the styling. Keep exactly: matte anthracite walls, light natural wood plank ceiling with round recessed spotlights, oak-look plank floor, greige kitchen units, the glass bay, the layout and the size of the room, the gray fabric sofa, the light wood dining table and the black chairs.

Restyle the decor as a high-end design hotel suite: clean, chic, elegant, uncluttered. The sofa is perfectly smooth, with only two plain cushions in off-white linen and warm sand, placed symmetrically, one at each end. One fine off-white wool throw, neatly folded over one armrest. Plain floor-length off-white linen curtain, hanging in regular folds. Plain light wool rug, perfectly aligned with the sofa. On the round side table, a single stoneware vase with one olive branch. Chairs aligned and pushed in, dining table bare except for one low ceramic bowl. Kitchen worktop completely clear.

Remove everything else: mustard fabrics, patterned cushions and curtain, wall ornaments, television, brochures, price tags, visible cables, small objects and all text. Generous empty space, calm and symmetrical composition, palette limited to anthracite, natural wood, off-white and sand.

Camera: low, about 1 meter high, 40mm lens, facing the gray sofa. All lamps are off. Low golden sun enters from the glass bay behind the camera and draws long patches of light and soft leaf shadows across the sofa, the folded off-white throw and the oak floor.

Depth: three clear layers. Foreground: the blurred edge of the light wood table and one soft out-of-focus olive branch very close to the lens, on the left edge. Middle ground: the main subject, perfectly sharp. Background: softer, with natural atmospheric depth. The foreground covers no more than 15 percent of the image and never hides the main subject. Shallow cinematic depth of field.

Photorealistic high-end architecture film still, natural color, fine material detail, realistic glass reflections, no HDR look, no people, no text, no watermark.
```

Animation :

```text
Animate the attached image. Use it as the exact START FRAME of the video, not as a loose reference. No end frame.
Settings: Omni Flash 1.2, 16:9, 720p, 4 seconds, 1 output, no music, no speech.

Smooth lateral slider shot to the left, low and close to the table, with strong parallax between the blurred foreground and the sofa. The patches of golden sunlight and the leaf shadows slide gently across the sofa and the floor.

Depth: the olive branch and the table edge slide quickly past the lens, while the background moves much more slowly. This strong parallax between foreground, subject and background is visible during the whole shot. The main subject stays sharp.

One single shot, no cut, no dissolve. The movement is already under way on the first frame and continues at a constant speed until the last frame, without any pause. The building and furniture are rigid: nothing bends, morphs, appears or disappears. Photorealistic premium architecture film, natural motion blur. No people, no text.
```

### Plan 5 : la vue dehors

But : de l'intérieur vers le jardin. Joindre : réf. 4, image du plan 4 et image maître.

Image de départ :

```text
Generate 1 image with Nano Banana 3, 16:9, 2K, using the attached images as references.

Create a photorealistic 16:9 photograph taken from inside the exact living room shown in the attached images, looking out through the glass bay at a garden in the morning.

The photos are the ground truth for the architecture only, not for the styling. Keep exactly: matte anthracite walls, light natural wood plank ceiling with round recessed spotlights, oak-look plank floor, greige kitchen units, the glass bay, the layout and the size of the room, the gray fabric sofa, the light wood dining table and the black chairs.

Restyle the decor as a high-end design hotel suite: clean, chic, elegant, uncluttered. The sofa is perfectly smooth, with only two plain cushions in off-white linen and warm sand, placed symmetrically, one at each end. One fine off-white wool throw, neatly folded over one armrest. Plain floor-length off-white linen curtain, hanging in regular folds. Plain light wool rug, perfectly aligned with the sofa. On the round side table, a single stoneware vase with one olive branch. Chairs aligned and pushed in, dining table bare except for one low ceramic bowl. Kitchen worktop completely clear.

Remove everything else: mustard fabrics, patterned cushions and curtain, wall ornaments, television, brochures, price tags, visible cables, small objects and all text. Generous empty space, calm and symmetrical composition, palette limited to anthracite, natural wood, off-white and sand.

The glass bay is slid fully open and the curtain is drawn aside. Outside: the pine deck, then the lawn, soft grasses, tall pines and birches in fresh morning light, thin mist at the edge of the trees. No other building.

Camera: eye level, 28mm lens, about 3 meters from the opening, centered. The dark anthracite walls frame the bright garden like a picture. Balanced exposure: detail inside and outside.

Depth: three clear layers. Foreground: the soft out-of-focus edge of the plain off-white curtain on one side and the dark door frame on the other, very close to the lens. Middle ground: the main subject, perfectly sharp. Background: softer, with natural atmospheric depth. The foreground covers no more than 15 percent of the image and never hides the main subject. Shallow cinematic depth of field.

Photorealistic high-end architecture film still, natural color, fine material detail, realistic glass reflections, no HDR look, no people, no text, no watermark.
```

Animation :

```text
Animate the attached image. Use it as the exact START FRAME of the video, not as a loose reference. No end frame.
Settings: Omni Flash 1.2, 16:9, 720p, 4 seconds, 1 output, no music, no speech.

Perfectly stabilized gimbal shot: the camera flies straight forward from the dark living room, through the open glass bay, out to the bright deck and garden. The door frame rushes past the edges of the image and the view opens wide.

Depth: the curtain edge and the door frame rush past the lens, while the background moves much more slowly. This strong parallax between foreground, subject and background is visible during the whole shot. The main subject stays sharp.

One single shot, no cut, no dissolve. The movement is already under way on the first frame and continues at a constant speed until the last frame, without any pause. The building and furniture are rigid: nothing bends, morphs, appears or disappears. Photorealistic premium architecture film, natural motion blur. No people, no text.
```

### Plan 6 : la terrasse au ras des marches

But : le volume et le bois au soleil. Joindre : réf. 1 et image maître.

Image de départ :

```text
Generate 1 image with Nano Banana 3, 16:9, 2K, using the attached images as references.

Create a photorealistic 16:9 photograph of the deck of the exact cottage shown in the attached images, in bright late-morning sun.

Keep the building strictly faithful to the photos: flat-roofed rectangular volume, natural light-pine vertical cladding on the long facade, dark charcoal-stained vertical cladding on the short left side, anthracite corner trims and roof edge, two large anthracite sliding glass bays, two white wall lights, black slatted pergola on the right with horizontal screen, stepped pine deck. Same proportions, same number of openings, same materials. Do not add, remove or redesign any architectural element. No rooftop signs, no text, no logo.

Camera: very low, just above the first wooden step, at the front left corner of the deck, 28mm lens, looking along the facade toward the pergola. The edges of the pine steps form strong lines leading into the image. The black and wood lounge chair stands in the middle ground. Crisp shadows, warm wood, a soft flare of sun through the leaves.

Depth: three clear layers. Foreground: tall out-of-focus grasses and a few sunlit leaves very close to the lens, along the lower left corner, in front of the wooden steps. Middle ground: the main subject, perfectly sharp. Background: softer, with natural atmospheric depth. The foreground covers no more than 15 percent of the image and never hides the main subject. Shallow cinematic depth of field.

Photorealistic high-end architecture film still, natural color, fine material detail, realistic glass reflections, no HDR look, no people, no text, no watermark.
```

Animation :

```text
Animate the attached image. Use it as the exact START FRAME of the video, not as a loose reference. No end frame.
Settings: Omni Flash 1.2, 16:9, 720p, 4 seconds, 1 output, no music, no speech.

Low tracking shot: the camera skims to the right just above the wooden steps, with very strong parallax between the step edges, the lounge chair and the facade. Sunlight flickers softly through the leaves.

Depth: the sunlit grasses sweep quickly past the lens, while the background moves much more slowly. This strong parallax between foreground, subject and background is visible during the whole shot. The main subject stays sharp.

One single shot, no cut, no dissolve. The movement is already under way on the first frame and continues at a constant speed until the last frame, without any pause. The building and furniture are rigid: nothing bends, morphs, appears or disappears. Photorealistic premium architecture film, natural motion blur. No people, no text.
```

### Plan 7 : les ombres de la pergola

But : le temps qui passe. Joindre : réf. 1, réf. 2.

Image de départ :

```text
Generate 1 image with Nano Banana 3, 16:9, 2K, using the attached images as references.

Create a photorealistic 16:9 photograph under the pergola of the exact cottage shown in the attached images, in early afternoon.

Keep the building strictly faithful to the photos: flat-roofed rectangular volume, natural light-pine vertical cladding on the long facade, dark charcoal-stained vertical cladding on the short left side, anthracite corner trims and roof edge, two large anthracite sliding glass bays, two white wall lights, black slatted pergola on the right with horizontal screen, stepped pine deck. Same proportions, same number of openings, same materials. Do not add, remove or redesign any architectural element. No rooftop signs, no text, no logo.

Camera: at seated eye level, 35mm lens, close to the white round table and the white chairs. The slats of the pergola cast sharp parallel stripes of light and shadow over the table, the deck and the pine facade. Behind the table, the black horizontal screen lets the green garden show through. Two glasses of water and a small bowl of apricots on the table.

Depth: three clear layers. Foreground: a few out-of-focus green leaves of a potted plant very close to the lens along the left edge, with sunlight shining through them. Middle ground: the main subject, perfectly sharp. Background: softer, with natural atmospheric depth. The foreground covers no more than 15 percent of the image and never hides the main subject. Shallow cinematic depth of field.

Photorealistic high-end architecture film still, natural color, fine material detail, realistic glass reflections, no HDR look, no people, no text, no watermark.
```

Animation :

```text
Animate the attached image. Use it as the exact START FRAME of the video, not as a loose reference. No end frame.
Settings: Omni Flash 1.2, 16:9, 720p, 4 seconds, 1 output, no music, no speech.

The camera arcs slowly around the white table while time passes quickly: the striped shadows of the pergola slats sweep across the table, the deck and the pine wall in a smooth time-lapse, and the light turns from white to golden.

Depth: the blurred leaves drift slowly past the lens, while the background moves much more slowly. This strong parallax between foreground, subject and background is visible during the whole shot. The main subject stays sharp.

One single shot, no cut, no dissolve. The movement is already under way on the first frame and continues at a constant speed until the last frame, without any pause. The building and furniture are rigid: nothing bends, morphs, appears or disappears. Photorealistic premium architecture film, natural motion blur. No people, no text.
```

### Plan 8 : le grand survol doré

But : la révélation. Joindre : réf. 1, réf. 2 et image maître.

Image de départ :

```text
Generate 1 image with Nano Banana 3, 16:9, 2K, using the attached images as references.

Create a photorealistic 16:9 aerial photograph of the exact cottage shown in the attached images, at golden hour.

Keep the building strictly faithful to the photos: flat-roofed rectangular volume, natural light-pine vertical cladding on the long facade, dark charcoal-stained vertical cladding on the short left side, anthracite corner trims and roof edge, two large anthracite sliding glass bays, two white wall lights, black slatted pergola on the right with horizontal screen, stepped pine deck. Same proportions, same number of openings, same materials. Do not add, remove or redesign any architectural element. No rooftop signs, no text, no logo.

Camera: drone about 3 meters high, in front of the pergola and slightly to the right, 35mm lens, looking at the front facade. The camera stays below the roof line, so the top of the roof is not visible. The short right side of the building is not visible. The whole cottage and its deck sit in a natural clearing with tall pines and birches, long shadows on the lawn, warm backlight in the leaves, light golden haze.

Depth: three clear layers. Foreground: out-of-focus tree branches with golden backlit leaves very close to the lens, along the top left and right edges, as if the drone were coming out of the trees. Middle ground: the main subject, perfectly sharp. Background: softer, with natural atmospheric depth. The foreground covers no more than 15 percent of the image and never hides the main subject. Shallow cinematic depth of field.

Photorealistic high-end architecture film still, natural color, fine material detail, realistic glass reflections, no HDR look, no people, no text, no watermark.
```

Animation :

```text
Animate the attached image. Use it as the exact START FRAME of the video, not as a loose reference. No end frame.
Settings: Omni Flash 1.2, 16:9, 720p, 4 seconds, 1 output, no music, no speech.

Sweeping drone shot: the camera flies fast to the left in a wide arc in front of the cottage while descending toward the lawn, revealing the whole facade, the deck and the clearing. Very strong parallax with the trees. Golden sunlight glints on the glass bays.

Depth: the camera emerges from behind the branches, which sweep past the lens, while the background moves much more slowly. This strong parallax between foreground, subject and background is visible during the whole shot. The main subject stays sharp.

One single shot, no cut, no dissolve. The movement is already under way on the first frame and continues at a constant speed until the last frame, without any pause. The building and furniture are rigid: nothing bends, morphs, appears or disappears. Photorealistic premium architecture film, natural motion blur. No people, no text.
```

## Étape 3 : le montage

1. Générer trois ou quatre versions de chaque clip. Garder celle où le cottage ne se déforme pas, même si une autre est plus spectaculaire.
2. Dans chaque clip, choisir le meilleur moment, à la durée du déroulé. Éviter le tout début et la toute fin, souvent plus mous.
3. **Le plan 1 doit rester entier** de 0,25 à 3,75 s : ses deux moitiés ferment la boucle. S'il a un défaut au milieu, le refaire.
4. Accorder les couleurs entre les plans.
5. Nommer les clips de `1.mp4` à `8.mp4`, puis assembler :

```powershell
ffmpeg -i 1.mp4 -i 2.mp4 -i 3.mp4 -i 4.mp4 -i 5.mp4 -i 6.mp4 -i 7.mp4 -i 8.mp4 -filter_complex "[0:v]split[u][v];[u]trim=1.85:3.75,setpts=PTS-STARTPTS[a];[1:v]trim=1:2.2,setpts=PTS-STARTPTS[b];[2:v]trim=1:2.6,setpts=PTS-STARTPTS[c];[3:v]trim=1:2.1,setpts=PTS-STARTPTS[d];[4:v]trim=1:2.4,setpts=PTS-STARTPTS[e];[5:v]trim=1:2.5,setpts=PTS-STARTPTS[f];[6:v]trim=1:2.4,setpts=PTS-STARTPTS[g];[7:v]trim=1:3.3,setpts=PTS-STARTPTS[h];[v]trim=0.25:1.85,setpts=PTS-STARTPTS[i];[a][b][c][d][e][f][g][h][i]concat=n=9:v=1,fps=24,format=yuv420p[film]" -map "[film]" -an -c:v libx264 -crf 20 -preset slow -movflags +faststart hero.mp4
```

`trim=1:2.2` garde le passage de 1 à 2,2 s : modifier ces valeurs pour choisir le meilleur moment. Tous les clips doivent avoir la même définition. Commande testée sur des clips factices : 14,1 s, et la dernière image précède bien la première dans le plan 1.

## La V1, vidéo d'exemple

Elle sert de repère pour le style, le rythme et la mise en page du hero. Les écarts ci-dessous sont à éviter en refaisant la vidéo définitive.

Montée le 23 décembre 2026 avec les huit premiers clips : `prototypes/video-hero-v1/` (13,5 s, 1280×720, 30 images/s, 5,6 Mo). Le script `monter.py` la refait à partir du dossier des clips.

Deux choix diffèrent du plan prévu :

- Les clips sont joués 1,25 fois plus vite, le plan 7 environ 2,5 fois, pour plus de rythme.
- Le plan 8 est joué à l'envers. Il finit sur le même cadrage que le début du plan 1, et le jour bascule dans la nuit en 0,4 s sans changement de plan. Garder ce principe si l'un des deux est refait : même image de départ, seule la lumière change.

Écarts avec les photos du vrai cottage :

| Plan | Écart | Pour la version définitive |
|---|---|---|
| 4 | Une baie vitrée et un rideau inventés entre la porte et le canapé. La branche d'olivier cache le centre de l'image. | À refaire |
| 3 | Agencement inversé : canapé au fond et deuxième baie à droite. D'après les photos 3 et 4, la cuisine est au fond et le canapé contre le mur de droite. | À refaire |
| 2 | Applique cylindrique, alors que la vraie est courbe, comme dans les plans 1 et 3. | Souhaitable |
| 6 et 7 | À travers la baie, murs intérieurs en bois clair au lieu d'anthracite. Fenêtre au fond du plan 7 non confirmée par les photos. | Souhaitable |

Correction de l'image du plan 4. Joindre l'image du plan 4 et la photo 3 :

```text
Generate 1 image with Nano Banana 3, 16:9, 2K. Edit the first attached image. Keep the camera, light, furniture and materials identical.

Correct the architecture to match the second attached photo: remove the glass door and the curtain between the dark door and the sofa. That wall is a continuous plain charcoal wall, with only the dark interior doors in the corner next to the kitchen. There is no window and no glass door anywhere on this wall. Do not add any other opening.

Foreground: only the soft blurred edge of the wood table and two or three small olive leaves in the lower left corner. The center of the image stays completely clear.
```

Correction de l'image du plan 3. Joindre l'image du plan 3, puis les photos 3 et 4 :

```text
Generate 1 image with Nano Banana 3, 16:9, 2K. Edit the first attached image. Keep the camera, the facade, the deck, the open glass bay and the dusk light identical.

Correct only the room seen through the open bay, to match the two attached interior photos: the light beige kitchen runs along the back wall, straight ahead. The grey sofa stands against the right-hand wall, with the white air conditioner above it. The wood dining table with black chairs is on the left. Charcoal walls, light wood ceiling, light wood floor. The open bay is the only glazed opening: no other window or glass door in the room. Clean, chic, uncluttered.
```

Refaire ensuite l'animation avec le prompt du plan. Pour le plan 4, remplacer le paragraphe « Depth » par : `Depth: only the blurred table edge slides past the lens. Nothing ever crosses the center of the frame.`

## Sur le site

- La première image de la vidéo, exportée en photo légère, s'affiche tout de suite. La vidéo démarre par-dessus sans saut.
- Lecture automatique, sans son, en boucle : `autoplay muted loop playsinline`.
- Objectif de poids, à ajuster : moins de 6 Mo sur ordinateur, moins de 3 Mo sur mobile.
- Avec « réduire les animations », on garde seulement la photo.
- Prévoir un bouton pause discret : une vidéo rapide qui tourne en continu peut gêner la lecture.

**Version mobile** : une vraie version verticale, une fois la version large validée. Refaire chaque image de départ avec ce prompt, puis l'animer en 9:16 :

```text
Recompose this exact scene as a vertical 9:16 photograph. Keep the building, furniture, materials and light identical. Move the camera back slightly if needed so the main facade and the open right-hand glass bay stay fully visible in the upper half. Extend the sky above and the plain lawn or floor below. The lower 40 percent of the frame is calm and uncluttered. No text.
```

## Si un plan résiste

Le montage permet de retirer ou de remplacer un plan sans refaire les autres. Les plus risqués sont le 3 et le 5, qui traversent la baie. En repli, s'arrêter juste avant l'ouverture et couper. Le plan 1 est le seul indispensable.

## À valider avec Urban+

- La fidélité du cottage sur l'image maître et sur chaque plan, avant toute publication.
- Le retrait des enseignes sur le toit.
- Le décor intérieur de la vidéo (coussins, plaid, rideau, tapis), différent de celui du modèle d'exposition.
- Ce qui est livré avec le cottage : la vidéo montre la terrasse, la pergola et les meubles. Si ce sont des options, le préciser sur le site.
