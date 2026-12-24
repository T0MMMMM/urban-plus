import { useMemo } from "react";
import { BackSide, Color, ShaderMaterial, Vector3 } from "three";
import { ENTRANCE_CUT, ENTRANCE_UNIFORMS, gardenEdge, imageHeight } from "./entrance";

const VERTEX = /* glsl */ `
  varying vec3 direction;
  void main() {
    direction = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;

const FRAGMENT = /* glsl */ `
  varying vec3 direction;
  uniform vec3 sunDirection, sunColor, zenith, horizon, cloudColor, treeline;
  ${ENTRANCE_UNIFORMS}

  float hash(vec2 cell) { return fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 point) {
    vec2 cell = floor(point), blend = fract(point);
    blend = blend * blend * (3.0 - 2.0 * blend);
    return mix(mix(hash(cell), hash(cell + vec2(1, 0)), blend.x), mix(hash(cell + vec2(0, 1)), hash(cell + vec2(1, 1)), blend.x), blend.y);
  }
  float layeredNoise(vec2 point) {
    float sum = 0.0, weight = 0.5;
    for (int octave = 0; octave < 5; octave++) { sum += noise(point) * weight; point = point * 2.1 + 7.3; weight *= 0.5; }
    return sum;
  }

  void main() {
    ${ENTRANCE_CUT}
    vec3 view = normalize(direction);
    float height = max(view.y, 0.0);
    vec3 color = mix(horizon, zenith, pow(height, 0.4));
    float facingSun = max(dot(view, sunDirection), 0.0);
    color += sunColor * pow(facingSun, 8.0) * 0.24;

    vec2 cloudPoint = view.xz / (height + 0.18) * vec2(0.9, 1.5);
    float clouds = smoothstep(0.5, 0.95, layeredNoise(cloudPoint + layeredNoise(cloudPoint * 0.7) * 0.9));
    color = mix(color, cloudColor * (0.82 + 0.3 * facingSun), clouds * 0.75 * smoothstep(0.02, 0.22, height));

    float heading = atan(view.z, view.x);
    float farEdge = 0.075 + 0.045 * layeredNoise(vec2(heading * 9.0, 3.0)) + 0.018 * noise(vec2(heading * 70.0, 1.0));
    float nearEdge = 0.03 + 0.07 * layeredNoise(vec2(heading * 14.0, 9.0)) + 0.014 * noise(vec2(heading * 120.0, 5.0));
    color = mix(color, mix(treeline * 1.25, horizon, 0.42), smoothstep(0.006, -0.006, view.y - farEdge));
    color = mix(color, mix(treeline, horizon, 0.16), smoothstep(0.005, -0.005, view.y - nearEdge));

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

export const HORIZON = "#dddcd4";
export const TREELINE = "#4f623a";

/** Ciel de fin d'après-midi, avec deux rangées d'arbres au loin. */
export function Sky() {
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: VERTEX,
        fragmentShader: FRAGMENT,
        side: BackSide,
        depthWrite: false,
        uniforms: {
          gardenEdge,
          imageHeight,
          sunDirection: { value: new Vector3(0.53, 0.77, 0.6).normalize() },
          sunColor: { value: new Color("#ffe8c3") },
          zenith: { value: new Color("#5287c2") },
          horizon: { value: new Color(HORIZON) },
          cloudColor: { value: new Color("#fff5e9") },
          treeline: { value: new Color(TREELINE) },
        },
      }),
    [],
  );
  return (
    <mesh material={material} renderOrder={-1} frustumCulled={false}>
      <sphereGeometry args={[300, 48, 32]} />
    </mesh>
  );
}
