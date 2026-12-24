import { useLoader } from "@react-three/fiber";
import { useMemo } from "react";
import { Mesh, type Material, type Object3D } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import cottageUrl from "../../../assets/models/cottage-nature.glb?url";
import { readApproach, readGardenEdge, readLift, readSwing, segment, step } from "./timeline";

const DOOR_TRAVEL = 0.95;

/** Assemblage à l'arrivée sur la page : pièce, départ en secondes, décalage de départ en mètres. */
const ASSEMBLY: [string, number, [number, number, number]][] = [
  ["03_BackWall", 0.1, [0, 9, 0]],
  ["03_LeftGable", 0.25, [-18, 0, 0]],
  ["03_RightGable", 0.4, [18, 0, 0]],
  ["03_Facade", 0.55, [0, 9, 0]],
  ["02_Roof", 0.8, [0, 9, 0]],
  ["06_Terrace", 1.1, [22, 0, 0]],
  ["07_Pergola", 1.3, [22, 0, 0]],
];
const PIECE_SECONDS = 0.8;
export const ASSEMBLY_SECONDS = 2.1;

/** Donne à une pièce ses propres matières, pour l'effacer sans toucher au reste. */
function isolateMaterials(part: Object3D): Material[] {
  const materials: Material[] = [];
  part.traverse((object) => {
    if (!(object instanceof Mesh)) return;
    object.material = object.material.clone();
    materials.push(object.material);
  });
  return materials;
}

export function useCottage() {
  const { scene: model } = useLoader(GLTFLoader, cottageUrl, (loader) => loader.setMeshoptDecoder(MeshoptDecoder));
  return useMemo(() => {
    const doors: { leaf: Object3D; closedX: number }[] = [];
    model.traverse((object) => {
      if (object.name.startsWith("slidingLeaf")) doors.push({ leaf: object, closedX: object.position.x });
      if (!(object instanceof Mesh)) return;
      object.receiveShadow = true;
      object.castShadow = !object.material.transparent;
      /* La brume du jardin ne touche pas le cottage */
      object.material.fog = false;
    });
    const find = (name: string) => model.getObjectByName(name)!;
    const [frame, pads] = find("01_Chassis_Supports").children as [Object3D, Object3D];
    const roof = find("02_Roof");
    const walls = ["03_BackWall", "03_LeftGable", "03_RightGable", "03_Facade"].map(find);
    const interior = find("05_Interior");
    /* La toiture à lames et la suspension du séjour gêneraient la lecture du plan : elles s'effacent avec le toit */
    const covers = [find("07_Pergola").children[2]!, interior.children.at(-1)!];
    return {
      model,
      doors,
      pads,
      roof,
      interior,
      covers,
      roofMaterials: [roof, ...covers].flatMap(isolateMaterials),
      padsHeight: pads.position.y,
      frameHeight: frame.position.y,
      frame,
      /** Tout ce que la grue soulève d'un bloc */
      cabin: [roof, ...walls, interior],
      outside: [find("06_Terrace"), find("07_Pergola")],
      pieces: ASSEMBLY.map(([name, start, from]) => ({ piece: find(name), start, from })),
    };
  }, [model]);
}

/** Place chaque pièce du cottage. */
export function poseCottage(cottage: ReturnType<typeof useCottage>, time: number, assemblySeconds: number): void {
  const lift = readLift(time);
  const swing = readSwing(time);

  for (const part of cottage.cabin) part.position.setScalar(0);
  for (const { piece, start, from } of cottage.pieces) {
    const remaining = (1 - segment(assemblySeconds, start, start + PIECE_SECONDS)) ** 3;
    piece.position.set(...from).multiplyScalar(remaining);
    piece.visible = assemblySeconds > start;
  }

  for (const part of [...cottage.cabin, cottage.frame]) part.rotation.z = swing;
  for (const part of cottage.cabin) part.position.y += lift;
  cottage.frame.position.y = cottage.frameHeight + lift;

  /* La terrasse, la pergola et les plots s'écartent avant le départ, puis attendent dans le jardin */
  const hasLeft = time > 3;
  /* Rien du jardin ne se voit tant que son bord ne l'a pas recouvert */
  const isOutsideVisible = time < 1.6 || readGardenEdge(time) > 0.1;
  cottage.outside.forEach((part, index) => {
    part.visible &&= isOutsideVisible;
    if (hasLeft) part.position.y -= readApproach(time);
    else part.position.x += 26 * step(time, 0.95 + index * 0.08, 1.4 + index * 0.08);
  });
  cottage.pads.position.y = cottage.padsHeight - (hasLeft ? readApproach(time) : 0);
  cottage.pads.visible = isOutsideVisible;

  const doorOpening = step(time, 6.25, 6.7);
  for (const { leaf, closedX } of cottage.doors) leaf.position.x = closedX - DOOR_TRAVEL * doorOpening;

  const roofPresence = 1 - segment(time, 8, 8.5);
  cottage.roof.position.y += 7 * step(time, 7.5, 8.5);
  cottage.roof.visible &&= roofPresence > 0;
  for (const cover of cottage.covers) cover.visible = roofPresence > 0;
  for (const material of cottage.roofMaterials) {
    const isTransparent = roofPresence < 1;
    if (material.transparent !== isTransparent) material.needsUpdate = true;
    material.transparent = isTransparent;
    material.opacity = roofPresence;
  }
}
