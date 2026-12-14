"use client";

import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { Center, Float, OrbitControls, Environment, useGLTF } from "@react-three/drei";
import * as THREE from "three";

export type TechIcon = {
  name: string;
  /** A .glb in /public/models, or "java" for the coffee cup built from primitives below. */
  modelPath: string;
  scale: number;
  rotation: number[];
  /** Object names to hide, such as a backdrop plane left in the exported scene. */
  hide?: string[];
  /** Material name to colour, for logo parts that are black and vanish on the dark card. */
  tint?: Record<string, string>;
  /** Centre the model on its bounding box (for meshes exported off-origin). */
  center?: boolean;
};

const JAVA_BLUE = "#5382a1";
const JAVA_ORANGE = "#f89820";

/** Java's coffee cup and steam, built from primitives (no .glb needed). */
function JavaCup() {
  const cupProfile = [
    [0, 0], [0.85, 0], [0.95, 0.08], [1.1, 1.7], [1.0, 1.7], [0.86, 0.16], [0, 0.16],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const steam = (dx: number, h: number) =>
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(dx - 0.15, 1.95, 0),
      new THREE.Vector3(dx + 0.15, 1.95 + h * 0.33, 0),
      new THREE.Vector3(dx - 0.15, 1.95 + h * 0.66, 0),
      new THREE.Vector3(dx + 0.12, 1.95 + h, 0),
    ]);
  return (
    <group position={[0, -1.35, 0]}>
      <mesh>
        <latheGeometry args={[cupProfile, 48]} />
        <meshStandardMaterial color={JAVA_BLUE} metalness={0.3} roughness={0.35} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[1.12, 0.92, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <torusGeometry args={[0.42, 0.09, 16, 48, Math.PI]} />
        <meshStandardMaterial color={JAVA_BLUE} metalness={0.3} roughness={0.35} />
      </mesh>
      <mesh position={[0, -0.08, 0]}>
        <cylinderGeometry args={[1.55, 1.35, 0.12, 48]} />
        <meshStandardMaterial color={JAVA_BLUE} metalness={0.3} roughness={0.4} />
      </mesh>
      <mesh>
        <tubeGeometry args={[steam(-0.25, 1.15), 48, 0.075, 12, false]} />
        <meshStandardMaterial color={JAVA_ORANGE} metalness={0.2} roughness={0.4} />
      </mesh>
      <mesh>
        <tubeGeometry args={[steam(0.3, 0.85), 48, 0.065, 12, false]} />
        <meshStandardMaterial color={JAVA_ORANGE} metalness={0.2} roughness={0.4} />
      </mesh>
    </group>
  );
}

function GltfModel({ model }: { model: TechIcon }) {
  const { scene } = useGLTF(model.modelPath);
  const object = useMemo(() => {
    const copy = scene.clone();
    copy.traverse((child) => {
      if (model.hide?.includes(child.name)) child.visible = false;
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh || !model.tint) return;
      const tintOne = (material: THREE.Material) => {
        const color = model.tint?.[material.name];
        if (!color || !("color" in material)) return material;
        // Clone so the cached glTF material stays untouched.
        const tinted = material.clone() as THREE.MeshStandardMaterial;
        tinted.color.set(color);
        return tinted;
      };
      mesh.material = Array.isArray(mesh.material) ? mesh.material.map(tintOne) : tintOne(mesh.material);
    });
    return copy;
  }, [scene, model]);

  const node = <primitive object={object} />;
  return model.center ? <Center>{node}</Center> : node;
}

function TechModel({ model }: { model: TechIcon }) {
  return (
    <Float speed={4} rotationIntensity={0.5} floatIntensity={0.8}>
      <group
        scale={model.scale}
        rotation={model.rotation as [number, number, number]}
      >
        {model.modelPath === "java" ? <JavaCup /> : <GltfModel model={model} />}
      </group>
    </Float>
  );
}

/** One tech card's 3D view. Loaded on demand so three.js stays out of the initial bundle. */
export default function TechStackCanvas({
  model,
  active,
  onContextLost,
}: {
  model: TechIcon;
  active: boolean;
  /** Called with true when the browser drops this card's WebGL context, false when it comes back. */
  onContextLost?: (lost: boolean) => void;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", () => onContextLost?.(true));
        gl.domElement.addEventListener("webglcontextrestored", () => onContextLost?.(false));
      }}
    >
      <ambientLight intensity={0.4} color="#d4a853" />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <spotLight position={[10, 15, 10]} angle={0.3} penumbra={1} intensity={1.5} />
      <Environment files="/hdri/potsdamer_platz_1k.hdr" />
      <Suspense fallback={null}>
        <TechModel model={model} />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}
