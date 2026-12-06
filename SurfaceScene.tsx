 "use client";
import { Canvas } from "@react-three/fiber";
import { PointerLockControls, Sky, Stars } from "@react-three/drei";
import { Physics, RigidBody } from "@react-three/rapier";
import { useMemo } from "react";
import * as THREE from "three";
import { useCosmosStore } from "@/store/useCosmosStore";
import planets from "@/data/planets.json";
import type { Planet } from "@/lib/types";

function Terrain({ planet }: { planet: Planet }) {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(180,180,120,120);
    const pos = g.attributes.position;
    for (let i=0;i<pos.count;i++) {
      const x=pos.getX(i), y=pos.getY(i);
      const h = Math.sin(x*.09)*Math.cos(y*.07)*1.8 + Math.sin(x*.23+y*.13)*.45;
      pos.setZ(i,h);
    }
    g.computeVertexNormals(); return g;
  }, []);
  return <mesh geometry={geometry} rotation-x={-Math.PI/2} receiveShadow>
    <meshStandardMaterial color={planet.color} roughness={1} />
  </mesh>;
}
export default function SurfaceScene() {
  const selected = useCosmosStore(s => s.selected);
  const setMode = useCosmosStore(s => s.setMode);
  const planet = (selected ?? (planets as Planet[])[3]);
  const gaseous = planet.type !== "terrestrial";
  return <div className="absolute inset-0">
    <Canvas camera={{ position: [0, 2, 8], fov: 72 }} shadows>
      <ambientLight intensity={gaseous ? .8 : .55} />
      <directionalLight position={[20,30,10]} intensity={2} castShadow />
      {gaseous ? <><Sky sunPosition={[100,20,100]} /><mesh position={[0,0,-15]}><sphereGeometry args={[12,32,32]} /><meshBasicMaterial color={planet.color} /></mesh></> : <>
        <Terrain planet={planet} />
        <Sky sunPosition={[100,25,30]} turbidity={planet.id === "titan" ? 14 : 4} />
      </>}
      <Stars count={1600} />
      <Physics gravity={[0, -planet.gravity / 9.80665 * 9.81, 0]}>
        <RigidBody type="fixed" colliders="cuboid"><mesh position={[0,-.35,0]} visible={false}><boxGeometry args={[180,.7,180]} /><meshBasicMaterial /></mesh></RigidBody></Physics>
      <PointerLockControls />
    </Canvas>
    <div className="absolute bottom-5 left-5 glass rounded-2xl p-4 text-sm">
      <div className="font-bold">{planet.name} · حالت اکتشاف</div>
      <div className="text-slate-300 mt-1">WASD حرکت · کلیک برای قفل ماوس · ESC خروج</div>
      <div className="text-slate-400 mt-1">گرانش مرجع: {planet.gravity} m/s²</div>
      <button onClick={() => setMode("system")} className="mt-3 rounded-lg bg-violet-500 px-3 py-2">بازگشت به منظومه</button>
    </div>
  </div>;
}