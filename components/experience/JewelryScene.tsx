"use client";
import { Canvas, useFrame, useThree, useLoader } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { Suspense, useEffect, useState, useRef } from "react";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import * as THREE from "three";
import { createJewelryBox, disposeBox } from "./JewelryBox";
import { EXPERIENCE, scenePose, type ScrollSignal } from "./config";
import { SceneLighting } from "./SceneLighting";

function Rig({
  signal,
  onReady,
}: {
  signal: ScrollSignal;
  onReady: () => void;
}) {
  const symbol = useLoader(SVGLoader, "/brand/platun-symbol.svg");
  const [rig, setRig] = useState<ReturnType<typeof createJewelryBox>>();
  const { invalidate, camera, size, gl, setDpr } = useThree();
  useEffect(() => {
    const created = createJewelryBox(symbol);
    setRig(created);
    onReady();
    return () => disposeBox(created.root, created.noise, created.normal);
  }, [symbol, onReady]);
  useEffect(() => {
    const update = () => {
      if (signal.active) invalidate();
    };
    signal.listeners.add(update);
    update();
    return () => {
      signal.listeners.delete(update);
    };
  }, [signal, invalidate]);
  useEffect(() => {
    const lost = (e: Event) => {
      e.preventDefault();
      gl.domElement.dispatchEvent(
        new CustomEvent("experience-context-lost", { bubbles: true }),
      );
    };
    gl.domElement.addEventListener("webglcontextlost", lost);
    return () => gl.domElement.removeEventListener("webglcontextlost", lost);
  }, [gl]);
  useEffect(() => {
    if (process.env.NODE_ENV !== "development" || !rig) return;
    const canvas = gl.domElement as HTMLCanvasElement & {
      exportExperienceModel?: () => Promise<ArrayBuffer>;
    };
    canvas.exportExperienceModel = async () => {
      const { GLTFExporter } = await import(
        "three/examples/jsm/exporters/GLTFExporter.js"
      );
      return new GLTFExporter().parseAsync(rig.root, {
        binary: true,
      }) as Promise<ArrayBuffer>;
    };
    return () => {
      delete canvas.exportExperienceModel;
    };
  }, [rig, gl]);
  const samples = useRef({
    values: [] as number[],
    previous: 0,
    adjusted: false,
  });
  useFrame((_, delta) => {
    if (!rig) return;
    const pose = scenePose(signal.progress);
    rig.lid.rotation.x = pose.lid;
    rig.jewelry.position.y = pose.jewelY;
    rig.jewelry.rotation.y = pose.jewelTurn;
    rig.root.rotation.y = pose.rotation;
    const mobile = size.width < 760;
    camera.position.set(
      0,
      mobile ? EXPERIENCE.camera.mobileY : EXPERIENCE.camera.desktopY,
      pose.distance * (mobile ? EXPERIENCE.camera.mobileDistanceScale : 1),
    );
    camera.lookAt(0, EXPERIENCE.camera.targetY, 0);
    camera.updateProjectionMatrix();
    gl.domElement.dataset.progress = signal.progress.toFixed(4);
    gl.domElement.dataset.lid = pose.lid.toFixed(4);
    gl.domElement.dataset.calls = String(gl.info.render.calls);
    gl.domElement.dataset.frames = String(
      Number(gl.domElement.dataset.frames ?? 0) + 1,
    );
    // Demand rendering includes idle gaps in delta. Sample only changing poses;
    // the median tolerates isolated pauses without dropping the slowest frames.
    if (
      !samples.current.adjusted &&
      signal.progress !== samples.current.previous &&
      delta > 0
    ) {
      samples.current.values.push(delta);
      if (samples.current.values.length === 12) {
        const ordered = samples.current.values.slice().sort((a, b) => a - b);
        if ((ordered[5]! + ordered[6]!) / 2 > 0.035) setDpr(0.85);
        samples.current.adjusted = true;
      }
    }
    samples.current.previous = signal.progress;
  });
  return rig ? <primitive object={rig.root} /> : null;
}

export default function JewelryScene({
  signal,
  onReady,
}: {
  signal: ScrollSignal;
  onReady: () => void;
}) {
  const mobile = typeof window !== "undefined" && window.innerWidth < 760;
  return (
    <Canvas
      frameloop="demand"
      dpr={mobile ? EXPERIENCE.mobileDpr : EXPERIENCE.desktopDpr}
      shadows
      camera={{
        position: [0, EXPERIENCE.camera.mobileY, 9],
        fov: EXPERIENCE.camera.fov,
        near: EXPERIENCE.camera.near,
        far: EXPERIENCE.camera.far,
      }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "default",
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = EXPERIENCE.lighting.exposure;
        gl.outputColorSpace = THREE.SRGBColorSpace;
      }}
    >
      <Suspense fallback={null}>
        <SceneLighting />
        <Rig signal={signal} onReady={onReady} />
        <ContactShadows
          position={[0, 0.02, 0]}
          opacity={0.45}
          scale={10}
          blur={2.5}
          far={5}
          resolution={mobile ? 128 : 256}
          color="#000000"
        />
      </Suspense>
    </Canvas>
  );
}
