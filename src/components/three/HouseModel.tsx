"use client";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Edges, Html, Line } from "@react-three/drei";
import { pose } from "@/lib/kinematics";

export type Anim = { t: number; target: number; playing: boolean; duration: number };

export type HouseParams = {
  L: number; W: number; H: number;
  exterior: string; interior: string; floor: string;
  ghost: boolean; showDims: boolean;
  dimLabels: { L: string; W: string; H: string };
};

export const T_ = 0.085; // хавтангийн зузаан (м): 4 давхарга = 34 см эвхэгдсэн зузаан
const EDGE = "#8f98a5";
const TRIM = "#e9ecf0";

type SlabProps = {
  size: [number, number, number]; axis: "x" | "y" | "z"; outward: 1 | -1;
  outer: THREE.Material; inner: THREE.Material; position?: [number, number, number];
};
/** Хоёр давхарга: гаднах (гадна өнгө) + дотор (дотор өнгө). */
function Slab({ size, axis, outward, outer, inner, position = [0, 0, 0] }: SlabProps) {
  const i = axis === "x" ? 0 : axis === "y" ? 1 : 2;
  const half = [...size] as [number, number, number];
  half[i] = size[i] / 2;
  const off = (s: number) => { const v: [number, number, number] = [0, 0, 0]; v[i] = s * size[i] / 4; return v; };
  return (
    <group position={position}>
      <mesh position={off(outward)} material={outer} castShadow receiveShadow>
        <boxGeometry args={half} /><Edges threshold={20} color={EDGE} />
      </mesh>
      <mesh position={off(-outward)} material={inner} castShadow receiveShadow>
        <boxGeometry args={half} />
      </mesh>
    </group>
  );
}

function Hinge({ length, y = 0, alongX = false }: { length: number; y?: number; alongX?: boolean }) {
  return (
    <mesh rotation={alongX ? [0, 0, Math.PI / 2] : [Math.PI / 2, 0, 0]} position={[0, y, 0]} castShadow>
      <cylinderGeometry args={[0.04, 0.04, length + 0.02, 16]} />
      <meshStandardMaterial color="#3b4150" metalness={0.8} roughness={0.35} />
    </mesh>
  );
}

type Hole = { x: number; y: number; w: number; h: number };

function holeShape(w: number, h: number, holes: Hole[]) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.closePath();
  for (const o of holes) {
    const p = new THREE.Path();
    p.moveTo(o.x - o.w / 2, o.y - o.h / 2); p.lineTo(o.x - o.w / 2, o.y + o.h / 2);
    p.lineTo(o.x + o.w / 2, o.y + o.h / 2); p.lineTo(o.x + o.w / 2, o.y - o.h / 2); p.closePath();
    s.holes.push(p);
  }
  return s;
}

function Window({ hole, mats, bars }: { hole: Hole; mats: Mats; bars: boolean }) {
  const f = 0.045;
  const nb = 4;
  return (
    <group position={[hole.x, hole.y, 0]}>
      <mesh position={[0, hole.h / 2, 0]} material={mats.frame}><boxGeometry args={[hole.w + 0.04, f, T_ * 0.9]} /></mesh>
      <mesh position={[0, -hole.h / 2, 0]} material={mats.frame}><boxGeometry args={[hole.w + 0.04, f, T_ * 0.9]} /></mesh>
      <mesh position={[-hole.w / 2, 0, 0]} material={mats.frame}><boxGeometry args={[f, hole.h, T_ * 0.9]} /></mesh>
      <mesh position={[hole.w / 2, 0, 0]} material={mats.frame}><boxGeometry args={[f, hole.h, T_ * 0.9]} /></mesh>
      <mesh material={mats.glass}><boxGeometry args={[hole.w, hole.h, 0.01]} /></mesh>
      {bars && Array.from({ length: nb }, (_, k) => (
        <mesh key={k} position={[-hole.w / 2 + ((k + 1) * hole.w) / (nb + 1), 0, T_ * 0.42]} material={mats.frame}>
          <boxGeometry args={[0.014, hole.h, 0.014]} />
        </mesh>
      ))}
    </group>
  );
}

type Mats = {
  ext: THREE.MeshStandardMaterial; int: THREE.MeshStandardMaterial; floor: THREE.MeshStandardMaterial;
  frame: THREE.MeshStandardMaterial; glass: THREE.MeshStandardMaterial; trim: THREE.MeshStandardMaterial;
};

