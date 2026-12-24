import { CylinderGeometry, Euler, Quaternion, Vector3, type BufferGeometry } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { createRandom } from "./random";

export interface Leaf {
  position: Vector3;
  /** Direction d'éclairage, tournée vers l'extérieur du feuillage pour un modelé doux */
  normal: Vector3;
  rotation: Euler;
  size: number;
  tint: number;
}

interface Plant {
  x: number;
  z: number;
  height: number;
}

const plant = (x: number, z: number, height: number): Plant => ({ x, z, height });

const BIRCHES = [
  plant(-14, -7, 9.5), plant(-10.5, -9.5, 11), plant(-7.6, -8, 9), plant(-4.6, -10.5, 10.5), plant(-1, -12, 9),
  plant(2.4, -13, 9.5), plant(5.8, -11, 10), plant(9.4, -5.6, 11.5), plant(13.5, -8.5, 11), plant(16.5, -3, 10.5),
  plant(-17.5, -5.5, 10), plant(19, 3.5, 11),
];
const CONIFERS = [
  plant(8.4, -7.4, 3.2), plant(9.8, -2.2, 2.6), plant(12, -3.4, 3.6), plant(14.2, -1, 3.1), plant(-12, -4.5, 3.4),
  plant(6.7, -7.5, 5.5), plant(0.6, -8.6, 4.6), plant(11, 0.8, 1.5), plant(-15.5, 1.5, 3),
];
export const MAGENTA_SHRUBS = [plant(-6.9, -0.4, 2.1), plant(-8.3, -1.6, 2.4), plant(-6.6, -2.2, 1.8)];
export const RED_SHRUBS = [plant(8.2, 0.2, 1.35), plant(9.4, 1.4, 1.1)];

function createRod(from: Vector3, to: Vector3, radius: number): BufferGeometry {
  const direction = to.clone().sub(from);
  const middle = from.clone().add(to).multiplyScalar(0.5);
  return new CylinderGeometry(radius * 0.85, radius, direction.length(), 8)
    .applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), direction.normalize()))
    .translate(middle.x, middle.y, middle.z);
}

/** `density` : part du feuillage gardée, moins sur un téléphone. */
export function growBirches(density: number): { trunks: BufferGeometry; leaves: Leaf[] } {
  const random = createRandom(100);
  const rods: BufferGeometry[] = [];
  const leaves: Leaf[] = [];
  for (const { x, z, height } of BIRCHES) {
    const lean = new Vector3((random() - 0.5) * 0.9, height, (random() - 0.5) * 0.9);
    const alongTrunk = (level: number) => new Vector3(x, 0, z).addScaledVector(lean, level);
    const radius = height * 0.013;
    rods.push(createRod(alongTrunk(-0.01), alongTrunk(0.5), radius), createRod(alongTrunk(0.49), alongTrunk(0.95), radius * 0.75));
    const branchCount = Math.round(26 * density) + 8;
    for (let branch = 0; branch < branchCount; branch++) {
      const level = 0.27 + (branch / branchCount) * 0.7;
      const heading = branch * 2.4 + random();
      const reach = height * 0.24 * Math.sin(Math.PI * Math.min(1, (level - 0.16) * 1.12)) * (0.65 + random() * 0.5);
      const root = alongTrunk(level);
      const direction = new Vector3(Math.cos(heading), 0.35, Math.sin(heading)).multiplyScalar(reach);
      rods.push(createRod(root, root.clone().add(direction), radius * 0.22));
      for (let cluster = 0; cluster < 11; cluster++) {
        const along = 0.3 + random() * 0.8;
        const position = root.clone().addScaledVector(direction, along);
        position.x += (random() - 0.5) * 0.7;
        position.y -= random() * reach * 0.55 * along;
        position.z += (random() - 0.5) * 0.7;
        leaves.push({
          position,
          normal: new Vector3(position.x - root.x, 0.2 + level, position.z - root.z).normalize(),
          rotation: new Euler((random() - 0.5) * 1.1, random() * Math.PI * 2, random() * Math.PI * 2, "YXZ"),
          size: 0.75 + random() * 0.65,
          tint: 0.6 + random() * 0.55 + (along - 0.6) * 0.25,
        });
      }
    }
  }
  return { trunks: mergeGeometries(rods), leaves };
}

