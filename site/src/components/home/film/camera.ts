import { MathUtils, PerspectiveCamera, Vector3 } from "three";
import { ROOMS } from "./rooms";
import { FILM_SCREENS, step } from "./timeline";

type Frame = [number, number, number, number, number, number, number, number, number];

/** [moment, cap, hauteur, distance, cible x, y, z, champ, décalage vers le bas]. La caméra tourne autour de sa cible. Angles en degrés.
    Après la pose, distance et champ se compensent : on passe au-dessus sans reculer. */
const FRAMES: Frame[] = [
  [0, -38, 7.9, 27, 0.2, 2.4, 1.3, 25, 0.09],
  [1.2, -16, 7.5, 28, 0.3, 2.5, 0.9, 25, 0.09],
  [2.3, 5, 5.5, 30, 1.4, 2.7, 0, 25, 0.09],
  [3.6, -9, 5, 30, 1.4, 2.7, 0, 25, 0.09],
  [4.4, -14, 5, 30, 0.2, 5.4, 0, 26, 0.09],
  [5.2, -20, 4, 27, 0.1, 5.2, 0.4, 28, 0.06],
  [6.2, -28, 2.5, 22.5, 0, 2.4, 1, 31, 0.04],
  [7.1, -33, 2, 21, 0, 2.1, 1.2, 32, 0.02],
  [8.4, -14, 48, 25.2, 0, 1, 1.6, 27, 0],
  [9.3, 0, 89.8, 27.2, 0, 0, 1.7, 25, 0],
  [FILM_SCREENS, 0, 89.8, 27.2, 0, 0, 1.7, 25, 0],
];
const POINTER_DEGREES = 5;

const readValue = (frame: number, axis: number) => FRAMES[frame]![axis]!;

/** Courbe douce qui passe par toutes les étapes, à l'arrêt au début et à la fin. */
function readFrame(time: number): Frame {
  const last = FRAMES.length - 1;
  const index = MathUtils.clamp(FRAMES.findLastIndex(([at]) => time >= at), 0, last - 1);
  const duration = readValue(index + 1, 0) - readValue(index, 0);
  const progress = (time - readValue(index, 0)) / duration;
  const [squared, cubed] = [progress ** 2, progress ** 3];
  /* À l'arrêt sur un maximum ou un palier : la courbe ne dépasse jamais une étape */
  const slope = (frame: number, axis: number) => {
    if (frame === 0 || frame === last) return 0;
    const before = readValue(frame, axis) - readValue(frame - 1, axis);
    const after = readValue(frame + 1, axis) - readValue(frame, axis);
    return before * after <= 0 ? 0 : (before + after) / (readValue(frame + 1, 0) - readValue(frame - 1, 0));
  };
  return FRAMES[index]!.map(
    (value, axis) =>
      (2 * cubed - 3 * squared + 1) * value +
      (cubed - 2 * squared + progress) * duration * slope(index, axis) +
      (3 * squared - 2 * cubed) * readValue(index + 1, axis) +
      (cubed - squared) * duration * slope(index + 1, axis),
  ) as Frame;
}

/** `pointer` : position de la souris, de -1 à 1. Elle n'agit que sur la première image. */
export function placeCamera(camera: PerspectiveCamera, width: number, height: number, time: number, pointer: number): void {
  const [, heading, elevation, distance, x, y, z, fieldOfView, shift] = readFrame(time);
  const turn = MathUtils.degToRad(heading + pointer * POINTER_DEGREES * (1 - step(time, 0, 1.2)));
  const rise = MathUtils.degToRad(Math.min(elevation, 89.8));
  const target = new Vector3(x, y, z);
  camera.position
    .set(Math.sin(turn) * Math.cos(rise), Math.sin(rise), Math.cos(turn) * Math.cos(rise))
    .multiplyScalar(distance)
    .add(target);
  camera.lookAt(target);

  /* Sur un écran étroit, le champ s'élargit pour garder le sujet entier */
  const aspect = width / height;
  const narrowestAspect = 1.2 + 0.1 * step(time, 1.5, 2.3) - 0.1 * step(time, 5.4, 6.7) - 0.26 * step(time, 7.4, 9.3);
  const halfHeight = Math.tan(MathUtils.degToRad(fieldOfView / 2)) * Math.max(1, narrowestAspect / aspect);
  camera.fov = MathUtils.radToDeg(Math.atan(halfHeight)) * 2;
  camera.setViewOffset(width, height, 0, -height * shift * (aspect > 1 ? 1 : 0.2), width, height);
}

/** Les traits du plan sont tracés à hauteur des murs, à la même distance devant et derrière. */
const WALL_TOP = 3.2;
const LINE_DEPTH = { above: -2.55, below: 5.85 };

/** Donne à la page la place du trait de chaque pièce, en part de l'écran.
    Les traits sont calés sur la vue finale : ils restent droits pendant que la caméra finit son mouvement. */
export function placeRoomNames(section: HTMLElement, width: number, height: number): void {
  const camera = new PerspectiveCamera(25, width / height);
  placeCamera(camera, width, height, FILM_SCREENS, 0);
  camera.updateMatrixWorld();
  ROOMS.forEach(({ side, from, to }, index) => {
    const start = new Vector3(from, WALL_TOP, LINE_DEPTH[side]).project(camera);
    const end = new Vector3(to, WALL_TOP, LINE_DEPTH[side]).project(camera);
    section.style.setProperty(`--room-${index}-x`, `${(start.x + 1) * 50}%`);
    section.style.setProperty(`--room-${index}-y`, `${(1 - start.y) * 50}%`);
    section.style.setProperty(`--room-${index}-width`, `${(end.x - start.x) * 50}%`);
  });
}
