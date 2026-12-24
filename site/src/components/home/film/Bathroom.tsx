import { useMemo } from "react";
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";

type Point = [number, number, number];

const WHITE = "#f4f2ee";
const BLACK = "#1b1d1f";
const OAK = "#b98d5b";
const OCHRE = "#c4952c";

/** Une pièce de la salle de bain : volume, matière mate par défaut. */
interface PieceProps {
  position: Point;
  color: string;
  roughness?: number;
  children: React.ReactNode;
}

function Piece({ position, color, roughness = 0.7, children }: PieceProps) {
  return (
    <mesh position={position} castShadow receiveShadow>
      {children}
      <meshStandardMaterial color={color} roughness={roughness} fog={false} />
    </mesh>
  );
}

/** Carreau clair et son joint, répétés sur tout le sol. */
function createTileTexture(): CanvasTexture {
  const size = 128;
  const context = Object.assign(document.createElement("canvas"), { width: size, height: size }).getContext("2d")!;
  context.fillStyle = "#aaa59b";
  context.fillRect(0, 0, size, size);
  context.fillStyle = "#d8d4cb";
  context.fillRect(2, 2, size - 4, size - 4);
  const texture = new CanvasTexture(context.canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.repeat.set(4, 8);
  texture.anisotropy = 8;
  return texture;
}

/** Salle de bain d'exemple, à droite du séjour, faite pour être vue du dessus. Mesures en mètres. */
export function Bathroom() {
  const tiles = useMemo(createTileTexture, []);
  return (
    <group position={[3.55, 0.46, 0]}>
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[1.8, 3.7]} />
        <meshStandardMaterial map={tiles} roughness={0.5} fog={false} />
      </mesh>

      {/* Douche : receveur, bonde, paroi en verre, pomme de douche */}
      <Piece position={[0, 0.03, -1.32]} color={WHITE} roughness={0.3}><boxGeometry args={[1.76, 0.06, 1]} /></Piece>
      <Piece position={[0.45, 0.065, -1.32]} color={BLACK}><cylinderGeometry args={[0.05, 0.05, 0.02, 24]} /></Piece>
      <mesh position={[0.33, 1.05, -0.8]}>
        <boxGeometry args={[1.1, 2, 0.02]} />
        <meshStandardMaterial color="#cfe0e0" transparent opacity={0.35} roughness={0.05} fog={false} />
      </mesh>
      <Piece position={[0.33, 2.06, -0.8]} color={BLACK}><boxGeometry args={[1.1, 0.03, 0.035]} /></Piece>
      <Piece position={[0.45, 2.1, -1.45]} color={BLACK} roughness={0.4}><cylinderGeometry args={[0.13, 0.13, 0.03, 32]} /></Piece>
      <Piece position={[0.45, 2.12, -1.65]} color={BLACK} roughness={0.4}><boxGeometry args={[0.03, 0.03, 0.4]} /></Piece>

      {/* Meuble vasque et miroir */}
      <Piece position={[0.65, 0.42, 0.02]} color={OAK}><boxGeometry args={[0.46, 0.84, 1.15]} /></Piece>
      <Piece position={[0.64, 0.86, 0.02]} color={WHITE} roughness={0.35}><boxGeometry args={[0.5, 0.04, 1.2]} /></Piece>
      <Piece position={[0.6, 0.94, 0.02]} color="#ffffff" roughness={0.2}><cylinderGeometry args={[0.19, 0.15, 0.12, 40]} /></Piece>
      <Piece position={[0.6, 0.998, 0.02]} color="#c9c8c4" roughness={0.3}><cylinderGeometry args={[0.165, 0.165, 0.008, 40]} /></Piece>
      <Piece position={[0.76, 1.1, 0.02]} color={BLACK} roughness={0.4}><boxGeometry args={[0.18, 0.03, 0.03]} /></Piece>
      <Piece position={[0.87, 1.65, 0.02]} color={BLACK}><boxGeometry args={[0.03, 0.9, 0.7]} /></Piece>

      {/* Toilettes : réservoir et cuvette allongée */}
      <Piece position={[0.79, 0.5, 1.25]} color={WHITE} roughness={0.25}><boxGeometry args={[0.18, 0.95, 0.42]} /></Piece>
      <group position={[0.48, 0, 1.25]} scale={[1.35, 1, 1]}>
        <Piece position={[0, 0.2, 0]} color={WHITE} roughness={0.25}><cylinderGeometry args={[0.19, 0.14, 0.4, 40]} /></Piece>
        <Piece position={[0, 0.42, 0]} color="#ffffff" roughness={0.2}><cylinderGeometry args={[0.2, 0.2, 0.03, 40]} /></Piece>
      </group>

      {/* Tapis, serviette sur sa barre, porte vers le séjour */}
      <Piece position={[0.05, 0.015, 0.02]} color={OCHRE} roughness={1}><boxGeometry args={[0.5, 0.025, 0.85]} /></Piece>
      <Piece position={[-0.82, 1.2, -0.25]} color={OCHRE} roughness={1}><boxGeometry args={[0.07, 0.75, 0.45]} /></Piece>
      <Piece position={[-0.95, 1.04, 1.05]} color={BLACK}><boxGeometry args={[0.14, 2.1, 0.92]} /></Piece>
      <Piece position={[-0.95, 1.02, 1.05]} color={OAK}><boxGeometry args={[0.16, 2.02, 0.82]} /></Piece>
    </group>
  );
}
