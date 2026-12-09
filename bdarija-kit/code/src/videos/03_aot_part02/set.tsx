// AoT Part 02 set — continues Part 01 geography: breached OUTER gate (open, ruined), ruined Yeager home,
// damaged Shiganshina streets, evacuation canal + boats, and the INNER gate where the Armored Titan strikes (82.9s).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {drawBrick, drawWood, drawSidewalk, drawSign} from '../../engine/look/draw';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null; bedVolume: number; sfx: {src: string; at: number; volume?: number}[]} = {
  voice: 'aot-part02/voiceover.mp3',
  bed: 'aot-part02/background_music_part_02.mp3',
  bedVolume: 0.12,
  sfx: [
    {src: 'aot-part02/sfx/wind_amb.wav', at: 0, volume: 0.08},
    {src: 'aot-part02/sfx/whoosh.wav', at: 11.72, volume: 0.06},
    {src: 'aot-part02/sfx/titan_steps.wav', at: 11.72, volume: 0.08},
    {src: 'aot-part02/sfx/soft_accent.wav', at: 33.33, volume: 0.06},
    {src: 'aot-part02/sfx/chaos_bed.wav', at: 45.53, volume: 0.07},
    {src: 'aot-part02/sfx/crowd_murmur.wav', at: 60.53, volume: 0.08},
    {src: 'aot-part02/sfx/rumble_riser.wav', at: 70.2, volume: 0.08},
    {src: 'aot-part02/sfx/inner_impact.wav', at: 82.90, volume: 0.08},
    {src: 'aot-part02/sfx/soft_accent.wav', at: 93.60, volume: 0.06},
  ],
};

const ss = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

