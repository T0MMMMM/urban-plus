/** Le film du hero. Tous les moments sont comptés en hauteurs d'écran défilées. */
export const FILM_SCREENS = 10;

/** `from` : début de la phase. `rest` : le moment où un clic sur la phase emmène. */
export const PHASES = [
  { name: "Le cottage", from: 0, rest: 0 },
  { name: "Le trajet en camion", from: 1.3, rest: 3 },
  { name: "La pose dans le jardin", from: 4.1, rest: 6.9 },
  { name: "Le plan vu du dessus", from: 7.3, rest: FILM_SCREENS },
];

/** Les mots se succèdent derrière le cottage. */
export const WORDS = [
  { text: "Un cottage", from: 0, to: 1.3 },
  { text: "chez vous", from: 1.5, to: 3.75 },
  { text: "en 24 heures", from: 3.9, to: 5.5 },
];

/** Le jardin remplace le fond lin sous l'en-tête et la barre des phases. */
export const GARDEN_FROM = 4.7;
/** La légende apparaît une fois la caméra arrivée au-dessus du plan. */
export const ROOMS_FROM = 9.25;

/** Avancement d'une étape comprise entre deux moments, de 0 à 1. */
export const segment = (time: number, from: number, to: number) => Math.min(1, Math.max(0, (time - from) / (to - from)));

/** Même chose, avec un départ et une arrivée en douceur. */
export function step(time: number, from: number, to: number): number {
  const progress = segment(time, from, to);
  return progress * progress * (3 - 2 * progress);
}

/** Cottage posé et portes ouvertes, ou toit parti : seule la caméra bouge, les ombres restent les mêmes. */
export const isStill = (time: number) => (time > 6.75 && time < 7.45) || time > 8.55;

/** Pendant le vol, le cottage reste à l'image et c'est le décor qui bouge, en mètres : la route s'éloigne vers le bas, */
export const readTakeoff = (time: number) => 26 * step(time, 3.95, 4.7);
/** puis le jardin monte à la rencontre du cottage. */
export const readApproach = (time: number) => 17 * (1 - step(time, 4.6, 5.9));

/** Bord supérieur du jardin, de 0 (bas de l'écran) à 1 (haut). Il recouvre les mots en montant. */
export const readGardenEdge = (time: number) => step(time, 4.6, 5.5);

/** Les ombres s'effacent en vol : le sol est trop loin. */
export const readShadowStrength = (time: number) => 1 - step(time, 3.95, 4.4) + step(time, 5.6, 6.1);

/** Hauteur du cottage au-dessus de ses plots : levé, posé sur le camion, levé plus haut que la cabine, posé dans le jardin. */
export const readLift = (time: number) =>
  1.15 * step(time, 1.45, 1.75) - 0.4 * step(time, 2.2, 2.35) + 3.85 * step(time, 3.9, 4.4) - 4.6 * step(time, 5.3, 6.2);

/** Léger balancement du cottage au bout des câbles, en radians. */
export function readSwing(time: number): number {
  const isHanging = step(time, 1.45, 1.6) - step(time, 2.1, 2.3) + step(time, 3.95, 4.2) - step(time, 5.6, 6.2);
  return Math.sin(time * 9) * 0.014 * isHanging;
}