export function growConifers(density: number): Leaf[] {
  const random = createRandom(110);
  return CONIFERS.flatMap(({ x, z, height }) =>
    Array.from({ length: Math.round((70 + height * 60) * density) }, () => {
      const level = random() ** 1.35;
      const heading = random() * Math.PI * 2;
      const radius = height * 0.25 * (1 - level) * (0.75 + random() * 0.3) + 0.05;
      return {
        position: new Vector3(x + Math.cos(heading) * radius, 0.12 + level * height, z + Math.sin(heading) * radius),
        normal: new Vector3(Math.cos(heading), 0.55, Math.sin(heading)).normalize(),
        rotation: new Euler((random() - 0.5) * 0.7, Math.PI / 2 - heading + (random() - 0.5), random() * Math.PI * 2, "YXZ"),
        size: 0.42 + random() * 0.34,
        tint: 0.55 + random() * 0.6,
      };
    }),
  );
}

/** Dômes de feuilles ou de fleurs. `reach` place les fleurs juste au-dessus des feuilles. */
export function growShrubs(shrubs: Plant[], countPerMeter: number, reach: number, size: number, seed: number): Leaf[] {
  const random = createRandom(seed);
  return shrubs.flatMap(({ x, z, height }) =>
    Array.from({ length: Math.round(countPerMeter * height) }, () => {
      const heading = random() * Math.PI * 2;
      const elevation = Math.asin(random() * 1.15 - 0.15);
      const bumps = 0.86 + 0.14 * Math.sin(heading * 5 + x) * Math.cos(elevation * 6);
      const outward = new Vector3(Math.cos(heading) * Math.cos(elevation), Math.sin(elevation), Math.sin(heading) * Math.cos(elevation));
      return {
        position: new Vector3(x, height * 0.42, z).addScaledVector(outward, height * 0.56 * bumps * reach * (0.88 + random() * 0.14)),
        normal: outward.clone().add(new Vector3(0, 0.35, 0)).normalize(),
        rotation: new Euler(-elevation + (random() - 0.5) * 0.9, Math.PI / 2 - heading + (random() - 0.5) * 0.9, random() * Math.PI * 2, "YXZ"),
        size: size * (0.75 + random() * 0.5),
        tint: 0.65 + random() * 0.55,
      };
    }),
  );
}

/** Lisière de grands feuillages, qui ferme l'horizon. Seulement au fond : devant, elle passerait sur la caméra. */
export function growWoodland(density: number): Leaf[] {
  const random = createRandom(140);
  return Array.from({ length: Math.round(800 * density) }, () => {
    const heading = -random() * Math.PI;
    const distance = 30 + random() * 9;
    const crown = 5.5 + 2.5 * Math.sin(heading * 11) + 1.5 * Math.sin(heading * 23);
    const level = Math.sqrt(random());
    return {
      position: new Vector3(Math.cos(heading) * distance, level * crown, Math.sin(heading) * distance),
      normal: new Vector3(-Math.cos(heading) * 0.6, 0.5 + level * 0.5, -Math.sin(heading) * 0.6).normalize(),
      rotation: new Euler((random() - 0.5) * 0.6, -Math.PI / 2 - heading + (random() - 0.5) * 0.7, random() * Math.PI * 2, "YXZ"),
      size: 2.4 + random() * 1.8,
      tint: 0.35 + level * 0.35 + random() * 0.15,
    };
  });
}

/** Touffes d'herbe, plus serrées près du cottage, sans jamais pousser dessous. */
export function sowGrass(count: number): Leaf[] {
  const random = createRandom(130);
  const tufts: Leaf[] = [];
  while (tufts.length < count) {
    const heading = random() * Math.PI * 2;
    const distance = random() ** 0.62 * 17;
    const x = Math.cos(heading) * distance - 0.6;
    const z = Math.sin(heading) * distance + 3;
    if (x > -4.6 && x < 4.6 && z > -1.95 && z < 5.75) continue;
    const patch = Math.sin(x * 0.9 + Math.sin(z * 0.7) * 2) * Math.cos(z * 0.8 + x * 0.3);
    tufts.push({
      position: new Vector3(x, -0.005, z),
      normal: new Vector3((random() - 0.5) * 0.5, 1, (random() - 0.5) * 0.5).normalize(),
      rotation: new Euler(0, random() * Math.PI * 2, 0),
      size: 0.075 + random() * 0.06 + patch * 0.012,
      tint: 0.72 + random() * 0.4 + patch * 0.1,
    });
  }
  return tufts;
}
