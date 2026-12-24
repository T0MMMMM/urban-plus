import type { Ref } from "react";
import type { Group } from "three";
import { readTakeoff, step } from "./timeline";

const TRIP_LENGTH = 84;
const WHEEL_RADIUS = 0.42;
const ROAD_LENGTH = 120;
/** Assez loin pour être hors de l'écran. */
const ROAD_ENTRANCE = 95;
const DASH_PERIOD = 6;
/** Multiple de l'écart entre deux traits : la route se répète sans saut. */
const POST_PERIOD = 12;

/** Positions régulières d'un bout à l'autre de la route. */
const repeatAlongRoad = (period: number) =>
  Array.from({ length: ROAD_LENGTH / period + 1 }, (_, index) => index * period - ROAD_LENGTH / 2);

type Point = [number, number, number];

interface BlockProps {
  size: Point;
  position: Point;
  color: string;
  roughness?: number;
}

function Block({ size, position, color, roughness = 0.5 }: BlockProps) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={roughness} fog={false} />
    </mesh>
  );
}

function Wheel({ x, z }: { x: number; z: number }) {
  return (
    <group name="wheel" position={[x, WHEEL_RADIUS, z]}>
      <mesh rotation-x={Math.PI / 2} castShadow>
        <cylinderGeometry args={[WHEEL_RADIUS, WHEEL_RADIUS, 0.3, 32]} />
        <meshStandardMaterial color="#141516" roughness={0.9} fog={false} />
      </mesh>
      <mesh rotation-x={Math.PI / 2} position-z={0.02}>
        <cylinderGeometry args={[0.22, 0.22, 0.3, 6]} />
        <meshStandardMaterial color="#8d9296" metalness={0.6} roughness={0.4} fog={false} />
      </mesh>
    </group>
  );
}

/** Porte-module, volontairement simple, comme une maquette. */
export function Truck({ ref }: { ref: Ref<Group> }) {
  return (
    <group ref={ref}>
      <Block size={[11.6, 0.2, 2.5]} position={[0.6, 0.86, 0]} color="#22272c" />
      <Block size={[2.1, 2.7, 2.4]} position={[7.9, 2, 0]} color="#e9e4da" roughness={0.4} />
      <Block size={[0.95, 0.85, 0.02]} position={[8.35, 2.55, 1.21]} color="#11161b" roughness={0.1} />
      <Block size={[0.02, 1, 2.1]} position={[8.96, 2.5, 0]} color="#11161b" roughness={0.1} />
      <Block size={[3.5, 0.3, 2.2]} position={[7.3, 0.72, 0]} color="#16181a" />
      {[-4.2, -3.2, -2.2, 6.3, 8.4].map((x) => <Wheel key={x} x={x} z={1.12} />)}
    </group>
  );
}

function Marking({ position, length }: { position: Point; length: number }) {
  return (
    <mesh rotation-x={-Math.PI / 2} position={position} receiveShadow>
      <planeGeometry args={[length, 0.16]} />
      <meshStandardMaterial color="#f7f4ee" roughness={1} fog={false} />
    </mesh>
  );
}

/** Une route à deux voies : chaussée, lignes de rive, ligne centrale et bornes, dont le passage donne la vitesse. */
export function Road({ ref }: { ref: Ref<Group> }) {
  return (
    <group ref={ref}>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.01, 2.5]} receiveShadow>
        <planeGeometry args={[ROAD_LENGTH, 9]} />
        <meshStandardMaterial color="#85847f" roughness={1} fog={false} />
      </mesh>
      {[-1.75, 6.75].map((z) => <Marking key={z} position={[0, 0.02, z]} length={ROAD_LENGTH} />)}
      {repeatAlongRoad(DASH_PERIOD).map((x) => <Marking key={x} position={[x, 0.02, 2.5]} length={3} />)}
      {repeatAlongRoad(POST_PERIOD).map((x) => (
        <group key={x} position={[x, 0, -2.9]}>
          <Block size={[0.14, 0.95, 0.14]} position={[0, 0.475, 0]} color="#f4f2ee" />
          <Block size={[0.15, 0.16, 0.15]} position={[0, 0.74, 0]} color="#22272c" />
        </group>
      ))}
    </group>
  );
}

/** Le camion recule sous le cottage, roule, puis reste au sol quand la grue emporte le cottage. */
export function poseTruck(truck: Group, road: Group, time: number): void {
  const travel = TRIP_LENGTH * step(time, 2.4, 3.7);
  const approach = 36 * (1 - step(time, 1.6, 2.2));
  truck.visible = time > 1.55 && time < 4.7;
  truck.position.x = approach;
  truck.position.y = -readTakeoff(time);
  for (const part of truck.children) if (part.name === "wheel") part.rotation.z = -(travel + approach) / WHEEL_RADIUS;

  /* La route se glisse sous le cottage dès qu'il est levé, juste avant le camion */
  road.visible = truck.visible;
  road.position.set(ROAD_ENTRANCE * (1 - step(time, 1.55, 2)) - (travel % POST_PERIOD), truck.position.y, 0);
}
