// Part 09 — Trost: The Colossal Titan Returns (stickman-3D, Part 01 style).
// Standalone composition (new files only; engine/originals untouched).
// Voiceover (87.07s, user-supplied) is the master clock. Segment times measured
// from actual VO silences (see PROJECT_MEMORY/ASSET_REGISTER.md).
import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';

export const FPS = 30;
export const DUR = 2613; // ceil(87.07*30)

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const ease = (t: number) => { t = clamp01(t); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
function rng(seed: number) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

// ---------- procedural textures (brick / tile / pale stone) ----------
function canvasTex(draw: (g: CanvasRenderingContext2D, S: number) => void, rx: number, ry: number) {
  if (typeof document === 'undefined') return null as unknown as THREE.Texture;
  const S = 256; const c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d')!; draw(g, S);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 2; return t;
}
const brickTexCache: Record<string, THREE.Texture> = {};
function brickTex(key: string, base: string, mortar: string, rx: number, ry: number) {
  if (brickTexCache[key]) return brickTexCache[key];
  const t = canvasTex((g, S) => {
    const r = rng(7); g.fillStyle = mortar; g.fillRect(0, 0, S, S);
    const bh = 16, bw = 52;
    for (let y = 0; y < S / bh; y++) for (let x = -1; x < S / bw + 1; x++) {
      const off = (y % 2) * bw / 2; const v = 0.9 + r() * 0.18;
      g.fillStyle = shade(base, v); g.fillRect(x * bw + off + 1.5, y * bh + 1.5, bw - 3, bh - 3);
      g.fillStyle = 'rgba(0,0,0,0.08)'; g.fillRect(x * bw + off + 1.5, y * bh + bh - 5, bw - 3, 3);
    }
  }, rx, ry);
  brickTexCache[key] = t; return t;
}
function tileTex() {
  if (brickTexCache.tile) return brickTexCache.tile;
  const t = canvasTex((g, S) => {
    const r = rng(11); const n = 4, s = S / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      g.fillStyle = shade('#c9a87c', 0.92 + r() * 0.14); g.fillRect(x * s, y * s, s, s);
      g.fillStyle = 'rgba(255,255,255,0.06)'; g.fillRect(x * s + 3, y * s + 3, s - 6, 6);
    }
    g.strokeStyle = '#a8875f'; g.lineWidth = 4;
    for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, S); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(S, i * s); g.stroke(); }
  }, 10, 10);
  brickTexCache.tile = t; return t;
}
function shade(hex: string, f: number) {
  const n = parseInt(hex.slice(1), 16); let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  r = Math.min(255, Math.round(r * f)); g = Math.min(255, Math.round(g * f)); b = Math.min(255, Math.round(b * f));
  return `rgb(${r},${g},${b})`;
}

// ---------- segments (measured from VO silences) ----------
type Seg = {start: number; end: number; scene: string; text: string;
  camFrom: [number, number, number]; camTo: [number, number, number];
  lookFrom: [number, number, number]; lookTo: [number, number, number];};
const SEGS: Seg[] = [
  {start: 0.0, end: 4.98, scene: 'walk', text: 'من بعد ما اختار كل واحد الطريق ديالو، بدا فصل جديد فحياة المجندين… ولكن ما كانوش عارفين أن أول اختبار حقيقي غادي يجيهم بسرعة.',
    camFrom: [0, 2.0, 9.5], camTo: [0.4, 2.1, 10.5], lookFrom: [0, 1.2, -2], lookTo: [0, 1.4, -6]},
  {start: 4.98, end: 10.10, scene: 'trost', text: 'إيرين وميكاسا وأرمين وباقي رفاقهم وصلو لمدينة تروست، وهي واحدة من المدن اللي كتحميها السور روز. تما، كان عليهم يبداو حياتهم كجنود، ويتعلمو كيفاش يحميو الناس من أي خطر يقدر يهدد المدينة.',
    camFrom: [-8, 4.4, 16.5], camTo: [-5.5, 3.9, 14], lookFrom: [1, 3.0, -14], lookTo: [0, 3.2, -14]},
  {start: 10.10, end: 16.70, scene: 'calm', text: 'النهار بدا عادي… الجنود كيتحركو فالمدينة، وكل واحد كيتسنى التعليمات ديالو. إيرين كان متحمس، وحاس براسو أخيراً قرب يحقق الحلم ديالو. ولكن فجأة…',
    camFrom: [-4.6, 1.7, 5.6], camTo: [-3.4, 1.8, 4.6], lookFrom: [-0.6, 1.1, -2], lookTo: [-1.2, 1.15, -2]},
  {start: 16.70, end: 23.39, scene: 'titan', text: 'السماء تبدلات، والناس بداو كيشوفو لجهة السور. عملاق ضخم ظهر من وراه… نفس العملاق اللي كان سبب ففتح باب شينغانشينا قبل خمس سنين!',
    camFrom: [0, 1.7, 10.5], camTo: [0.3, 2.5, 8], lookFrom: [0, 5.2, -16], lookTo: [0, 7.2, -16]},
  {start: 23.39, end: 32.97, scene: 'gate', text: 'ما عطاش حتى فرصة للجنود باش يستوعبو شنو واقع. بضربة قوية، هاجم الباب الخارجي ديال تروست، وخلّى الطريق مفتوح قدّام العمالقة باش يدخلو للمدينة.',
    camFrom: [-6.5, 2.6, 2], camTo: [-5, 2.4, 0.5], lookFrom: [0, 2.6, -17], lookTo: [0.4, 2.4, -17]},
  {start: 32.97, end: 43.27, scene: 'alarm', text: 'فثواني، تبدل كلشي. الإنذار تعلّق، والناس بداو كيقلبو على طريق النجاة، والجنود تلقاو راسهم وسط أول مواجهة حقيقية ليهم.',
    camFrom: [4.8, 1.9, 6.5], camTo: [4.0, 2.0, 5.0], lookFrom: [-1, 1.2, -4], lookTo: [-0.5, 1.3, -6]},
  {start: 43.27, end: 52.48, scene: 'eren', text: 'إيرين ما بقاش كيشوف غير حلم الخروج من الأسوار… دابا الخطر ولى قدامو، والناس اللي باغي يحميهم محتاجين ليه.',
    camFrom: [0.2, 1.55, 3.4], camTo: [0.1, 1.5, 2.5], lookFrom: [0, 1.25, -1], lookTo: [0, 1.3, -1]},
  {start: 52.48, end: 68.14, scene: 'react', text: 'ميكاسا حاولات تبقى مركزة، وأرمين كان عارف أن هاد اللحظة غادي تبدل حياتهم كاملين. أما إيرين، فكان مصمم ما يتراجعش.',
    camFrom: [-3.4, 1.65, 4.6], camTo: [3.0, 1.6, 4.2], lookFrom: [-1.4, 1.15, -1], lookTo: [1.4, 1.15, -1]},
  {start: 68.14, end: 83.12, scene: 'cliff', text: 'ولكن هاد العملاق الضخم… علاش رجع من جديد؟ وواش يقدرو المجندين يوقفو الهجوم قبل ما تضيع تروست؟',
    camFrom: [-9, 4.4, 15], camTo: [-7, 4.0, 13], lookFrom: [0, 3.4, -16], lookTo: [0, 3.8, -16]},
  {start: 83.12, end: 87.07, scene: 'final', text: 'المواجهة الحقيقية بدات دابا… يتبع فالجزء العاشر.',
    camFrom: [0, 1.8, 8.5], camTo: [0, 1.9, 9.5], lookFrom: [0, 1.6, -10], lookTo: [0, 1.8, -14]},
];
const segAt = (t: number) => SEGS.find((s) => t >= s.start && t < s.end) ?? SEGS[SEGS.length - 1];

