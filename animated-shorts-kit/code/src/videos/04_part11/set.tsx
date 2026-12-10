// Part 11 set (engine story): Trost rooftops — sprint roof, damaged roof (save/taken/alone),
// generic Titan looming in background + descending hand (non-graphic occlusion, no contact shown),
// smoke aftermath skyline. Engine mats throughout; steam/smoke translucent in SetAfter.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {drawBrick, drawSidewalk} from '../../engine/look/draw';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {shotAt} from '../../engine/core/clock';
import {SHOT_REAL} from './timeline';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null; bedVolume: number; sfx: {src: string; at: number; volume?: number}[]} = {
  voice: 'part11/voiceover.mp3',
  bed: 'part11/background_music.mp3',
  bedVolume: 0.15,
  sfx: [
    {src: 'part11/sfx/footsteps.wav', at: SHOT_REAL.rush, volume: 0.08},
    {src: 'part11/sfx/suspense.wav', at: SHOT_REAL.save + 2, volume: 0.08},
    {src: 'part11/sfx/wind.wav', at: SHOT_REAL.taken, volume: 0.08},
    {src: 'part11/sfx/ambience_fade.wav', at: SHOT_REAL.alone, volume: 0.06},
    {src: 'part11/sfx/suspense.wav', at: SHOT_REAL.final, volume: 0.08},
  ],
};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const cl01 = (x: number) => Math.min(1, Math.max(0, x));
const ez = (t: number) => { t = cl01(t); return t * t * (3 - 2 * t); };
function rng(seed: number) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function signTexture(text: string) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const g = c.getContext('2d')!;
  g.fillStyle = '#f2e3c0'; g.fillRect(0, 0, 1024, 256); g.lineWidth = 18; g.strokeStyle = '#7a4a2a'; g.strokeRect(10, 10, 1004, 236);
  g.fillStyle = '#3a2a1a'; g.font = '900 150px "Noto Sans Arabic", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, 512, 138);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// Generic Titan looming behind rooftops (distance/silhouette only, non-graphic stylized face).
const TitanFigure: React.FC<{f: number}> = ({f}) => {
  const mats = useMemo(() => ({
    skin: lookToon({color: '#a1764f'}), dark: lookToon({color: '#33261c'}), teeth: lookToon({color: '#e3d3ae'}),
  }), []);
  const t = f / 30;
  const sway = Math.sin(t * 0.5) * 0.15;
  const armRaise = 0.5 + 0.5 * Math.sin(t * 0.35);
  return (<group position={[3.2, 0, -24]} rotation={[0, 0, sway * 0.06]}>
    <mesh position={[-1.3, 2.2, 0]} material={mats.skin}><capsuleGeometry args={[0.85, 2.6, 6, 12]} /></mesh>
    <mesh position={[1.3, 2.2, 0]} material={mats.skin}><capsuleGeometry args={[0.85, 2.6, 6, 12]} /></mesh>
    <mesh position={[0, 6.6, 0]} scale={[1, 1.35, 0.68]} material={mats.skin}><sphereGeometry args={[2.9, 24, 18]} /></mesh>
    <group position={[-3.1, 7.6, 0]} rotation={[0, 0, 0.5 + armRaise * 0.35]}>
      <mesh position={[0, -1.8, 0]} material={mats.skin}><capsuleGeometry args={[0.62, 2.6, 6, 12]} /></mesh>
    </group>
    <group position={[3.1, 7.6, 0]} rotation={[0, 0, -0.45 - armRaise * 0.5]}>
      <mesh position={[0, -1.8, 0]} material={mats.skin}><capsuleGeometry args={[0.62, 2.6, 6, 12]} /></mesh>
    </group>
    <group position={[0, 10.6, 0.3]}>
      <mesh scale={[0.82, 1.02, 0.9]} material={mats.skin}><sphereGeometry args={[1.95, 24, 18]} /></mesh>
      {[-0.68, 0.68].map((x, i) => (<mesh key={i} position={[x, 0.35, 1.55]} scale={[1, 0.6, 0.4]} material={mats.dark}><sphereGeometry args={[0.4, 14, 10]} /></mesh>))}
      <mesh position={[0, -0.95, 1.5]} rotation={[0.2, 0, 0]} material={mats.teeth}><boxGeometry args={[1.5, 0.3, 0.22]} /></mesh>
      <mesh position={[0, 0.85, 1.45]} rotation={[0.3, 0, 0]} scale={[1.4, 0.32, 0.4]} material={mats.skin}><sphereGeometry args={[1, 14, 10]} /></mesh>
    </group>
  </group>);
};