function EndWall({ W, H, outwardSign, holes, mats, door, bars, windows }: {
  W: number; H: number; outwardSign: 1 | -1; holes: Hole[]; mats: Mats;
  door?: Hole; bars: boolean; windows: Hole[];
}) {
  const w = W - T_;
  const geo = useMemo(() => {
    const s = holeShape(w, H, holes);
    return new THREE.ExtrudeGeometry(s, { depth: T_ / 2, bevelEnabled: false });
  }, [w, H, holes]);
  useEffect(() => () => geo.dispose(), [geo]);
  // back (outward -z): local z ∈ [0,T]; front (outward +z): local z ∈ [-T,0]  (эвхэгдсэн үед зузаан дээш)
  const zInner = outwardSign === 1 ? -T_ : T_ / 2;
  const zOuter = outwardSign === 1 ? -T_ / 2 : 0;
  return (
    <group>
      <mesh geometry={geo} material={mats.int} position={[0, 0, zInner]} castShadow receiveShadow />
      <mesh geometry={geo} material={mats.ext} position={[0, 0, zOuter]} castShadow receiveShadow>
        <Edges threshold={20} color={EDGE} />
      </mesh>
      {windows.map((h, i) => (
        <group key={i} position={[0, 0, outwardSign === 1 ? -T_ / 2 : T_ / 2]}><Window hole={h} mats={mats} bars={bars} /></group>
      ))}
      {door && (
        <group position={[door.x, door.y, outwardSign === 1 ? -T_ / 2 : T_ / 2]}>
          <mesh material={mats.ext} castShadow receiveShadow>
            <boxGeometry args={[door.w - 0.04, door.h - 0.04, T_ * 0.7]} /><Edges threshold={20} color={EDGE} />
          </mesh>
          <mesh position={[-door.w / 2 + 0.12, -0.05, T_ * 0.5]} rotation={[0, 0, Math.PI / 2]} material={mats.frame}>
            <cylinderGeometry args={[0.018, 0.018, 0.14, 12]} />
          </mesh>
        </group>
      )}
    </group>
  );
}

