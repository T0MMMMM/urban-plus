import { useMemo, type Ref } from "react";
import { Quaternion, Vector3, type Group } from "three";
import { readLift, readSwing, step } from "./timeline";

const ROOF_CORNERS = [-3.2, 3.2].flatMap((x) => [-1.95, 1.95].map((z) => new Vector3(x, 3.4, z)));
const HOOK = new Vector3(0, 9, 0);
const CLEARANCE = 20;

/** Quatre câbles, des angles du toit au crochet, et le câble de la grue. */
export function Crane({ ref }: { ref: Ref<Group> }) {
  const cables = useMemo(
    () =>
      ROOF_CORNERS.map((corner) => {
        const direction = HOOK.clone().sub(corner);
        return {
          position: corner.clone().add(HOOK).multiplyScalar(0.5),
          length: direction.length(),
          quaternion: new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), direction.normalize()),
        };
      }),
    [],
  );
  return (
    <group ref={ref}>
      {cables.map(({ position, quaternion, length }, index) => (
        <mesh key={index} position={position} quaternion={quaternion}>
          <cylinderGeometry args={[0.022, 0.022, length, 8]} />
          <meshStandardMaterial color="#15171a" fog={false} />
        </mesh>
      ))}
      <mesh position={[0, HOOK.y + 10, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 20, 8]} />
        <meshStandardMaterial color="#15171a" fog={false} />
      </mesh>
    </group>
  );
}

/** Les câbles descendent, soulèvent le cottage, le lâchent, et reviennent pour l'emmener au jardin. */
export function poseCrane(crane: Group, time: number): void {
  const retreat = 1 - step(time, 1.1, 1.45) + step(time, 2.35, 2.65) - step(time, 3.5, 3.85) + step(time, 6.25, 6.7);
  crane.visible = retreat < 1;
  crane.position.y = readLift(time) + CLEARANCE * retreat;
  crane.rotation.z = readSwing(time);
}