// Giant hand descending over Eren in 'taken' shot — stops above head height, no contact depicted.
const TitanHand: React.FC<{f: number}> = ({f}) => {
  const mats = useMemo(() => ({skin: lookToon({color: '#a1764f'})}), []);
  const t = f / 30;
  const lt = t - SHOT_REAL.taken;
  const prog = ez(cl01(lt / 7));
  const y = 9.5 - prog * 6.2; // hand bottom ends ~y2.6, above Eren's head
  return (<group position={[0.4, y, -5.4]} rotation={[0.12, 0, -0.18 - prog * 0.12]}>
    <mesh position={[0, 2.6, 0]} material={mats.skin}><capsuleGeometry args={[0.85, 3.6, 6, 14]} /></mesh>
    <mesh position={[0, 0.2, 0]} scale={[1.15, 0.75, 1]} material={mats.skin}><sphereGeometry args={[1.05, 18, 14]} /></mesh>
    {[-0.75, -0.25, 0.25, 0.75].map((x, i) => (
      <mesh key={i} position={[x, -0.85, 0.15]} rotation={[0.25, 0, x * 0.35]} material={mats.skin}>
        <capsuleGeometry args={[0.2, 0.85, 4, 10]} /></mesh>))}
  </group>);
};

const Clouds: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  return (<group>
    {[[-16, 18, -40, 4], [4, 20, -44, 6], [18, 17.5, -38, 4], [-4, 21, -48, 7]].map(([x, y, z, s], i) => (
      <group key={i} position={[x + Math.sin(t * 0.05 + i * 1.7) * 1.4, y, z]}>
        {[0, 1, 2].map((j) => (<mesh key={j} position={[j * s * 0.55 - s * 0.55, (j % 2) * 0.5, 0]} scale={[s, s * 0.3, s * 0.42]}>
          <sphereGeometry args={[1, 16, 12]} /><meshStandardMaterial color="#eef3f8" roughness={1} /></mesh>))}
      </group>))}
  </group>);
};

