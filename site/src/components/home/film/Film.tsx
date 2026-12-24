import { createPortal, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { MathUtils, Vector2, type DirectionalLight, type Group, type Mesh, type PerspectiveCamera } from "three";
import { readScrollProgress } from "../../../scripts/scroll-progress";
import { Bathroom } from "./Bathroom";
import { placeCamera, placeRoomNames } from "./camera";
import { ASSEMBLY_SECONDS, poseCottage, useCottage } from "./cottage";
import { Crane, poseCrane } from "./Crane";
import { imageHeight } from "./garden/entrance";
import { Garden, poseGarden } from "./garden/Garden";
import { FILM_SCREENS, ROOMS_FROM, isStill, readGardenEdge, readShadowStrength, segment } from "./timeline";
import { Road, Truck, poseTruck } from "./Truck";

interface Props {
  section: HTMLElement;
  sun: React.RefObject<DirectionalLight | null>;
  onReady: () => void;
}

/** Joue le film au défilement. Rien n'est recalculé quand rien ne bouge. */
export default function Film({ section, sun, onReady }: Props) {
  const cottage = useCottage();
  const { gl, scene, camera, size, invalidate } = useThree();
  const isMotionReduced = useMemo(() => matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  const [isAssembled, setIsAssembled] = useState(false);
  const crane = useRef<Group>(null!);
  const truck = useRef<Group>(null!);
  const road = useRef<Group>(null!);
  const garden = useRef<Group>(null);
  /** Jardin présent dans les dernières ombres calculées : elles sont à refaire à la première image et à son arrivée. */
  const shadowedGarden = useRef<Group | null>(undefined);
  const linenGround = useRef<Mesh>(null!);
  const pointerTarget = useRef(0);
  const readTime = () => readScrollProgress(section) * FILM_SCREENS;
  const motion = useRef({ assemblySeconds: isMotionReduced ? ASSEMBLY_SECONDS : 0, pointer: 0, time: readTime() });

  useEffect(() => {
    const followPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || isMotionReduced) return;
      pointerTarget.current = (event.clientX / innerWidth) * 2 - 1;
      invalidate();
    };
    const followScroll = () => invalidate();
    addEventListener("pointermove", followPointer);
    addEventListener("scroll", followScroll, { passive: true });
    onReady();
    return () => {
      removeEventListener("pointermove", followPointer);
      removeEventListener("scroll", followScroll);
    };
  }, [invalidate, isMotionReduced, onReady]);

  useEffect(() => placeRoomNames(section, size.width, size.height), [section, size]);

  /* Le jardin n'est créé qu'une fois le cottage assemblé, puis préparé d'avance pour ne pas bloquer le défilement */
  useEffect(() => {
    if (isAssembled) void gl.compileAsync(scene, camera).then(() => invalidate());
  }, [isAssembled, gl, scene, camera, invalidate]);

  useFrame((state, delta) => {
    const { width, height } = state.size;
    const current = motion.current;
    const seconds = Math.min(delta, 0.05);
    const timeTarget = readTime();
    const wasStill = isStill(current.time);

    current.assemblySeconds = Math.max(current.assemblySeconds + seconds, segment(timeTarget, 0, 0.7) * ASSEMBLY_SECONDS);
    current.pointer = MathUtils.damp(current.pointer, pointerTarget.current, 3, seconds);
    current.time = isMotionReduced ? timeTarget : MathUtils.damp(current.time, timeTarget, 7, seconds);
    if (Math.abs(timeTarget - current.time) < 0.0005) current.time = timeTarget;
    if (!isAssembled && current.assemblySeconds >= ASSEMBLY_SECONDS) setIsAssembled(true);

    const perspective = state.camera as PerspectiveCamera;
    placeCamera(perspective, width, height, current.time, current.pointer);
    imageHeight.value = gl.getDrawingBufferSize(new Vector2()).y;
    poseCottage(cottage, current.time, current.assemblySeconds);
    poseCrane(crane.current, current.time);
    poseTruck(truck.current, road.current, current.time);
    if (garden.current) poseGarden(garden.current, current.time);
    section.style.setProperty("--garden-edge", String(readGardenEdge(current.time)));
    section.toggleAttribute("data-rooms", current.time > ROOMS_FROM);
    linenGround.current.visible = current.time < 4.5;
    if (sun.current) {
      sun.current.shadow.intensity = readShadowStrength(current.time);
      sun.current.shadow.needsUpdate = !wasStill || !isStill(current.time) || shadowedGarden.current !== garden.current;
      shadowedGarden.current = garden.current;
    }

    const isMoving =
      current.assemblySeconds < ASSEMBLY_SECONDS ||
      timeTarget !== current.time ||
      Math.abs(pointerTarget.current - current.pointer) > 0.001;
    if (isMoving) invalidate();
  });

  return (
    <>
      <mesh ref={linenGround} rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <shadowMaterial color="#2b2118" opacity={0.34} fog={false} />
      </mesh>
      <primitive object={cottage.model} />
      {createPortal(<Bathroom />, cottage.interior)}
      <Crane ref={crane} />
      <Truck ref={truck} />
      <Road ref={road} />
      {isAssembled && <Garden ref={garden} />}
    </>
  );
}
