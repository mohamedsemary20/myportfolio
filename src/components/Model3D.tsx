import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Bounds,
  Center,
  ContactShadows,
  OrbitControls,
  useGLTF,
  useProgress,
} from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

const MODEL_URL = "/models/personal-computer/scene.gltf";

// The source glTF ships PBR-SpecularGlossiness data (a legacy Sketchfab
// export) that three.js's GLTFLoader no longer decodes automatically, so
// every mesh would otherwise load flat white. Values below are read
// straight from scene.gltf's material extensions and reapplied by name
// after load; the screen also gets a small emissive tint pulled from the
// site's own accent color instead of the flat near-black source value.
const MATERIAL_LOOK: Record<
  string,
  { color: [number, number, number]; roughness: number; metalness: number; emissive?: [number, number, number]; emissiveIntensity?: number }
> = {
  gray: { color: [0.84, 0.869, 0.764], roughness: 0.81, metalness: 0.05 },
  vintage_2: { color: [0.458, 0.4, 0.281], roughness: 0.94, metalness: 0.05 },
  "white.001": { color: [0.96, 1, 0.76], roughness: 0.78, metalness: 0.05 },
  screen: {
    color: [0.02, 0.02, 0.05],
    roughness: 0.15,
    metalness: 0.2,
    emissive: [0.9, 0.18, 0.35],
    emissiveIntensity: 0.55,
  },
  black: { color: [0.03, 0.03, 0.03], roughness: 0.97, metalness: 0.1 },
  white: { color: [0.96, 1, 0.76], roughness: 0.78, metalness: 0.05 },
  gray_metallic: { color: [0.058, 0.058, 0.058], roughness: 0.6, metalness: 0.75 },
  metallic: { color: [0.4, 0.4, 0.4], roughness: 0.91, metalness: 0.7 },
  green: { color: [0.8, 0.8, 0.8], roughness: 0.82, metalness: 0.05 },
  gray_stiker: { color: [0.56, 0.56, 0.56], roughness: 0.87, metalness: 0.05 },
  vintage_1: { color: [0.326, 0.286, 0.202], roughness: 0.96, metalness: 0.05 },
};

function PersonalComputer() {
  const { scene } = useGLTF(MODEL_URL);
  const reduce = useReducedMotion();
  const group = useRef<THREE.Group>(null);

  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      const look = MATERIAL_LOOK[child.material?.name ?? ""];
      if (!look) return;
      child.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(...look.color),
        roughness: look.roughness,
        metalness: look.metalness,
        emissive: look.emissive ? new THREE.Color(...look.emissive) : undefined,
        emissiveIntensity: look.emissiveIntensity,
      });
      child.castShadow = true;
      child.receiveShadow = true;
    });
    return clone;
  }, [scene]);

  useFrame((_, delta) => {
    if (reduce || !group.current) return;
    group.current.rotation.y += delta * 0.22;
  });

  return (
    <group ref={group}>
      <primitive object={model} />
    </group>
  );
}

useGLTF.preload(MODEL_URL);

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 2]} intensity={1.4} castShadow />
      <directionalLight position={[-3, 2, -2]} intensity={0.35} color="#E62E8B" />
    </>
  );
}

function LoadingOverlay() {
  const { active, progress } = useProgress();
  if (!active) return null;
  return (
    <div className="absolute inset-0 flex items-center justify-center rounded-xl4">
      <div className="h-full w-full animate-pulse rounded-xl4 bg-gradient-to-br from-ice/[0.06] to-ice/[0.02]" />
      <p className="absolute bottom-6 text-xs text-ice/40">
        Loading 3D model, {Math.round(progress)}%
      </p>
    </div>
  );
}

export function Model3D() {
  const reduce = useReducedMotion();
  const controls = useRef<OrbitControlsImpl>(null);

  return (
    <div
      role="img"
      aria-label="Interactive 3D render of a personal computer. Drag to rotate."
      className="relative h-[420px] w-full cursor-grab overflow-hidden rounded-xl4 border border-ice/10 bg-white/[0.02] active:cursor-grabbing xl:h-[480px]"
    >
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ fov: 32, position: [0, 0.6, 5] }}
        gl={{ antialias: true }}
      >
        <SceneLights />
        <Suspense fallback={null}>
          <Bounds fit clip observe margin={1.2}>
            <Center>
              <PersonalComputer />
            </Center>
          </Bounds>
          <ContactShadows
            position={[0, -1.35, 0]}
            opacity={0.45}
            scale={9}
            blur={2.6}
            far={3}
          />
        </Suspense>
        <OrbitControls
          ref={controls}
          makeDefault
          enablePan={false}
          enableZoom={false}
          autoRotate={!reduce}
          autoRotateSpeed={0.6}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.7}
        />
      </Canvas>

      <LoadingOverlay />

      <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-ice/15 bg-charcoal/60 px-4 py-1.5 text-xs font-medium text-ice/60 backdrop-blur-sm">
        Drag to rotate
      </div>
    </div>
  );
}