export const SetBefore: React.FC<P> = ({d, f}) => {
  const shot = shotAt(f).name;
  const damaged = shot !== 'rush';
  const gateSign = useMemo(() => lookToon({map: signTexture('تروست')}), []);
  const wallMat = useMemo(() => { const t = drawBrick('#c8a171', '#a68d64'); t.repeat.set(28, 5); return lookToon({map: t}); }, []);
  const roofMat = useMemo(() => { const t = drawBrick('#96755c', '#77604a'); t.repeat.set(18, 14); return lookToon({map: t}); }, []);
  const planks = useMemo(() => { const r = rng(31); return Array.from({length: 9}).map(() => ({x: -4 + r() * 9, z: -9 + r() * 7, ry: r() * 3, rz: (r() - 0.5) * 0.35, len: 1.4 + r() * 1.6})); }, []);
  return (<>
    {/* rooftop slab (people stand on its top y=0) */}
    <mesh position={[0, -1.5, -10]} material={roofMat} receiveShadow><boxGeometry args={[76, 3, 46]} /></mesh>
    <mesh position={[6.45, 0.65, -6.05]} material={d.brickS} castShadow><boxGeometry args={[0.7, 1.3, 0.7]} /></mesh>
    <mesh position={[-6.45, 0.65, -10.05]} material={d.brickS} castShadow><boxGeometry args={[0.7, 1.3, 0.7]} /></mesh>
    <mesh position={[13, -1.6, -12]} rotation={[0, Math.PI / 4, 0]} material={d.red}><coneGeometry args={[3, 2, 4]} /></mesh>
    <mesh position={[-13, -1.6, -11]} rotation={[0, Math.PI / 4, 0]} material={d.red}><coneGeometry args={[3, 2, 4]} /></mesh>
    <Clouds f={f} />
    <TitanFigure f={f} />
    {shot === 'taken' && <TitanHand f={f} />}
    {/* Wall Rose + breached gate backdrop */}
    <group position={[0, 0, -18]}>
      <mesh position={[0, 5.5, 0]} material={wallMat} castShadow receiveShadow><boxGeometry args={[56, 11, 2]} /></mesh>
      {Array.from({length: 19}).map((_, i) => (
        <mesh key={i} position={[-26 + i * (52 / 18), 11.55, 0]} material={d.trim} castShadow><boxGeometry args={[1.5, 1.1, 2]} /></mesh>))}
    </group>
    <group position={[0, 0, -16.8]}>
      {[-3.2, 3.2].map((x, i) => (<group key={i}>
        <mesh position={[x, 3.45, 0]} material={d.trim} castShadow><boxGeometry args={[1.5, 6.9, 1.6]} /></mesh>
        <mesh position={[x, 7.15, 0]} material={d.stone} castShadow><boxGeometry args={[1.9, 0.6, 1.9]} /></mesh>
      </group>))}
      <mesh position={[0, 6.75, 0.1]} material={d.trim} castShadow><boxGeometry args={[8.2, 1.0, 1.7]} /></mesh>
      <mesh position={[0, 5.75, 0.86]} material={gateSign}><planeGeometry args={[3.6, 0.9]} /></mesh>
    </group>
    {/* damaged rooftop dressing (all shots after the sprint) */}
    {damaged && (<group>
      <mesh position={[2.6, 0.03, -6.5]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[1.15, 20]} /><meshBasicMaterial color="#2a1d12" /></mesh>
      <mesh position={[-3.4, 0.03, -5.2]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.7, 18]} /><meshBasicMaterial color="#33241a" /></mesh>
      {planks.map((p, i) => (<mesh key={i} position={[p.x, 0.07, p.z]} rotation={[0, p.ry, p.rz]} material={d.woodD} castShadow>
        <boxGeometry args={[p.len, 0.07, 0.28]} /></mesh>))}
      {[[4.4, -7.8], [-4.9, -8.6], [1.2, -9.8]].map(([x, z], i) => (
        <mesh key={'db' + i} position={[x, 0.16, z]} rotation={[0.2 * i, i * 1.3, 0.15]} material={d.woodD} castShadow>
          <boxGeometry args={[0.55, 0.3, 0.45]} /></mesh>))}
    </group>)}
  </>);
};

export const SetAfter: React.FC<P> = ({d, f}) => {
  const shot = shotAt(f).name;
  const t = f / 30;
  const smoke = useMemo(() => { const r = rng(73); return Array.from({length: 18}).map((_, i) => ({x: -11 + (i % 6) * 4.4 + r() * 1.5, z: -13 - r() * 4, s: 1.1 + r() * 1.8, ph: r() * 6.28})); }, []);
  const puff = useMemo(() => { const r = rng(17); return Array.from({length: 12}).map(() => ({x: (r() - 0.5) * 2.2, y: 0.5 + r() * 2.2, z: (r() - 0.5) * 1.6, s: 0.5 + r() * 0.9})); }, []);
  if (shot === 'taken') {
    const lt = t - SHOT_REAL.taken;
    const prog = ez(cl01((lt - 4.5) / 4));
    if (prog <= 0) return null;
    return (<group position={[-0.6, 0, -3.8]}>
      {puff.map((p, i) => (<mesh key={i} position={[p.x * (0.5 + prog), p.y * (0.6 + prog * 0.8), p.z + 0.4]} scale={p.s * (0.4 + prog * 1.5)}>
        <sphereGeometry args={[1, 12, 10]} /><meshBasicMaterial color="#eef2f5" transparent opacity={0.4 * prog} depthWrite={false} /></mesh>))}
    </group>);
  }
  if (shot === 'alone' || shot === 'final') {
    return (<group>
      {smoke.map((p, i) => {
        const cyc = ((t * 0.18 + p.ph) % 3) / 3;
        return (<mesh key={i} position={[p.x, 1.5 + cyc * 5, p.z]} scale={p.s * (0.7 + cyc)}>
          <sphereGeometry args={[1, 12, 10]} /><meshBasicMaterial color="#b9c2cc" transparent opacity={0.3 * (1 - cyc)} depthWrite={false} /></mesh>);
      })}
    </group>);
  }
  return null;
};
