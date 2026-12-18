import { Environment, Lightformer } from "@react-three/drei";
import { EXPERIENCE } from "./config";

export function SceneLighting() {
  const light = EXPERIENCE.lighting;
  return (
    <>
      <ambientLight intensity={light.ambient} />
      <directionalLight
        position={[3, 6, 4]}
        intensity={light.key}
        color="#e5edff"
      />
      <spotLight
        position={[-4, 3, -3]}
        intensity={light.rim}
        angle={0.65}
        penumbra={1}
        color="#b9d7f1"
      />
      <Environment resolution={light.environmentResolution} frames={1}>
        <Lightformer
          form="rect"
          intensity={light.softbox[0]}
          position={[-3, 4, 2]}
          scale={[3, 5, 1]}
          rotation={[0, Math.PI / 3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={light.softbox[1]}
          position={[4, 2, 0]}
          scale={[1.2, 5, 1]}
          rotation={[0, -Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={light.softbox[2]}
          position={[0, 5, -2]}
          scale={[4, 2, 1]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={light.softbox[3]}
          position={[0, 1, 5]}
          scale={[3, 2, 1]}
          rotation={[0, Math.PI, 0]}
        />
      </Environment>
    </>
  );
}
