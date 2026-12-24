import type { MeshStandardMaterial, WebGLProgramParametersWithUniforms } from "three";

/** Bord supérieur du jardin, en part de la hauteur de l'écran, à partir du bas. Tout le jardin le partage. */
export const gardenEdge = { value: 0 };
/** Hauteur de l'image calculée, en pixels. */
export const imageHeight = { value: 1 };

export const ENTRANCE_UNIFORMS = /* glsl */ `
  uniform float gardenEdge;
  uniform float imageHeight;
`;
export const ENTRANCE_CUT = /* glsl */ `
  if (gl_FragCoord.y > gardenEdge * imageHeight) discard;
`;

/** Le jardin monte du bas comme un panneau au bord net, par-dessus le fond lin et les mots. */
export function cutAtEdge(shader: WebGLProgramParametersWithUniforms): void {
  Object.assign(shader.uniforms, { gardenEdge, imageHeight });
  shader.fragmentShader = shader.fragmentShader
    .replace("#include <common>", `#include <common>\n${ENTRANCE_UNIFORMS}`)
    .replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>\n${ENTRANCE_CUT}`);
}

export function prepareEntrance(material: MeshStandardMaterial): MeshStandardMaterial {
  material.onBeforeCompile = cutAtEdge;
  return material;
}
