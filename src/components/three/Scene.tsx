"use client";
import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { CameraControls, ContactShadows, Environment, Lightformer } from "@react-three/drei";
import type CameraControlsImpl from "camera-controls";
import HouseModel, { Anim, HouseParams } from "./HouseModel";

export type ViewMode = "orbit" | "interior" | "front" | "side" | "top";

function Driver({ anim, onProgress }: { anim: React.RefObject<Anim>; onProgress: (p: number) => void }) {
  const last = useRef(-1);
  const acc = useRef(0);
  useFrame((_, dt) => {
    const a = anim.current;
    if (a.playing) {
      const dir = Math.sign(a.target - a.t) || 1;
      a.t += (dir * Math.min(dt, 0.12)) / a.duration;
      if ((dir > 0 && a.t >= a.target) || (dir < 0 && a.t <= a.target)) { a.t = a.target; a.playing = false; onProgress(a.t); }
    }
    acc.current += dt;
    if (acc.current > 0.06 && Math.abs(a.t - last.current) > 0.002) { acc.current = 0; last.current = a.t; onProgress(a.t); }
  });
  return null;
}

function Rig({ view, params, spin, hero, controlsRef }: {
  view: ViewMode; params: HouseParams; spin: boolean; hero: boolean;
  controlsRef: React.RefObject<CameraControlsImpl | null>;
}) {
  const { L, W, H } = params;
  const idle = useRef(0);
  const first = useRef(true);
  const aspect = useThree((s) => s.size.width / s.size.height);
  useEffect(() => {
    const c = controlsRef.current; if (!c) return;
    const R = Math.max(L + H, W * 1.6, H * 2) * (hero ? 1.2 : 1.35) * Math.max(1, 1.5 / aspect);
    const smooth = !first.current; first.current = false;
    c.minDistance = view === "interior" ? 0.05 : 2.5;
    c.maxDistance = view === "interior" ? 6 : 26;
    c.maxPolarAngle = view === "interior" ? Math.PI : Math.PI / 2 - 0.02;
    if (view === "orbit") c.setLookAt(R * 0.95, R * 0.5, R * 1.05, 0, hero ? -0.3 : -1.0, 0, smooth);
    else if (view === "interior") c.setLookAt(0.4, -0.2, L / 2 - 0.6, 0, 0, -L / 2, smooth);
    else if (view === "front") c.setLookAt(0, 0, R * 1.5, 0, 0, 0, smooth);
    else if (view === "side") c.setLookAt(R * 1.5, 0, 0, 0, 0, 0, smooth);
    else c.setLookAt(0.001, R * 1.5, 0.001, 0, 0, 0, smooth);
  }, [view, L, W, H, controlsRef, aspect, hero]);

  useFrame((_, dt) => {
    const c = controlsRef.current; if (!c) return;
    if (spin) c.rotate(dt * 0.9, 0, false);
    else if (hero && view === "orbit") { idle.current += dt; if (idle.current > 0) c.rotate(dt * 0.12, 0, false); }
  });
  return (
    <CameraControls ref={controlsRef} makeDefault smoothTime={0.25} draggingSmoothTime={0.12}
      onStart={() => { idle.current = -4; }} dollyToCursor={false} />
  );
}

export default function Scene({
  params, anim, view, spin, hero = false, active, onProgress, onReady, dprMax = 2,
}: {
  params: HouseParams; anim: React.RefObject<Anim>; view: ViewMode; spin: boolean; hero?: boolean;
  active: boolean; onProgress: (p: number) => void; onReady?: () => void; dprMax?: number;
}) {
  const controlsRef = useRef<CameraControlsImpl | null>(null);
  const R = Math.max(params.L + params.H, params.W * 1.6, params.H * 2) * (hero ? 1.2 : 1.35);

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, dprMax]} shadows
      camera={{ fov: 32, near: 0.05, far: 120, position: [R * 0.95, R * 0.5, R * 1.05] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={() => onReady?.()}
      aria-label="EASY HOUSE гурван хэмжээст загвар"
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[6, 10, 7]} intensity={2.2} castShadow
        shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} shadow-normalBias={0.03}
        shadow-camera-left={-9} shadow-camera-right={9} shadow-camera-top={9} shadow-camera-bottom={-9} shadow-camera-near={1} shadow-camera-far={30} />
      <Environment resolution={256} frames={1} environmentIntensity={0.9}>
        <color attach="background" args={["#dfe4ea"]} />
        <Lightformer form="rect" intensity={2.5} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[14, 14, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.6} position={[-8, 3, 2]} rotation-y={Math.PI / 2} scale={[10, 5, 1]} color="#e8f0ff" />
        <Lightformer form="rect" intensity={1.2} position={[8, 2, -3]} rotation-y={-Math.PI / 2} scale={[10, 5, 1]} color="#fff4ec" />
        <Lightformer form="rect" intensity={0.8} position={[0, 2, 9]} scale={[14, 4, 1]} color="#ffffff" />
      </Environment>
      <HouseModel params={params} anim={anim} />
      <mesh rotation-x={-Math.PI / 2} position={[0, -params.H / 2 - 0.09, 0]} receiveShadow>
        <circleGeometry args={[40, 64]} />
        <shadowMaterial opacity={0.18} />
      </mesh>
      <ContactShadows position={[0, -params.H / 2 - 0.085, 0]} opacity={0.45} scale={Math.max(params.L, 10) * 1.6} blur={2.6} far={3} resolution={512} />
      <Driver anim={anim} onProgress={onProgress} />
      <Rig view={view} params={params} spin={spin} hero={hero} controlsRef={controlsRef} />
    </Canvas>
  );
}