function dustSpriteTex() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62);
  gr.addColorStop(0, 'rgba(255,255,255,0.85)'); gr.addColorStop(0.55, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

export const useSetData = () => useMemo(() => {
  const wallTex = drawBrick('#a08b74', '#6e6152'); wallTex.repeat.set(24, 4);
  const groundTex = drawSidewalk('#9a8a72'); groundTex.repeat.set(90, 55);
  const woodTex = drawWood('#8a6844'); woodTex.repeat.set(2, 2);
  const houseTex = drawBrick('#b99f7e', '#7a6a54'); houseTex.repeat.set(3, 2);
  const sign = (t: string) => drawSign([t], {w: 1024, h: 256, bg: '#eadfc6', fg: '#33241a', font: '900'});
  return {
    wall: new THREE.MeshStandardMaterial({map: wallTex, roughness: 0.95}),
    ground: new THREE.MeshStandardMaterial({map: groundTex, roughness: 1}),
    wood: new THREE.MeshStandardMaterial({map: woodTex, roughness: 0.9}),
    house: new THREE.MeshStandardMaterial({map: houseTex, roughness: 0.95}),
    roof: new THREE.MeshStandardMaterial({color: '#9a4a32', roughness: 0.9, flatShading: true}),
    stone: new THREE.MeshStandardMaterial({color: '#8d8478', roughness: 1, flatShading: true}),
    gateWood: new THREE.MeshStandardMaterial({map: woodTex, color: '#7a5233', roughness: 0.85}),
    muscle: new THREE.MeshStandardMaterial({color: '#8e2a1e', roughness: 0.9}),
    muscleDark: new THREE.MeshStandardMaterial({color: '#5e2018', roughness: 0.95}),
    plate: new THREE.MeshStandardMaterial({color: '#c9ab7c', roughness: 0.5, metalness: 0.35, flatShading: true}),
    plateDark: new THREE.MeshStandardMaterial({color: '#a8895c', roughness: 0.6, metalness: 0.3, flatShading: true}),
    bone: new THREE.MeshStandardMaterial({color: '#e6d7c3', roughness: 0.7}),
    hairW: new THREE.MeshStandardMaterial({color: '#e8e4da', roughness: 0.9}),
    teeth: new THREE.MeshStandardMaterial({color: '#efe6d4', roughness: 0.5}),
    dark: new THREE.MeshStandardMaterial({color: '#2c2118', roughness: 1}),
    water: new THREE.MeshStandardMaterial({color: '#3f6d7a', roughness: 0.25, metalness: 0.15, transparent: true, opacity: 0.92}),
    dustTex: dustSpriteTex(),
    signMaria: sign('سور ماريا'), signRose: sign('سور روز'), signSina: sign('سور سينا'), signInner: sign('البوابة الداخلية'),
  };
}, []);
export type Mats = ReturnType<typeof useSetData>;
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const Box = ({p, s, m, ry = 0, rz = 0}: {p: [number, number, number]; s: [number, number, number]; m: THREE.Material; ry?: number; rz?: number}) =>
  (<mesh position={p} rotation={[0, ry, rz]} material={m}><boxGeometry args={s} /></mesh>);
const Sign = ({tex, p, w = 9, h = 2.25}: {tex: THREE.Texture; p: [number, number, number]; w?: number; h?: number}) =>
  (<mesh position={p}><planeGeometry args={[w, h]} /><meshBasicMaterial map={tex} /></mesh>);

function WallRun({m, z, h, label, signX}: {m: Mats; z: number; h: number; label: THREE.Texture; signX: number}) {
  return (<group>
    <Box p={[0, h / 2, z]} s={[160, h, 3]} m={m.wall} />
    {Array.from({length: 25}, (_, i) => <Box key={'p' + i} p={[-48 + i * 4, h + 0.5, z]} s={[2.2, 1, 3.4]} m={m.wall} />)}
    <Sign tex={label} p={[signX, h - 2.6, z + 1.6]} />
  </group>);
}

function House({m, p, ry = 0, w = 5, tilt = 0, roofOff = 0}: {m: Mats; p: [number, number, number]; ry?: number; w?: number; tilt?: number; roofOff?: number}) {
  return (<group position={p} rotation={[0, ry, tilt]}>
    <Box p={[0, 2, 0]} s={[w, 4, w * 0.9]} m={m.house} />
    <mesh position={[roofOff, 4 + w * 0.22, 0]} rotation={[0, Math.PI / 4, tilt * 1.6]} material={m.roof}>
      <coneGeometry args={[w * 0.82, w * 0.44, 4]} />
    </mesh>
    <Box p={[0, 1.1, w * 0.46]} s={[1.1, 2.2, 0.08]} m={m.wood} />
    <Box p={[-w * 0.28, 2.8, w * 0.46]} s={[0.9, 0.9, 0.08]} m={m.dark} />
    <Box p={[w * 0.28, 2.8, w * 0.46]} s={[0.9, 0.9, 0.08]} m={m.dark} />
  </group>);
}

function Stalker({m, x, sc, t}: {m: Mats; x: number; sc: number; t: number}) {
  const prog = cl((t - 11.72) / 9.5, 0, 1);
  if (!(t > 11.2 && t < 21.6)) return null;
  return (<group position={[x, 0, -19.5 + prog * 3.2]} scale={sc}>
    <mesh position={[-0.8, 3, 0]} material={m.muscleDark}><capsuleGeometry args={[0.8, 4, 6, 10]} /></mesh>
    <mesh position={[0.8, 3, 0.3]} material={m.muscleDark}><capsuleGeometry args={[0.8, 4, 6, 10]} /></mesh>
    <mesh position={[0, 8.6, 0]} material={m.muscleDark}><cylinderGeometry args={[1.7, 1.3, 4.6, 10]} /></mesh>
    <mesh position={[0, 12, 0.2]} material={m.bone} scale={[1, 1.2, 1]}><sphereGeometry args={[1.15, 14, 10]} /></mesh>
    <mesh position={[-2, 9.6, 0]} rotation={[0.1, 0, 0.15]} material={m.muscleDark}><capsuleGeometry args={[0.65, 3.4, 6, 9]} /></mesh>
    <mesh position={[2, 9.6, 0]} rotation={[0.1, 0, -0.15]} material={m.muscleDark}><capsuleGeometry args={[0.65, 3.4, 6, 9]} /></mesh>
  </group>);
}

function Armored({m, f}: {m: Mats; f: number}) {
  const t = f / 30;
  const rise = ss(69.65, 76.5, t);
  const approach = ss(76.8, 82.8, t);
  const y = 1.8 * rise - 13 * (1 - rise);
  const strike = ss(82.9, 83.55, t);
  const sway = Math.sin(t * 0.8) * 0.025;
  return (<group position={[17, y, -19.5 + approach * 2.6]} scale={1.18}>
    <mesh position={[-1.5, 3.2, 0]} material={m.muscle}><capsuleGeometry args={[0.95, 4.2, 6, 12]} /></mesh>
    <mesh position={[1.5, 3.2, 0.2]} material={m.muscle}><capsuleGeometry args={[0.95, 4.2, 6, 12]} /></mesh>
    <Box p={[-1.5, 2.8, 0.75]} s={[1.5, 3.4, 0.5]} m={m.plateDark} />
    <Box p={[1.5, 2.8, 0.85]} s={[1.5, 3.4, 0.5]} m={m.plateDark} />
    <Box p={[0, 6.2, 0]} s={[4.2, 1.7, 2]} m={m.plate} />
    <mesh position={[0, 9.6, 0]} material={m.muscle}><cylinderGeometry args={[2.3, 1.7, 5, 14]} /></mesh>
    <mesh position={[-1.1, 11.4, 1.35]} scale={[1.25, 0.95, 0.6]} material={m.plate}><sphereGeometry args={[1.35, 14, 10]} /></mesh>
    <mesh position={[1.1, 11.4, 1.35]} scale={[1.25, 0.95, 0.6]} material={m.plate}><sphereGeometry args={[1.35, 14, 10]} /></mesh>
    {[8.6, 9.7, 10.8].map((yy, i) => <Box key={i} p={[0, yy, 1.85]} s={[1.5 - i * 0.15, 0.8, 0.45]} m={m.plate} />)}
    <mesh position={[-2.9, 12.2, 0.2]} scale={[1.35, 0.85, 1.15]} material={m.plate}><sphereGeometry args={[1.25, 14, 10]} /></mesh>
    <mesh position={[2.9, 12.2, 0.2]} scale={[1.35, 0.85, 1.15]} material={m.plate}><sphereGeometry args={[1.25, 14, 10]} /></mesh>
    <group position={[0, 13.9, 0.2]} rotation={[0.1 + sway, 0, sway * 0.5]}>
      <mesh material={m.bone} scale={[1, 1.22, 1.05]}><sphereGeometry args={[1.3, 20, 16]} /></mesh>
      <mesh position={[0, 0.62, -0.3]} scale={[1.02, 0.72, 1.02]} material={m.hairW}><sphereGeometry args={[1.32, 16, 12]} /></mesh>
      <Box p={[0, -0.7, 1.15]} s={[1.25, 0.55, 0.8]} m={m.plate} />
      <Box p={[-0.5, 0.12, 1.24]} s={[0.46, 0.2, 0.14]} m={m.dark} />
      <Box p={[0.5, 0.12, 1.24]} s={[0.46, 0.2, 0.14]} m={m.dark} />
    </group>
    <group position={[-3.1, 11.8, 0]} rotation={[0.06, 0, 0.14]}>
      <mesh position={[0, -2.2, 0]} material={m.muscle}><capsuleGeometry args={[0.85, 3.2, 6, 12]} /></mesh>
      <Box p={[0, -5.4, 0.45]} s={[1.3, 3.2, 0.55]} m={m.plate} />
    </group>
    <group position={[3.1, 11.8, 0]} rotation={[-1.3 * strike - 0.12, 0, -0.16]}>
      <mesh position={[0, -2.2, 0]} material={m.muscle}><capsuleGeometry args={[0.9, 3.4, 6, 12]} /></mesh>
      <Box p={[0, -5.6, 0.5]} s={[1.4, 3.4, 0.6]} m={m.plate} />
      <mesh position={[0, -7.6, 0.7]} material={m.plateDark}><sphereGeometry args={[0.85, 12, 9]} /></mesh>
    </group>
  </group>);
}

export const SetBefore: React.FC<P> = ({d: m, f}) => {
  const t = f / 30;
  const breach2 = ss(82.90, 83.8, t);
  const dustSprites = (cx: number, cz: number, op: number, n: number, spread: number) => (
    Array.from({length: n}, (_, i) => {
      const a = i * 2.39996, r = spread * (0.35 + 0.65 * ((i * 37) % 10) / 10);
      const drift = Math.sin(t * 0.5 + i * 1.7) * 0.6;
      return (<sprite key={i} position={[cx + Math.cos(a) * r + drift, 1.6 + (i % 4) * 0.9, cz + Math.sin(a) * r * 0.5]} scale={[4.5, 3, 1]}>
        <spriteMaterial map={m.dustTex} transparent opacity={op} depthWrite={false} color="#cbb590" />
      </sprite>);
    }));
  return (<>
    <mesh position={[0, -0.02, -18]} rotation={[-Math.PI / 2, 0, 0]} material={m.ground}><planeGeometry args={[240, 140]} /></mesh>
    <Box p={[-21.8, 6.5, -14]} s={[36.4, 13, 3]} m={m.wall} />
    <Box p={[8.55, 6.5, -14]} s={[9.9, 13, 3]} m={m.wall} />
    <Box p={[30.25, 6.5, -14]} s={[19.5, 13, 3]} m={m.wall} />
    <Box p={[0, 11.1, -14]} s={[7.2, 3.8, 3]} m={m.wall} />
    <Box p={[17, 10.75, -14]} s={[7, 4.5, 3]} m={m.wall} />
    {Array.from({length: 25}, (_, i) => <Box key={'p' + i} p={[-48 + i * 4, 13.5, -14]} s={[2.2, 1, 3.4]} m={m.wall} />)}
    <Sign tex={m.signMaria} p={[-4.2, 10.4, -12.4]} />
    <WallRun m={m} z={-32} h={13.5} label={m.signRose} signX={-8} />
    <WallRun m={m} z={-50} h={14} label={m.signSina} signX={-8} />
    <group position={[-3.6, 0, -14]} rotation={[0, 2.15, 0.12]}><Box p={[1.8, 4.6, 0]} s={[3.6, 9.2, 0.7]} m={m.gateWood} /></group>
    <group position={[3.4, 0.45, -11.2]} rotation={[-1.5, 0.35, 0]}><Box p={[0, 0, 0]} s={[3.6, 9.2, 0.7]} m={m.gateWood} /></group>
    <Box p={[-2, 0.5, -12.6]} s={[3.4, 1, 2]} m={m.stone} /><Box p={[2.4, 0.4, -12.2]} s={[2.6, 0.8, 1.8]} m={m.stone} />
    <Box p={[0.2, 0.3, -11.4]} s={[2, 0.6, 1.4]} m={m.stone} />
    {dustSprites(0, -12.6, 0.13, 7, 3.2)}
    <Stalker m={m} x={-2.6} sc={1.12} t={t} />
    <Stalker m={m} x={3.4} sc={0.94} t={t} />
    <Box p={[12.9, 5, -13.2]} s={[1.6, 10, 1.6]} m={m.wall} />
    <Box p={[21.1, 5, -13.2]} s={[1.6, 10, 1.6]} m={m.wall} />
    <Sign tex={m.signInner} p={[17, 9.6, -12.35]} w={7.5} h={1.9} />
    <group position={[13.6, 0, -14]} rotation={[0, 2.05 * breach2, 0.1 * breach2]}><Box p={[1.7, 4.25, 0]} s={[3.4, 8.5, 0.7]} m={m.gateWood} /></group>
    <group position={[20.4, 0, -14]} rotation={[0, -1.95 * breach2, -0.08 * breach2]}><Box p={[-1.7, 4.25, 0]} s={[3.4, 8.5, 0.7]} m={m.gateWood} /></group>
    {breach2 > 0 && <>
      <Box p={[15.4, 0.4, -12.4]} s={[2.8, 0.8, 1.8]} m={m.stone} /><Box p={[18.6, 0.35, -12]} s={[2.2, 0.7, 1.5]} m={m.stone} />
      {dustSprites(17, -12.4, 0.16 * breach2, 6, 3)}
    </>}
    <Armored m={m} f={f} />
    <group position={[-6.5, 0, -5.5]}>
      <Box p={[0, 2, 0]} s={[6, 4, 4.6]} m={m.house} />
      <mesh position={[0.55, 4.9, 0]} rotation={[0, Math.PI / 4, 0.16]} material={m.roof}><coneGeometry args={[4.9, 2.6, 4]} /></mesh>
      <Box p={[0, 1.15, 2.32]} s={[1.3, 2.3, 0.1]} m={m.dark} />
      <Box p={[-1.7, 2.8, 2.32]} s={[1, 1, 0.08]} m={m.dark} />
      <Box p={[1.7, 2.8, 2.32]} s={[1, 1, 0.08]} m={m.dark} />
      <Box p={[-1.4, 0.35, 2.9]} s={[3, 0.7, 1.6]} m={m.stone} />
      <Box p={[1.2, 0.25, 3.1]} s={[2, 0.5, 1.2]} m={m.stone} />
      <Box p={[0, 0.62, 3.05]} s={[4.6, 0.34, 0.4]} m={m.wood} ry={0.1} rz={0.1} />
    </group>
    <House m={m} p={[-11, 0, -9.5]} ry={0.12} tilt={0.045} roofOff={0.5} />
    <House m={m} p={[11, 0, -10]} ry={-0.1} w={5.6} />
    <House m={m} p={[-10.5, 0, 2]} ry={0.3} w={4.6} tilt={-0.03} />
    <House m={m} p={[10.5, 0, 1]} ry={-0.25} w={4.8} />
    <House m={m} p={[-8.5, 0, -11]} ry={0.05} w={4.4} tilt={0.07} roofOff={-0.4} />
    <House m={m} p={[8.5, 0, -11.5]} ry={-0.05} w={4.4} />
    {[-4.6, 4.6].map((x, xi) => (
      <group key={x} position={[x, 0, 5.8]} rotation={[0, 0, xi === 1 ? 0.14 : 0]}>
        <Box p={[0, 1.2, 0]} s={[3.2, 0.9, 1.6]} m={m.wood} />
        <Box p={[-1.4, 2.6, 0]} s={[3.8, 0.12, 2.2]} m={m.roof} />
        <Box p={[-0.8, 1.85, 0.3]} s={[0.7, 0.4, 0.7]} m={m.stone} />
        <Box p={[0.5, 1.85, -0.2]} s={[0.7, 0.4, 0.7]} m={m.gateWood} />
      </group>))}
    <mesh position={[0, 0.03, 16.5]} rotation={[-Math.PI / 2, 0, 0]} material={m.water}><planeGeometry args={[160, 9]} /></mesh>
    <Box p={[0, 0.28, 12]} s={[90, 0.56, 1.2]} m={m.stone} />
    {[[-9, 17.8, 0.06], [11, 18.6, -0.05]].map(([x, z, ry], i) => (
      <group key={i} position={[x, 0.5, z]} rotation={[0, ry, 0]}>
        <Box p={[0, 0.5, 0]} s={[11, 1.4, 3]} m={m.wood} />
        <Box p={[-1, 1.9, 0]} s={[6.5, 1.6, 2.4]} m={m.house} />
        <Box p={[-1, 2.9, 0]} s={[7, 0.25, 2.8]} m={m.roof} />
        <Box p={[4.4, 1.6, 0]} s={[2.6, 1.2, 2.6]} m={m.gateWood} />
      </group>))}
    {[[-6.8, 11.2], [7.2, 11.4], [-5.9, 10.4], [6.4, 10.6]].map(([x, z], i) => (
      <Box key={i} p={[x, 0.35, z]} s={[0.9, 0.7, 0.7]} m={i % 2 ? m.gateWood : m.wood} ry={i * 0.7} />))}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
