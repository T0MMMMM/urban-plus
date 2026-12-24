import { useMemo, type Ref } from "react";
import { MeshStandardMaterial, type Group } from "three";
import { readApproach, readGardenEdge } from "../timeline";
import { gardenEdge, prepareEntrance } from "./entrance";
import { Foliage } from "./Foliage";
import { MAGENTA_SHRUBS, RED_SHRUBS, growBirches, growConifers, growShrubs, growWoodland, sowGrass } from "./plants";
import { Sky } from "./Sky";
import { createBarkTexture, createLawnTexture, createLeafTexture } from "./textures";

const HANDHELD = { density: 0.35, tufts: 7000 };
const COMPUTER = { density: 0.5, tufts: 13000 };

/** Évite que la pelouse se confonde avec le sol en lin, en mètres. */
const GROUND_CLEARANCE = 0.008;

/** Le jardin, entièrement calculé : aucune image à télécharger. */
export function Garden({ ref }: { ref: Ref<Group> }) {
  const garden = useMemo(() => {
    const { density, tufts } = matchMedia("(pointer: coarse)").matches ? HANDHELD : COMPUTER;
    return {
      birches: growBirches(density),
      conifers: growConifers(density),
      woodland: growWoodland(density),
      shrubs: growShrubs([...MAGENTA_SHRUBS, ...RED_SHRUBS], 260 * density, 0.95, 0.36, 120),
      magentaFlowers: growShrubs(MAGENTA_SHRUBS, 130 * density, 1.04, 0.27, 121),
      redFlowers: growShrubs(RED_SHRUBS, 130 * density, 1.04, 0.22, 122),
      grass: sowGrass(tufts),
      lawnMaterial: prepareEntrance(new MeshStandardMaterial({ map: createLawnTexture(), roughness: 1 })),
      barkMaterial: prepareEntrance(new MeshStandardMaterial({ map: createBarkTexture(), roughness: 0.9 })),
      birchTexture: createLeafTexture(260, 0.075, 0.04, ["#7f9f45", "#6b8d38", "#94b154", "#56752c"], 1),
      needleTexture: createLeafTexture(420, 0.2, 0.012, ["#4a6638", "#3a552e", "#5d7a45", "#2f4726"], 2),
      shrubTexture: createLeafTexture(70, 0.24, 0.07, ["#48662f", "#3a5427", "#587a38"], 3),
      magentaTexture: createLeafTexture(110, 0.2, 0.12, ["#c93a9c", "#e05fb6", "#b02a86", "#ee86cb"], 4),
      redTexture: createLeafTexture(110, 0.2, 0.12, ["#c2203a", "#dc3a50", "#a31529"], 5),
    };
  }, []);

  return (
    <group ref={ref} visible={false}>
      <Sky />
      <mesh rotation-x={-Math.PI / 2} material={garden.lawnMaterial} receiveShadow>
        <circleGeometry args={[500, 64]} />
      </mesh>
      <mesh geometry={garden.birches.trunks} material={garden.barkMaterial} castShadow receiveShadow />
      <Foliage leaves={garden.birches.leaves} texture={garden.birchTexture} castShadow />
      <Foliage leaves={garden.woodland} texture={garden.birchTexture} />
      <Foliage leaves={garden.conifers} texture={garden.needleTexture} castShadow />
      <Foliage leaves={garden.shrubs} texture={garden.shrubTexture} castShadow />
      <Foliage leaves={garden.magentaFlowers} texture={garden.magentaTexture} />
      <Foliage leaves={garden.redFlowers} texture={garden.redTexture} />
      <Foliage leaves={garden.grass} color="#6d8a36" />
    </group>
  );
}

/** Le jardin monte à la rencontre du cottage, à la vitesse de la descente. */
export function poseGarden(garden: Group, time: number): void {
  gardenEdge.value = readGardenEdge(time);
  garden.visible = gardenEdge.value > 0;
  garden.position.y = GROUND_CLEARANCE - readApproach(time);
}