// caption chunks: ~6 words each, timed proportionally by word count in segment
type Chunk = {text: string; start: number; end: number};
const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  for (const s of SEGS) {
    const words = s.text.split(/\s+/).filter(Boolean);
    const groups: string[] = [];
    for (let i = 0; i < words.length; i += 5) groups.push(words.slice(i, i + 5).join(' '));
    const a = s.start + 0.15, b = Math.max(s.start + 0.4, s.end - 0.25), span = b - a;
    let wDone = 0;
    groups.forEach((gText, gi) => {
      const wc = gText.split(/\s+/).length;
      const st = a + span * (wDone / words.length);
      wDone += wc;
      const en = gi === groups.length - 1 ? b : a + span * (wDone / words.length);
      out.push({text: gText, start: st, end: en});
    });
  }
  return out;
})();

// ---------- set pieces ----------
const Ground: React.FC = () => {
  const t = tileTex();
  return (<mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -8]} receiveShadow>
    <planeGeometry args={[70, 60]} /><meshStandardMaterial map={t} roughness={0.95} /></mesh>);
};
const Wall: React.FC<{h?: number; pale?: string}> = ({h = 13, pale = '#cbb59a'}) => {
  const t = brickTex('wall' + pale, pale, '#9a8468', 14, 3);
  const n = 16;
  return (<group position={[0, 0, -18]}>
    <mesh position={[0, h / 2, 0]} castShadow receiveShadow><boxGeometry args={[56, h, 2.2]} />
      <meshStandardMaterial map={t} roughness={0.95} /></mesh>
    {Array.from({length: n}).map((_, i) => (
      <mesh key={i} position={[-26 + i * (52 / (n - 1)), h + 0.55, 0]} castShadow>
        <boxGeometry args={[1.5, 1.1, 2.2]} /><meshStandardMaterial color={pale} roughness={0.95} /></mesh>))}
  </group>);
};
const House: React.FC<{p: [number, number, number]; s?: number; roof?: string; wall?: string}> = ({p, s = 1, roof = '#b8493a', wall = '#d9b98c'}) => (
  <group position={p} scale={s}>
    <mesh position={[0, 1.25, 0]} castShadow receiveShadow><boxGeometry args={[2.6, 2.5, 2.4]} />
      <meshStandardMaterial map={brickTex('house' + wall, wall, '#a68d64', 2, 1)} roughness={0.95} /></mesh>
    <mesh position={[0, 3.15, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
      <coneGeometry args={[2.35, 1.5, 4]} /><meshStandardMaterial color={roof} roughness={0.9} /></mesh>
    <mesh position={[0, 0.85, 1.22]}><planeGeometry args={[0.55, 0.55]} /><meshStandardMaterial color="#2c3540" roughness={0.6} /></mesh>
    <mesh position={[0.75, 0.95, 1.22]}><planeGeometry args={[0.55, 0.55]} /><meshStandardMaterial color="#2c3540" roughness={0.6} /></mesh>
    <mesh position={[-0.6, 0.5, 1.22]}><boxGeometry args={[0.62, 1.0, 0.06]} /><meshStandardMaterial color="#6b4630" roughness={0.9} /></mesh>
  </group>
);
const Gate: React.FC<{breach: number}> = ({breach}) => {
  const t = brickTex('gate', '#c8a171', '#96754e', 3, 2);
  const bk = ease(breach);
  return (<group position={[0, 0, -16.55]}>
    <mesh position={[0, 2.8, -0.08]}><planeGeometry args={[5.3, 5.6]} /><meshBasicMaterial color="#17100b" /></mesh>
    {[-3.4, 3.4].map((x, i) => (<group key={i}>
      <mesh position={[x, 3.4, 0]} castShadow><boxGeometry args={[1.6, 6.8, 1.8]} /><meshStandardMaterial map={t} roughness={0.95} /></mesh>
      <mesh position={[x, 7.15, 0]}><boxGeometry args={[2.0, 0.7, 2.1]} /><meshStandardMaterial color="#bfa07c" /></mesh>
    </group>))}
    <mesh position={[0, 6.9, 0.2]} castShadow><boxGeometry args={[8.4, 1.1, 1.9]} /><meshStandardMaterial map={t} roughness={0.95} /></mesh>
    {/* sign board (no 3D text; captions carry story text) */}
    <mesh position={[0, 5.9, 0.95]}><boxGeometry args={[3.4, 0.85, 0.12]} /><meshStandardMaterial color="#f3ead2" roughness={0.8} /></mesh>
    {/* doors on hinges */}
    <group position={[-2.6, 0, 0.1]} rotation={[0, -bk * 1.85, bk * 0.10]}>
      <mesh position={[1.3, 2.7, 0]} castShadow><boxGeometry args={[2.6, 5.4, 0.28]} /><meshStandardMaterial color="#7a3b2e" roughness={0.9} /></mesh>
      {[0.9, 2.7, 4.5].map((y, i) => <mesh key={i} position={[1.3, y, 0.17]}><boxGeometry args={[2.6, 0.22, 0.06]} /><meshStandardMaterial color="#4e2a20" /></mesh>)}
    </group>
    <group position={[2.6, 0, 0.1]} rotation={[0, bk * 1.15, -bk * 0.16]}>
      <mesh position={[-1.3, 2.7, 0]} castShadow><boxGeometry args={[2.6, 5.4, 0.28]} /><meshStandardMaterial color="#8a4433" roughness={0.9} /></mesh>
      {[0.9, 2.7, 4.5].map((y, i) => <mesh key={i} position={[-1.3, y, 0.17]}><boxGeometry args={[2.6, 0.22, 0.06]} /><meshStandardMaterial color="#4e2a20" /></mesh>)}
    </group>
  </group>);
};
const Clouds: React.FC<{dark: number; t: number}> = ({dark, t}) => {
  const col = dark > 0.5 ? '#8d99a8' : '#ffffff';
  return (<group>
    {[[-14, 13, -30, 5], [2, 15, -34, 7], [16, 12.5, -28, 4.5], [-4, 16, -38, 8]].map(([x, y, z, s], i) => (
      <group key={i} position={[x + Math.sin(t * 0.05 + i) * 1.2, y, z]}>
        {[0, 1, 2].map((j) => (<mesh key={j} position={[j * s * 0.55 - s * 0.55, (j % 2) * 0.5, 0]} scale={[s, s * 0.32, s * 0.4]}>
          <sphereGeometry args={[1, 18, 12]} /><meshStandardMaterial color={col} roughness={1} transparent opacity={0.92} /></mesh>))}
      </group>))}
  </group>);
};
const Titan: React.FC<{rise: number; t: number}> = ({rise, t}) => {
  const y = lerp(-5.2, 1.7, ease(rise));
  const steam = useMemo(() => { const r = rng(99); return Array.from({length: 16}).map((_, i) => ({a: (i / 16) * Math.PI * 2 + r() * 0.3, d: 2.4 + r() * 2.2, s: 0.8 + r() * 1.4, ph: r() * 6.28})); }, []);
  return (<group position={[0, y, -21.5]}>
    {/* shoulders / torso behind wall */}
    <mesh position={[0, 8.2, 0]} scale={[1, 1.25, 0.62]} castShadow><sphereGeometry args={[4.6, 24, 18]} />
      <meshStandardMaterial color="#bd8f6b" roughness={0.95} /></mesh>
    {/* head */}
    <group position={[0, 14.3 + Math.sin(t * 0.4) * 0.12, 0.4]} rotation={[0.06 + Math.sin(t * 0.3) * 0.02, 0, 0]}>
      <mesh scale={[0.82, 1.05, 0.88]} castShadow><sphereGeometry args={[3.1, 28, 22]} />
        <meshStandardMaterial color="#c99c74" roughness={0.95} /></mesh>
      {/* eye sockets (non-graphic flat dark) */}
      {[-1.05, 1.05].map((x, i) => (<mesh key={i} position={[x, 0.55, 2.45]} scale={[1, 0.62, 0.35]}>
        <sphereGeometry args={[0.62, 16, 12]} /><meshStandardMaterial color="#3a2c22" roughness={1} /></mesh>))}
      {[-1.05, 1.05].map((x, i) => (<mesh key={'r' + i} position={[x, 0.6, 2.72]}>
        <sphereGeometry args={[0.16, 10, 8]} /><meshBasicMaterial color="#ffb267" /></mesh>))}
      {/* mouth line + teeth strip (stylized, no gore) */}
      <mesh position={[0, -1.55, 2.35]} rotation={[0.25, 0, 0]}><boxGeometry args={[2.2, 0.38, 0.3]} /><meshStandardMaterial color="#cdb694" roughness={0.9} /></mesh>
      <mesh position={[0, -1.32, 2.42]}><boxGeometry args={[2.5, 0.1, 0.34]} /><meshStandardMaterial color="#5a4632" /></mesh>
      {/* brow ridge */}
      <mesh position={[0, 1.25, 2.3]} rotation={[0.3, 0, 0]} scale={[1.5, 0.35, 0.4]}><sphereGeometry args={[1, 16, 10]} /><meshStandardMaterial color="#b0825a" roughness={1} /></mesh>
    </group>
    {/* steam around neck/shoulders */}
    {steam.map((p, i) => {
      const cyc = ((t * 0.25 + p.ph) % 2.2) / 2.2;
      return (<mesh key={i} position={[Math.cos(p.a) * p.d, 10.5 + cyc * 3.2, Math.sin(p.a) * p.d * 0.5 + 1.2]}>
        <sphereGeometry args={[p.s * (0.7 + cyc), 12, 10]} />
        <meshStandardMaterial color="#eef2f5" transparent opacity={0.32 * (1 - cyc)} depthWrite={false} roughness={1} /></mesh>);
    })}
  </group>);
};
const Dust: React.FC<{prog: number}> = ({prog}) => {
  const parts = useMemo(() => { const r = rng(42); return Array.from({length: 42}).map(() => ({x: (r() - 0.5) * 9, y: 0.4 + r() * 5.5, z: -2 + r() * 3, s: 0.7 + r() * 1.8, sp: 0.7 + r() * 0.7})); }, []);
  if (prog <= 0) return null;
  return (<group position={[0, 0, -16.4]}>
    {parts.map((p, i) => {
      const e = ease(clamp01(prog * p.sp));
      return (<mesh key={i} position={[p.x * (0.45 + e * 0.7), p.y * (0.55 + e * 0.6), p.z + e * 1.6]}>
        <sphereGeometry args={[p.s * (0.32 + e * 0.55), 12, 10]} />
        <meshStandardMaterial color="#cbb59c" transparent opacity={0.27 * (1 - e * 0.45)} depthWrite={false} roughness={1} /></mesh>);
    })}
    {/* falling debris blocks */}
    {Array.from({length: 7}).map((_, i) => {
      const e = clamp01(prog * 1.4 - i * 0.08);
      return (<mesh key={'d' + i} position={[-2.6 + i * 0.9, lerp(5.2, 0.35, ease(e)), -15 + (i % 3) * 0.7]} rotation={[e * 3 + i, e * 2, 0]}>
        <boxGeometry args={[0.55, 0.4, 0.45]} /><meshStandardMaterial color="#b08a5e" roughness={1} /></mesh>);
    })}
  </group>);
};

// ---------- stickman character (Part 01 proportions) ----------
type PersonProps = {
  p: [number, number, number]; ry?: number; s?: number;
  hair?: string; top?: string; pants?: string; scarf?: boolean; longHair?: boolean;
  walk?: number; // phase speed, 0 = idle
  armR?: 'down' | 'fist' | 'cross' | 'chin' | 'point' | 'wave';
  armL?: 'down' | 'cross' | 'fist';
  headTilt?: number; headUp?: number; expr?: 'o' | 'flat' | 'determined';
};
const Person: React.FC<PersonProps> = ({p, ry = 0, s = 1, hair = '#3a2a1e', top = '#7a5a36', pants = '#e8e2d2',
  scarf = false, longHair = false, walk = 0, armR = 'down', armL = 'down', headTilt = 0, headUp = 0, expr = 'flat'}) => {
  const ph = walk;
  const sw = walk ? Math.sin(ph) : 0;
  const legR = walk ? sw * 0.55 : 0.04, legL = walk ? -sw * 0.55 : -0.04;
  const armSwing = walk ? sw * 0.45 : 0;
  const rotFor = (a: string, side: 1 | -1): [number, number] => {
    switch (a) {
      case 'fist': return [-2.55, side * 0.15];
      case 'cross': return [-0.55, side * -0.85];
      case 'chin': return [-1.15, side * -0.35];
      case 'point': return [-1.45, side * 0.08];
      case 'wave': return [-2.3, side * 0.5];
      default: return [armSwing * (side > 0 ? -1 : 1), side * 0.07];
    }
  };
  const [rrx, rrz] = rotFor(armR, 1); const [lrx, lrz] = rotFor(armL, -1);
  const breathe = walk ? 0 : Math.sin(ph * 0.6) * 0.008;
  return (<group position={p} rotation={[0, ry, 0]} scale={s}>
    {/* contact shadow */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
      <circleGeometry args={[0.42, 20]} /><meshBasicMaterial color="#1a1208" transparent opacity={0.28} depthWrite={false} /></mesh>
    {/* legs (pivot at hip y=0.62) */}
    {([legR, legL] as number[]).map((lr, i) => (
      <group key={i} position={[i === 0 ? 0.11 : -0.11, 0.62, 0]} rotation={[lr, 0, 0]}>
        <mesh position={[0, -0.28, 0]} castShadow><cylinderGeometry args={[0.045, 0.04, 0.56, 8]} /><meshStandardMaterial color="#2e2119" roughness={0.9} /></mesh>
        <mesh position={[0, -0.58, 0.07]}><boxGeometry args={[0.13, 0.07, 0.24]} /><meshStandardMaterial color="#6b4a2e" roughness={0.9} /></mesh>
      </group>))}
    {/* torso: cadet jacket (rounded capsule, flattened) */}
    <mesh position={[0, 0.92 + breathe, 0]} scale={[1, 1, 0.72]} castShadow>
      <capsuleGeometry args={[0.21, 0.34, 6, 14]} /><meshStandardMaterial color={top} roughness={0.85} /></mesh>
    {/* pants skirt of jacket */}
    <mesh position={[0, 0.66, 0]}><cylinderGeometry args={[0.2, 0.23, 0.16, 14]} /><meshStandardMaterial color={pants} roughness={0.9} /></mesh>
    {/* arms (pivot shoulder y=1.12) */}
    <group position={[0.24, 1.12, 0]} rotation={[rrx, 0, rrz]}>
      <mesh position={[0, -0.24, 0]} castShadow><cylinderGeometry args={[0.04, 0.035, 0.48, 8]} /><meshStandardMaterial color="#2e2119" roughness={0.9} /></mesh>
      <mesh position={[0, -0.5, 0]}><sphereGeometry args={[0.065, 10, 8]} /><meshStandardMaterial color="#2e2119" /></mesh>
    </group>
    <group position={[-0.24, 1.12, 0]} rotation={[lrx, 0, lrz]}>
      <mesh position={[0, -0.24, 0]} castShadow><cylinderGeometry args={[0.04, 0.035, 0.48, 8]} /><meshStandardMaterial color="#2e2119" roughness={0.9} /></mesh>
      <mesh position={[0, -0.5, 0]}><sphereGeometry args={[0.065, 10, 8]} /><meshStandardMaterial color="#2e2119" /></mesh>
    </group>
    {/* head */}
    <group position={[0, 1.44, 0]} rotation={[-headUp, 0, headTilt]}>
      <mesh castShadow><sphereGeometry args={[0.27, 24, 18]} /><meshStandardMaterial color="#f6f1e6" roughness={0.55} /></mesh>
      {/* hair cap */}
      <mesh position={[0, 0.055, -0.035]} scale={[1.02, 0.82, 1.02]} rotation={[longHair ? 0.35 : 0.12, 0, 0]}>
        <sphereGeometry args={[0.282, 24, 18, 0, Math.PI * 2, 0, longHair ? 1.9 : 1.35]} />
        <meshStandardMaterial color={hair} roughness={0.85} /></mesh>
      {longHair && (<mesh position={[0, -0.1, -0.17]} scale={[0.92, 0.95, 0.38]}><sphereGeometry args={[0.27, 18, 14]} /><meshStandardMaterial color={hair} roughness={0.9} /></mesh>)}
      {/* eyes */}
      {[-0.1, 0.1].map((x, i) => (<mesh key={i} position={[x, 0.01, 0.245]}>
        <sphereGeometry args={[0.032, 10, 8]} /><meshBasicMaterial color="#241a12" /></mesh>))}
      {/* brows */}
      {[-0.1, 0.1].map((x, i) => (<mesh key={'b' + i} position={[x, 0.1, 0.25]} rotation={[0, 0, expr === 'determined' ? (i === 0 ? -0.5 : 0.5) : 0]}>
        <boxGeometry args={[0.11, 0.028, 0.02]} /><meshBasicMaterial color={hair} /></mesh>))}
      {/* mouth */}
      {expr === 'o'
        ? (<mesh position={[0, -0.13, 0.25]}><sphereGeometry args={[0.045, 10, 8]} /><meshBasicMaterial color="#7a2e2e" /></mesh>)
        : (<mesh position={[0, -0.14, 0.255]} rotation={[0, 0, expr === 'determined' ? 0 : 0.0]}>
            <boxGeometry args={[expr === 'determined' ? 0.09 : 0.13, 0.025, 0.02]} /><meshBasicMaterial color="#7a4530" /></mesh>)}
      {scarf && (<>
        <mesh position={[0, -0.3, 0.02]} rotation={[Math.PI / 2.3, 0, 0]}><torusGeometry args={[0.19, 0.055, 8, 18]} /><meshStandardMaterial color="#a83226" roughness={0.9} /></mesh>
        <mesh position={[0.14, -0.48, 0.16]} rotation={[0.15, 0, -0.12]}><boxGeometry args={[0.13, 0.34, 0.04]} /><meshStandardMaterial color="#a83226" roughness={0.9} /></mesh>
      </>)}
    </group>
    {scarf && (<group position={[0, 1.14, 0]}><mesh rotation={[Math.PI / 2.2, 0, 0]}><torusGeometry args={[0.2, 0.05, 8, 18]} /><meshStandardMaterial color="#a83226" roughness={0.9} /></mesh></group>)}
  </group>);
};

// cadet presets
const Eren = (props: Partial<PersonProps>) => <Person hair="#4a3520" top="#6e5636" pants="#ddd3b8" {...props} />;
const Mikasa = (props: Partial<PersonProps>) => <Person hair="#241d18" top="#6e5636" pants="#ddd3b8" scarf longHair {...props} />;
const Armin = (props: Partial<PersonProps>) => <Person hair="#d9b96a" top="#6e5636" pants="#ddd3b8" s={0.94} {...props} />;
const Jean = (props: Partial<PersonProps>) => <Person hair="#6b4a2a" top="#6e5636" pants="#ddd3b8" {...props} />;
const Townsperson = (props: Partial<PersonProps>) => <Person top="#8a7a5c" pants="#7a6a50" hair="#3a2c1e" {...props} />;

const CamRig: React.FC<{pos: [number, number, number]; look: [number, number, number]}> = ({pos, look}) => {
  const {camera} = useThree();
  camera.position.set(pos[0], pos[1], pos[2]);
  camera.lookAt(look[0], look[1], look[2]);
  return null;
};

// ---------- scenes ----------
const SceneWalk: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const z = lerp(3.5, -4.5, ease(lt / 5));
  const ph = t * 7;
  return (<group>
    <Wall h={11} />
    <Gate breach={0} />
    <House p={[-9, 0, -12]} /><House p={[10, 0, -13]} s={1.15} />
    {[[0, 0], [-1.3, 0.7], [1.3, 0.8], [-0.7, 1.8], [0.8, 2.0]].map(([x, zo], i) => {
      const C = i === 0 ? Eren : i === 1 ? Mikasa : i === 2 ? Armin : i === 3 ? Jean : Townsperson;
      return <C key={i} p={[x, 0, z - zo]} ry={Math.PI} walk={ph + i * 1.3} />; // backs to camera, walking to Trost
    })}
  </group>);
};
const SceneTrost: React.FC<{t: number; lt: number}> = ({t}) => (
  <group>
    <Wall h={13} /><Gate breach={0} />
    <House p={[-10, 0, -11]} s={1.2} /><House p={[-6.5, 0, -8]} s={0.9} roof="#9c4636" />
    <House p={[8, 0, -10]} s={1.25} /><House p={[12, 0, -13]} s={1.0} roof="#a8543c" />
    <House p={[-13, 0, -6]} s={0.85} wall="#c9a878" /><House p={[6, 0, -5]} s={0.8} wall="#d3af83" />
    {/* tiny distant townsfolk/cadets in plaza */}
    {[[-3, -6], [2.5, -7], [5, -4], [-6, -3.5], [0.5, -3]].map(([x, z], i) => (
      <Townsperson key={i} p={[x, 0, z]} ry={i % 2 ? 2.6 : 0.6} walk={t * 6 + i * 2} s={0.92} />))}
    <Eren p={[-1.6, 0, -1.5]} ry={2.9} walk={t * 7} />
    <Mikasa p={[-0.4, 0, -1.2]} ry={3.0} walk={t * 7 + 0.8} />
    <Armin p={[0.7, 0, -1.4]} ry={2.8} walk={t * 7 + 1.6} />
  </group>
);
const SceneCalm: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const excite = clamp01((lt - 3.2) / 0.8); // Eren raises fist ~13.3s global
  return (<group>
    <Wall h={13} /><Gate breach={0} />
    <House p={[-8, 0, -9]} s={1.1} /><House p={[8.5, 0, -10]} s={1.15} />
    <Townsperson p={[-4.5, 0, -5]} ry={0.9} walk={t * 6} />
    <Townsperson p={[4.2, 0, -6]} ry={-1.2} walk={t * 6 + 2} />
    <Jean p={[2.2, 0, -2.5]} ry={2.7} walk={t * 6.5} />
    <Eren p={[-1.2, 0, -2]} ry={0.25} armR={excite > 0.5 ? 'fist' : 'down'} expr={excite > 0.5 ? 'determined' : 'flat'} headUp={0.08} />
    <Mikasa p={[0, 0, -2.2]} ry={0.1} armR="down" expr="flat" />
    <Armin p={[1.15, 0, -2.1]} ry={-0.15} armR="chin" expr="flat" />
    {/* calm townsfolk passing behind */}
    <Townsperson p={[-2.5 + Math.sin(t * 0.7) * 0.4, 0, -4.2]} ry={1.4} walk={t * 6 + 4} s={0.9} />
  </group>);
};
const SceneTitan: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const rise = clamp01((lt - 0.7) / 2.8);
  const dark = clamp01(lt / 5);
  return (<group>
    <Wall h={11} /><Gate breach={0} />
    <House p={[-9, 0, -8]} s={1.05} /><House p={[9.5, 0, -9]} s={1.1} />
    <Titan rise={rise} t={t} />
    {/* small cadets in foreground looking up */}
    <Eren p={[-1.1, 0, 0.5]} ry={Math.PI} headUp={0.5} expr="o" />
    <Mikasa p={[0.1, 0, 0.2]} ry={Math.PI} headUp={0.48} expr="flat" />
    <Armin p={[1.2, 0, 0.6]} ry={Math.PI} headUp={0.52} expr="o" />
    <Townsperson p={[-2.6, 0, -1]} ry={Math.PI} headUp={0.45} expr="o" s={0.95} />
    <Townsperson p={[2.8, 0, -0.6]} ry={Math.PI} headUp={0.45} expr="o" s={0.92} />
  </group>);
};
const SceneGate: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const breach = clamp01((lt - 1.3) / 3.2);
  return (<group>
    <Wall h={12} /><Gate breach={breach} />
    <House p={[-10, 0, -9]} s={1.1} /><House p={[10.5, 0, -10]} s={1.15} />
    <Dust prog={breach} />
    {/* distant soldiers silhouettes at gate sides */}
    {[[-4.6, -13], [4.8, -13.5], [-5.4, -10]].map(([x, z], i) => (
      <Townsperson key={i} p={[x, 0, z]} ry={Math.PI} s={1.02} headUp={0.3} />))}
    <Eren p={[-2.2, 0, -6]} ry={Math.PI + 0.3} headUp={0.32} expr="determined" armR="fist" />
    <Mikasa p={[0.4, 0, -6.4]} ry={Math.PI} headUp={0.3} />
    <Armin p={[2.4, 0, -6]} ry={Math.PI - 0.25} headUp={0.34} expr="o" />
  </group>);
};
const SceneAlarm: React.FC<{t: number; lt: number}> = ({t, lt}) => (
  <group>
    <Wall h={13} /><Gate breach={1} />
    <House p={[-8, 0, -8]} s={1.1} /><House p={[8, 0, -9]} s={1.15} />
    <Dust prog={Math.min(1, 0.4 + lt * 0.05)} />
    {/* evacuees running away from gate toward camera sides */}
    {[[-3.2, 'l'], [-1.4, 'l'], [1.8, 'r'], [3.4, 'r'], [0.2, 'l']].map(([x0, dir], i) => {
      const sp = 0.55 + (i % 3) * 0.12;
      const x = (x0 as number) + (dir === 'l' ? -1 : 1) * lt * sp * 0.55;
      const z = -9 + lt * sp;
      return <Townsperson key={i} p={[x, 0, Math.min(z, 3.2)]} ry={dir === 'l' ? 2.7 : -2.7} walk={t * 11 + i * 1.7} s={0.92 + (i % 2) * 0.08} expr="o" />;
    })}
    {/* cadets hurrying forward to plaza center */}
    <Eren p={[-1.3, 0, -4 + Math.min(2.2, lt * 0.35)]} ry={0.2} walk={t * 10} expr="determined" headUp={0.25} />
    <Mikasa p={[0, 0, -4.3 + Math.min(2.2, lt * 0.35)]} ry={0} walk={t * 10 + 1} headUp={0.22} />
    <Armin p={[1.3, 0, -4.1 + Math.min(2.2, lt * 0.35)]} ry={-0.2} walk={t * 10 + 2} expr="o" headUp={0.28} />
  </group>
);
const SceneEren: React.FC<{t: number; lt: number}> = ({t}) => (
  <group>
    <Wall h={13} /><Gate breach={1} />
    <House p={[-8.5, 0, -9]} s={1.1} /><House p={[8.5, 0, -10]} s={1.15} />
    <Mikasa p={[-1.55, 0, -1.6]} ry={0.35} s={0.98} headUp={0.18} expr="flat" />
    <Eren p={[0, 0, -1]} ry={0.05} s={1.06} armR="fist" armL="down" expr="determined" headTilt={0.03} headUp={0.12} />
    <Armin p={[1.6, 0, -1.7]} ry={-0.4} s={0.94} armR="chin" expr="o" headUp={0.2} />
  </group>
);
const SceneReact: React.FC<{t: number; lt: number}> = ({t, lt}) => {
  const mikaFocus = clamp01(Math.sin(lt * 0.35) * 0.5 + 0.5);
  return (<group>
    <Wall h={13} /><Gate breach={1} />
    <House p={[-8, 0, -10]} s={1.1} /><House p={[8, 0, -11]} s={1.1} />
    <Mikasa p={[-1.5, 0, -1.2]} ry={0.3} armR="cross" armL="cross" expr="flat" headUp={0.15 + mikaFocus * 0.06} />
    <Armin p={[0.1, 0, -1.5]} ry={0} s={0.94} armR="chin" expr="flat" headTilt={-0.06} headUp={0.18} />
    <Eren p={[1.7, 0, -1.2]} ry={-0.3} armR="fist" expr="determined" headUp={0.14} />
    <Jean p={[3.0, 0, -2.2]} ry={-0.5} s={0.97} expr="o" headUp={0.2} />
  </group>);
};
const SceneCliff: React.FC<{t: number; lt: number}> = ({t}) => (
  <group>
    <Wall h={13} /><Gate breach={1} />
    <Titan rise={1} t={t} />
    <House p={[-10, 0, -10]} s={1.2} /><House p={[-6, 0, -7]} s={0.9} />
    <House p={[8, 0, -10]} s={1.25} /><House p={[12, 0, -12]} s={1.0} />
    {[[-3, -5], [2, -6], [5, -3]].map(([x, z], i) => (
      <Townsperson key={i} p={[x, 0, z]} ry={Math.PI} walk={t * 8 + i * 2} s={0.9} headUp={0.35} />))}
  </group>
);
const SceneFinal: React.FC<{t: number; lt: number}> = ({t}) => (
  <group>
    <Wall h={12.5} /><Gate breach={1} />
    <Dust prog={0.85} />
    <House p={[-9, 0, -9]} s={1.1} /><House p={[9, 0, -10]} s={1.15} />
    {/* cadet silhouettes backs to camera facing breach */}
    <Mikasa p={[-1.4, 0, 1.5]} ry={Math.PI} s={1.02} headUp={0.22} />
    <Eren p={[0, 0, 1.2]} ry={Math.PI} s={1.05} headUp={0.24} expr="determined" />
    <Armin p={[1.4, 0, 1.6]} ry={Math.PI} s={0.98} headUp={0.26} />
  </group>
);

