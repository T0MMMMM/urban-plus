import { Canvas, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import { Color, PMREMGenerator, type DirectionalLight } from "three";
import WebGL from "three/addons/capabilities/WebGL.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import Film from "./Film";
import { HORIZON, TREELINE } from "./garden/Sky";

/** Reflets et lumière douce d'un studio photo. */
function StudioReflections() {
  const { gl, scene, invalidate } = useThree();
  useEffect(() => {
    const generator = new PMREMGenerator(gl);
    const reflections = generator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = reflections.texture;
    scene.environmentIntensity = 0.35;
    invalidate();
    return () => {
      reflections.dispose();
      generator.dispose();
    };
  }, [gl, scene, invalidate]);
  return null;
}

/** Brume du jardin. Les matières du cottage et du camion l'ignorent. */
const MIST = new Color(HORIZON).lerp(new Color(TREELINE), 0.6);

interface Props {
  /** Identifiant de la section dont le défilement joue le film */
  sectionId: string;
  /** Image affichée si l'appareil ne sait pas afficher la 3D */
  stillImage: string;
}

export default function FilmScene({ sectionId, stillImage }: Props) {
  const [isReady, setIsReady] = useState(false);
  const sun = useRef<DirectionalLight>(null);
  const section = document.getElementById(sectionId);

  const canPlay = WebGL.isWebGL2Available();

  /* Sans 3D, la section se réduit à un écran : une image et le premier mot */
  useEffect(() => {
    section?.toggleAttribute("data-still", !canPlay);
  }, [section, canPlay]);

  if (!section || !canPlay) return <img className="size-full object-contain" src={stillImage} alt="" />;

  return (
    <Canvas
      className={`transition-opacity duration-900 motion-reduce:transition-none ${isReady ? "" : "opacity-0"}`}
      frameloop="demand"
      dpr={[1, 1.5]}
      shadows="percentage"
      camera={{ near: 0.5, far: 600 }}
    >
      <directionalLight
        ref={sun}
        color="#fde2c4"
        intensity={4.2}
        position={[12.3, 18, 14]}
        castShadow
        shadow-autoUpdate={false}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-radius={2.2}
      >
        <orthographicCamera attach="shadow-camera" args={[-20, 20, 14, -10, 1, 60]} />
      </directionalLight>
      <fogExp2 attach="fog" args={[MIST, 0.011]} />
      <StudioReflections />
      <Suspense>
        <Film section={section} sun={sun} onReady={() => setIsReady(true)} />
      </Suspense>
    </Canvas>
  );
}