export default function HouseModel({ params, anim }: { params: HouseParams; anim: React.RefObject<Anim> }) {
  const { L, W, H, exterior, interior, floor, ghost } = params;
  const a = H / 2;

  const mats = useMemo<Mats>(() => ({
    ext: new THREE.MeshStandardMaterial({ color: exterior, roughness: 0.5, metalness: 0.15 }),
    int: new THREE.MeshStandardMaterial({ color: interior, roughness: 0.4, metalness: 0.55 }),
    floor: new THREE.MeshStandardMaterial({ color: floor, roughness: 0.65, metalness: 0.05 }),
    frame: new THREE.MeshStandardMaterial({ color: "#2f3542", roughness: 0.4, metalness: 0.7 }),
    glass: new THREE.MeshStandardMaterial({ color: "#a9c4da", roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.35 }),
    trim: new THREE.MeshStandardMaterial({ color: TRIM, roughness: 0.5, metalness: 0.2 }),
  }), [exterior, interior, floor]);
  useEffect(() => () => Object.values(mats).forEach((m) => m.dispose()), [mats]);

  // Дотор үзэх (зүсэлт): гадна өнгөлгөө тунгалаг
  useEffect(() => {
    const m = mats.ext; m.transparent = ghost; m.opacity = ghost ? 0.14 : 1; m.depthWrite = !ghost; m.needsUpdate = true;
  }, [ghost, mats]);

  const refs = {
    lL: useRef<THREE.Group>(null), lU: useRef<THREE.Group>(null),
    rL: useRef<THREE.Group>(null), rU: useRef<THREE.Group>(null),
    roof: useRef<THREE.Group>(null), back: useRef<THREE.Group>(null), front: useRef<THREE.Group>(null),
    dims: useRef<THREE.Group>(null),
  };

  useFrame(() => {
    const p = anim.current.t;
    const s = pose(p, Math.PI / 2);
    const sin = Math.sin(s.theta), cos = Math.cos(s.theta);
    // Шарнирын зузааны нөхөн шилжилт: эвхэгдсэн үед давхаргууд бие биенийхээ дээр (нийт 4×T = 34 см) хэвтэнэ
    if (refs.lL.current) { refs.lL.current.rotation.z = -s.theta; refs.lL.current.position.y = (T_ / 2) * sin; }
    if (refs.rL.current) { refs.rL.current.rotation.z = s.theta; refs.rL.current.position.y = (T_ / 2) * sin; }
    if (refs.lU.current) { refs.lU.current.rotation.z = 2 * s.theta; refs.lU.current.position.x = T_ * sin; }
    if (refs.rU.current) { refs.rU.current.rotation.z = -2 * s.theta; refs.rU.current.position.x = -T_ * sin; }
    if (refs.roof.current) refs.roof.current.position.y = H * cos + T_ * sin + T_ * sin * sin + T_ / 2;
    if (refs.back.current) refs.back.current.rotation.x = s.backAngle;
    if (refs.front.current) refs.front.current.rotation.x = s.frontAngle;
    if (refs.dims.current) refs.dims.current.visible = params.showDims && p > 0.97;
  });

  const winY = Math.min(2.0, H - 0.4);
  const frontHoles: Hole[] = useMemo(() => [
    { x: -W * 0.2, y: H * 0.6, w: 0.9, h: 0.7 },
    { x: W * 0.27, y: winY / 2 + 0.03, w: 0.92, h: winY },
  ], [W, H, winY]);
  const backHoles: Hole[] = useMemo(() => [{ x: 0, y: H * 0.64, w: 0.7, h: 0.5 }], [H]);

  const link = (side: -1 | 1, lowerRef: React.RefObject<THREE.Group | null>, upperRef: React.RefObject<THREE.Group | null>) => (
    <group position={[side * (W / 2), 0, 0]}>
      <group ref={lowerRef}>
        <Hinge length={L} />
        <Slab size={[T_, a, L]} axis="x" outward={side} outer={mats.ext} inner={mats.int} position={[0, a / 2, 0]} />
        <group position={[0, a, 0]} ref={upperRef}>
          <Hinge length={L} />
          <Slab size={[T_, a, L]} axis="x" outward={side} outer={mats.ext} inner={mats.int} position={[0, a / 2, 0]} />
          <group position={[0, a, 0]}><Hinge length={L} /></group>
        </group>
      </group>
    </group>
  );

  const dimY = -0.35;
  const hl = L / 2, hw = W / 2;
  const dimColor = "#262a6b";
  const Tag = ({ pos, text }: { pos: [number, number, number]; text: string }) => {
    const el = useRef<HTMLDivElement>(null);
    useFrame(() => { if (el.current) el.current.style.opacity = anim.current.t > 0.97 ? "1" : "0"; });
    return (
      <Html position={pos} center zIndexRange={[10, 0]} style={{ pointerEvents: "none" }}>
        <div ref={el} style={{ transition: "opacity .3s" }} className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#262a6b] shadow ring-1 ring-black/5 whitespace-nowrap">{text}</div>
      </Html>
    );
  };

  const rail = (x: number, y: number) => (
    <mesh position={[x, y, 0]} material={mats.frame} castShadow><boxGeometry args={[0.05, T_ * 0.9, L]} /></mesh>
  );

  return (
    <group position={[0, -H / 2, 0]}>
      {/* Суурь шалны бүтэц + үндсэн хүрээний дагуулууд */}
      <Slab size={[W + T_, T_, L]} axis="y" outward={-1} outer={mats.ext} inner={mats.floor} position={[0, -T_ / 2, 0]} />
      {rail(-(W / 2 + T_ / 2 + 0.025), -T_ / 2)}{rail(W / 2 + T_ / 2 + 0.025, -T_ / 2)}
      {link(-1, refs.lL, refs.lU)}
      {link(1, refs.rL, refs.rU)}
      {/* Дээврийн хавтан + хүрээ */}
      <group ref={refs.roof}>
        <Slab size={[W + T_, T_, L]} axis="y" outward={1} outer={mats.ext} inner={mats.int} />
        {rail(-(W / 2 + T_ / 2 + 0.025), 0)}{rail(W / 2 + T_ / 2 + 0.025, 0)}
      </group>
      {/* Арын хана (шалны шарнир, эвхсэн үед гадагш хэвтэнэ) */}
      <group ref={refs.back} position={[0, 0, -L / 2]}>
        <EndWall W={W} H={H} outwardSign={-1} holes={backHoles} windows={backHoles} bars={false} mats={mats} />
        <Hinge length={W - T_} alongX />
      </group>
      {/* Урд хана: цонх + хаалга */}
      <group ref={refs.front} position={[0, 0, L / 2]}>
        <EndWall W={W} H={H} outwardSign={1} holes={frontHoles} windows={[frontHoles[0]]} door={frontHoles[1]} bars mats={mats} />
        <Hinge length={W - T_} alongX />
      </group>

      {/* Хэмжээсийн шугам */}
      {params.showDims && <group ref={refs.dims} visible={false}>
        <Line points={[[-hw - 0.6, dimY, hl], [-hw - 0.6, dimY, -hl]]} color={dimColor} lineWidth={1.4} />
        <Tag pos={[-hw - 0.6, dimY, 0]} text={params.dimLabels.L} />
        <Line points={[[-hw, dimY, hl + 0.7], [hw, dimY, hl + 0.7]]} color={dimColor} lineWidth={1.4} />
        <Tag pos={[0, dimY, hl + 0.7]} text={params.dimLabels.W} />
        <Line points={[[-hw - 0.6, 0, hl + 0.2], [-hw - 0.6, H, hl + 0.2]]} color={dimColor} lineWidth={1.4} />
        <Tag pos={[-hw - 0.6, H / 2, hl + 0.2]} text={params.dimLabels.H} />
      </group>}
    </group>
  );
}
