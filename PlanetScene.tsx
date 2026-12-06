 "use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Html } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import planets from "@/data/planets.json";
import type { Planet } from "@/lib/types";
import { useCosmosStore } from "@/store/useCosmosStore";

function Body({ planet, index }: { planet: Planet; index: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  const selected = useCosmosStore(s => s.selected);
  const setSelected = useCosmosStore(s => s.setSelected);
  const scale = useCosmosStore(s => s.compressed);
  const speed = useCosmosStore(s => s.timeScale);
  const orbitRadius = scale ? 2.8 + index * 1.55 : 2.8 + index * 1.1;
  const radius = Math.max(.10, Math.log10(planet.radiusKm) * .075);
  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.getElapsedTime() * speed * (0.32 / Math.sqrt(index + 1));
    mesh.current.position.set(Math.cos(t) * orbitRadius, 0, Math.sin(t) * orbitRadius);
    mesh.current.rotation.y += .003 * speed;
  });
  const active = selected?.id === planet.id;
  return <group>
    <mesh rotation-x={Math.PI/2}>
      <ringGeometry args={[orbitRadius-.006, orbitRadius+.006, 160]} />
      <meshBasicMaterial color="#465274" transparent opacity={.32} side={THREE.DoubleSide} />
    </mesh>
    <mesh ref={mesh} onClick={(e) => { e.stopPropagation(); setSelected(planet); }}>
      <sphereGeometry args={[radius, 40, 40]} />
      <meshStandardMaterial color={planet.color} roughness={.82} metalness={.04} emissive={planet.color} emissiveIntensity={active ? .35 : .04} />
      {planet.id === "saturn" && <mesh rotation-x={Math.PI/2.35}>
        <ringGeometry args={[radius*1.35, radius*2.15, 80]} />
        <meshBasicMaterial color="#cdbb9c" transparent opacity={.72} side={THREE.DoubleSide} />
      </mesh>}
      <Html distanceFactor={12} position={[0, radius + .22, 0]} center>
        <div className="whitespace-nowrap text-[10px] text-slate-300 pointer-events-none">{planet.name}</div>
      </Html>
    </mesh>
  </group>;
}
function SceneContent() {
  const planetsTyped = planets as Planet[];
  const sun = useRef<THREE.Mesh>(null);
  useFrame(() => { if (sun.current) sun.current.rotation.y += .001; });
  return <>
    <ambientLight intensity={.22} />
    <pointLight position={[0,0,0]} intensity={180} distance={100} decay={1.7} color="#ffd89a" />
    <mesh ref={sun}><sphereGeometry args={[.82, 48, 48]} /><meshBasicMaterial color="#ffbd58" /></mesh>
    {planetsTyped.map((p,i) => <Body key={p.id} planet={p} index={i} />)}
    <Stars radius={100} depth={55} count={3500} factor={3} saturation={.3} fade />
    <OrbitControls makeDefault enableDamping minDistance={4} maxDistance={48} />
    <EffectComposer><Bloom intensity={1.05} luminanceThreshold={.2} mipmapBlur /></EffectComposer>
  </>;
}
export default function PlanetScene() {
  return <div className="absolute inset-0">
    <Canvas camera={{ position: [0, 17, 26], fov: 48 }} gl={{ antialias: true, powerPreference: "high-performance" }} fallback={<div className="p-8 text-white">مرورگر شما از WebGL پشتیبانی نمی‌کند؛ نمای فهرست سیارات در دسترس است.</div>}>
      <color attach="background" args={["#050711"]} />
      <Suspense fallback={null}><SceneContent /></Suspense>
    </Canvas>
  </div>;
}