const SCENES: Record<string, React.FC<{t: number; lt: number}>> = {
  walk: SceneWalk, trost: SceneTrost, calm: SceneCalm, titan: SceneTitan,
  gate: SceneGate, alarm: SceneAlarm, eren: SceneEren, react: SceneReact,
  cliff: SceneCliff, final: SceneFinal,
};

// ---------- composition ----------
export const Part09: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const t = frame / FPS;
  const seg = segAt(t);
  const lt = t - seg.start;
  const p = ease(clamp01(lt / Math.max(0.1, seg.end - seg.start)));
  const camPos: [number, number, number] = [lerp(seg.camFrom[0], seg.camTo[0], p), lerp(seg.camFrom[1], seg.camTo[1], p), lerp(seg.camFrom[2], seg.camTo[2], p)];
  const camLook: [number, number, number] = [lerp(seg.lookFrom[0], seg.lookTo[0], p), lerp(seg.lookFrom[1], seg.lookTo[1], p), lerp(seg.lookFrom[2], seg.lookTo[2], p)];
  const Scene = SCENES[seg.scene];
  const dark = seg.scene === 'titan' || seg.scene === 'cliff' ? clamp01(lt / 4) : seg.scene === 'gate' ? clamp01(lt / 5) * 0.5 : 0;
  const sky = dark > 0.5 ? '#7e8ea3' : '#a8c8e8';
  const chunk = CHUNKS.find((c) => t >= c.start && t < c.end);
  const endCardOp = interpolate(t, [85.0, 86.2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const scale = width / 540;
  const sfxVol = (f: number) => 0.08;
  return (
    <AbsoluteFill style={{backgroundColor: '#0c0f14'}}>
      <ThreeCanvas width={width} height={height} shadows={false} gl={{antialias: true}} camera={{fov: 42, near: 0.1, far: 220}}>
        <color attach="background" args={[sky]} />
        <fog attach="fog" args={[dark > 0.4 ? '#93a5b8' : '#c8d8e8', 30, 95]} />
        <ambientLight intensity={0.75} />
        <hemisphereLight args={['#bcd6f2', '#b09a72', 0.85]} />
        <directionalLight position={[8, 14, 7]} intensity={dark > 0.4 ? 1.1 : 1.7} color={dark > 0.4 ? '#cfe0f2' : '#fff0d0'} />
        <directionalLight position={[-6, 4, 8]} intensity={0.35} color="#ffe9c4" />
        <CamRig pos={camPos} look={camLook} />
        <Ground />
        <Clouds dark={dark} t={t} />
        <Scene t={t} lt={lt} />
      </ThreeCanvas>
      {/* captions */}
      {chunk && (
        <div style={{position: 'absolute', zIndex: 20, bottom: 84 * scale, left: 0, right: 0, paddingLeft: 18 * scale, paddingRight: 18 * scale, textAlign: 'center', pointerEvents: 'none'}}>
          <span style={{
            fontFamily: 'Noto Sans Arabic, Arial, sans-serif', fontWeight: 800, fontSize: 39 * scale, lineHeight: 1.3,
            color: '#ffffff', padding: `${2 * scale}px ${10 * scale}px`, display: 'inline-block', maxWidth: '92%',
            borderRadius: 10 * scale, WebkitTextStroke: `${2.2 * scale}px rgba(20,14,8,0.92)`,
            paintOrder: 'stroke fill', textShadow: `0 ${3 * scale}px 0 rgba(20,14,8,0.9)`, direction: 'rtl',
          }}>{chunk.text}</span>
        </div>
      )}
      {/* cliffhanger end card */}
      {endCardOp > 0 && (
        <div style={{position: 'absolute', zIndex: 30, inset: 0, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: '16%', opacity: endCardOp, pointerEvents: 'none'}}>
          <div style={{textAlign: 'center'}}>
            <div style={{fontFamily: 'Noto Sans Arabic, Arial, sans-serif', fontWeight: 900, fontSize: 72 * scale, color: '#ffffff', WebkitTextStroke: `${3 * scale}px rgba(20,14,8,0.95)`, paintOrder: 'stroke fill', textShadow: `0 ${4 * scale}px 0 rgba(20,14,8,0.9)`, direction: 'rtl'}}>يتبع — الجزء العاشر</div>
          </div>
        </div>
      )}
      {/* audio: voice 100% (master), music 15%, SFX 8% */}
      <Audio src={staticFile('part09/voiceover.mp3')} />
      <Audio loop src={staticFile('part09/background_music.mp3')} volume={(f) => interpolate(f, [0, 40, DUR - 90, DUR], [0, 0.15, 0.15, 0.05], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
      <Sequence from={0} durationInFrames={300}><Audio src={staticFile('part09/sfx/ambience.wav')} volume={0.08} /></Sequence>
      <Sequence from={501} durationInFrames={330}><Audio loop src={staticFile('part09/sfx/wind.wav')} volume={sfxVol} /></Sequence>
      <Sequence from={545} durationInFrames={240}><Audio loop src={staticFile('part09/sfx/suspense.wav')} volume={sfxVol} /></Sequence>
      <Sequence from={702} durationInFrames={260}><Audio loop src={staticFile('part09/sfx/wind.wav')} volume={sfxVol} /></Sequence>
      <Sequence from={990} durationInFrames={300}><Audio src={staticFile('part09/sfx/ambience.wav')} volume={0.07} /></Sequence>
      <Sequence from={2044} durationInFrames={450}><Audio loop src={staticFile('part09/sfx/ambience_fade.wav')} volume={0.07} /></Sequence>
      <Sequence from={2494} durationInFrames={119}><Audio loop src={staticFile('part09/sfx/suspense.wav')} volume={sfxVol} /></Sequence>
    </AbsoluteFill>
  );
};
