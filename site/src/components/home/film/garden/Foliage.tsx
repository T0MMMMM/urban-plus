import { useMemo } from "react";
import {
  BufferGeometry, Color, DoubleSide, Float32BufferAttribute, InstancedBufferAttribute, InstancedMesh, Matrix4, MeshStandardMaterial,
  PlaneGeometry, Quaternion, ShaderChunk, Vector3, type Texture,
} from "three";
import { cutAtEdge } from "./entrance";
import type { Leaf } from "./plants";

/** Une touffe : sept brins en triangle, sombres au pied et clairs à la pointe. */
function createTuft(): BufferGeometry {
  const positions: number[] = [];
  const shades: number[] = [];
  for (let blade = 0; blade < 7; blade++) {
    const angle = blade * 2.4;
    const radius = 0.12 + blade * 0.055;
    const [footX, footZ] = [Math.cos(angle) * radius, Math.sin(angle) * radius];
    const [sideX, sideZ] = [Math.cos(angle * 1.7) * 0.04, Math.sin(angle * 1.7) * 0.04];
    positions.push(footX - sideX, 0, footZ - sideZ, footX + sideX, 0, footZ + sideZ, footX * 1.7, 0.65 + (blade % 3) * 0.18, footZ * 1.7);
    shades.push(0.45, 0.45, 0.45, 0.45, 0.45, 0.45, 1.3, 1.3, 1.1);
  }
  const tuft = new BufferGeometry();
  tuft.setAttribute("position", new Float32BufferAttribute(positions, 3));
  tuft.setAttribute("normal", new Float32BufferAttribute(positions, 3));
  tuft.setAttribute("color", new Float32BufferAttribute(shades, 3));
  return tuft;
}

/** Chaque feuille est éclairée selon sa place dans le feuillage, pas selon son orientation. */
function createFoliageMaterial(color: string, texture?: Texture): MeshStandardMaterial {
  const material = new MeshStandardMaterial({
    color, map: texture ?? null, alphaTest: texture ? 0.4 : 0, roughness: 0.85, side: DoubleSide, vertexColors: !texture,
  });
  material.onBeforeCompile = (shader) => {
    cutAtEdge(shader);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec3 foliageNormal;")
      .replace("#include <defaultnormal_vertex>", "vec3 transformedNormal = normalMatrix * foliageNormal;");
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <normal_fragment_begin>",
      ShaderChunk.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0", "1.0"),
    );
  };
  return material;
}

interface Props {
  leaves: Leaf[];
  color?: string;
  /** Sans image, la feuille est une touffe d'herbe */
  texture?: Texture;
  castShadow?: boolean;
}

/** Des milliers de feuilles dessinées en une seule fois. */
export function Foliage({ leaves, color = "#ffffff", texture, castShadow = false }: Props) {
  const foliage = useMemo(() => {
    const geometry = texture ? new PlaneGeometry(1, 1) : createTuft();
    geometry.setAttribute("foliageNormal", new InstancedBufferAttribute(new Float32Array(leaves.flatMap(({ normal }) => normal.toArray())), 3));
    const mesh = new InstancedMesh(geometry, createFoliageMaterial(color, texture), leaves.length);
    const [matrix, orientation, scale, tone] = [new Matrix4(), new Quaternion(), new Vector3(), new Color()];
    leaves.forEach(({ position, rotation, size, tint }, index) => {
      mesh.setMatrixAt(index, matrix.compose(position, orientation.setFromEuler(rotation), scale.setScalar(size)));
      mesh.setColorAt(index, tone.setRGB(tint * (0.94 + (index % 7) * 0.02), tint, tint * 0.95));
    });
    return mesh;
  }, [leaves, color, texture]);
  return <primitive object={foliage} castShadow={castShadow} receiveShadow />;
}
