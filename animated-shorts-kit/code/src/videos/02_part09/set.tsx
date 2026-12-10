// Part 09 set (engine story): Trost District on Wall Rose — wall, outer gate (breach animated),
// medieval houses, Colossal Titan silhouette over the wall, dust/steam. Built with engine mats
// (toon materials + procedural draw textures) like the kit sets; drawn Before characters except
// translucent dust/steam in SetAfter.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {drawBrick, drawSidewalk} from '../../engine/look/draw';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null; bedVolume: number; sfx: {src: string; at: number; volume?: number}[]} = {
  voice: 'part09/voiceover.mp3',
  bed: 'part09/background_music.mp3',
  bedVolume: 0.15,
  sfx: [
    {src: 'part09/sfx/ambience.wav', at: 0, volume: 0.08},
    {src: 'part09/sfx/wind.wav', at: 16.7, volume: 0.08},
    {src: 'part09/sfx/suspense.wav', at: 18.2, volume: 0.08},
    {src: 'part09/sfx/wind.wav', at: 24.5, volume: 0.08},
    {src: 'part09/sfx/ambience.wav', at: 33.0, volume: 0.07},
    {src: 'part09/sfx/ambience_fade.wav', at: 68.5, volume: 0.07},
    {src: 'part09/sfx/suspense.wav', at: 83.1, volume: 0.08},
  ],
};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const cl01 = (x: number) => Math.min(1, Math.max(0, x));
const ez = (t: number) => { t = cl01(t); return t * t * (3 - 2 * t); };
function rng(seed: number) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

const House: React.FC<{d: Mats; p: [number, number, number]; s?: number; roofMat?: THREE.Material; wallMat?: THREE.Material}> = ({d, p, s = 1, roofMat, wallMat}) => (
  <group position={p} scale={s}>
    <mesh position={[0, 1.5, 0]} material={wallMat ?? d.brickS} castShadow receiveShadow><boxGeometry args={[3.2, 3.0, 3.0]} /></mesh>
    <mesh position={[0, 3.85, 0]} rotation={[0, Math.PI / 4, 0]} material={roofMat ?? d.red} castShadow><coneGeometry args={[2.65, 1.7, 4]} /></mesh>
    <mesh position={[-0.75, 1.95, 1.51]} material={d.iron}><planeGeometry args={[0.62, 0.72]} /></mesh>
    <mesh position={[0.75, 1.95, 1.51]} material={d.iron}><planeGeometry args={[0.62, 0.72]} /></mesh>
    <mesh position={[-0.75, 0.85, 1.51]} material={d.woodD}><planeGeometry args={[0.66, 1.1]} /></mesh>
    <mesh position={[0.8, 0.85, 1.51]} material={d.iron}><planeGeometry args={[0.62, 0.72]} /></mesh>
  </group>
);

const Titan: React.FC<{d: Mats; f: number}> = ({d, f}) => {
  const mats = useMemo(() => ({
    skin: lookToon({color: '8a5f3a'}),
    dark: lookToon({color: '#3a2c22'}),
    teeth: lookToon({color: '#e3d3ae'}),
    glow: new THREE.MeshBasicMaterial({color: '#ffb267'}),
    steam: new THREE.MeshBasicMaterial({color: '#eef2f5', transparent: true, opacity: 0.12, depthWrite: false}),
  }), []);
  const t = f / 30;
  const rise = ez(cl01((t - 17.4) / 3.2));
  const y = -7.5 + rise * 7.5;
  const steam = useMemo(() => { const r = rng(99); return Array.from({length: 14}).map((_, i) => ({a: (i / 14) * Math.PI * 2 + r() * 0.35, dd: 2.6 + r() * 2.4, s: 0.9 + r() * 1.5, ph: r() * 6.28})); }, []);
  return (<group position={[0, y, -22.5]}>
    <mesh position={[0, 8.4, 0]} scale={[1, 1.3, 0.62]} material={mats.skin} castShadow><sphereGeometry args={[4.8, 24, 18]} /></mesh>
    <group position={[0, 14.4 + Math.sin(t * 0.4) * 0.12, 0.4]} rotation={[0.07, 0, 0]}>
      <mesh scale={[0.84, 1.06, 0.9]} material={mats.skin} castShadow><sphereGeometry args={[3.1, 28, 22]} /></mesh>
      {[-1.05, 1.05].map((x, i) => (<group key={i}>
        <mesh position={[x, 0.55, 2.3]} scale={[1, 0.62, 0.4]} material={mats.dark}><sphereGeometry args={[0.64, 16, 12]} /></mesh>
        <mesh position={[x, 0.6, 2.62]} material={mats.glow}><sphereGeometry args={[0.17, 10, 8]} /></mesh>
      </group>))}
      <mesh position={[0, 1.3, 2.2]} rotation={[0.3, 0, 0]} scale={[1.55, 0.38, 0.45]} material={mats.skin}><sphereGeometry args={[1, 16, 10]} /></mesh>
      <mesh position={[0, -1.5, 2.3]} rotation={[0.22, 0, 0]} material={mats.teeth}><boxGeometry args={[2.3, 0.42, 0.32]} /></mesh>
      <mesh position={[0, -1.26, 2.4]} material={mats.dark}><boxGeometry args={[2.3, 0.1, 0.36]} /></mesh>
    </group>
    {steam.map((p, i) => {
      const cyc = ((t * 0.22 + p.ph) % 2.4) / 2.4;
      return (<mesh key={i} position={[Math.cos(p.a) * p.dd, 9.4 + cyc * 2.2, Math.sin(p.a) * p.dd * 0.5 + 0.6]} scale={p.s * (0.7 + cyc)} material={mats.steam}>
        <sphereGeometry args={[1, 12, 10]} /></mesh>);
    })}
  </group>);
};

const Clouds: React.FC<{d: Mats; f: number}> = ({f}) => {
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
  const t = f / 30;
  const breach = ez(cl01((t - 24.6) / 2.6));
  const signMat = useMemo(() => { const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const g = c.getContext('2d')!; g.fillStyle = '#f2e3c0'; g.fillRect(0,0,1024,256); g.lineWidth = 18; g.strokeStyle = '#7a4a2a'; g.strokeRect(10,10,1004,236); g.fillStyle = '#3a2a1a'; g.font = '900 150px "Noto Sans Arabic", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('تروست', 512, 138); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return lookToon({map: t}); }, []);
  const wallMat = useMemo(() => { const t = drawBrick('#c8a171', '#a68d64'); t.repeat.set(28, 5); return lookToon({map: t}); }, []);
  const floorMat = useMemo(() => { const t = drawSidewalk(); t.repeat.set(20, 16); return lookToon({map: t}); }, []);
  return (<>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -10]} material={floorMat} receiveShadow><planeGeometry args={[90, 70]} /></mesh>
    <Clouds d={d} f={f} />
    <Titan d={d} f={f} />
    {/* Wall Rose */}
    <group position={[0, 0, -18]}>
      <mesh position={[0, 5.5, 0]} material={wallMat} castShadow receiveShadow><boxGeometry args={[56, 11, 2]} /></mesh>
      {Array.from({length: 19}).map((_, i) => (
        <mesh key={i} position={[-26 + i * (52 / 18), 11.55, 0]} material={d.trim} castShadow><boxGeometry args={[1.5, 1.1, 2]} /></mesh>))}
    </group>
    {/* outer gatehouse (proud of wall face so doors read; dark opening behind doors) */}
    <group position={[0, 0, -16.8]}>
      <mesh position={[0, 2.7, -0.18]}><planeGeometry args={[5.2, 5.5]} /><meshBasicMaterial color="#17100b" /></mesh>
      {[-3.2, 3.2].map((x, i) => (<group key={i}>
        <mesh position={[x, 3.45, 0]} material={d.trim} castShadow><boxGeometry args={[1.5, 6.9, 1.6]} /></mesh>
        <mesh position={[x, 7.15, 0]} material={d.stone} castShadow><boxGeometry args={[1.9, 0.6, 1.9]} /></mesh>
      </group>))}
      <mesh position={[0, 6.75, 0.1]} material={d.trim} castShadow><boxGeometry args={[8.2, 1.0, 1.7]} /></mesh>
      <mesh position={[0, 5.75, 0.86]} material={signMat}><planeGeometry args={[3.6, 0.9]} /></mesh>
      <group position={[-2.55, 0, 0.12]} rotation={[0, breach * 1.8, breach * 0.06]}>
        <mesh position={[1.27, 2.6, 0]} material={d.woodD} castShadow><boxGeometry args={[2.55, 5.2, 0.24]} /></mesh>
        {[0.9, 2.6, 4.3].map((y, i) => <mesh key={i} position={[1.27, y, 0.15]} material={d.wood}><boxGeometry args={[2.55, 0.24, 0.06]} /></mesh>)}
      </group>
      <group position={[2.55, 0, 0.12]} rotation={[0, -breach * 1.25, -breach * 0.12]}>
        <mesh position={[-1.27, 2.6, 0]} material={d.woodD} castShadow><boxGeometry args={[2.55, 5.2, 0.24]} /></mesh>
        {[0.9, 2.6, 4.3].map((y, i) => <mesh key={i} position={[-1.27, y, 0.15]} material={d.wood}><boxGeometry args={[2.55, 0.24, 0.06]} /></mesh>)}
      </group>
    </group>
    <House d={d} p={[-9.2, 0, -9.5]} s={1.15} />
    <House d={d} p={[11, 0, -10.5]} s={1.2} wallMat={d.facade} />
    <House d={d} p={[-14.2, 0, -12.5]} s={1.0} roofMat={d.roof} />
    <House d={d} p={[14.3, 0, -13.5]} s={1.05} wallMat={d.brickS} />
    <House d={d} p={[-8.2, 0, -14]} s={0.9} wallMat={d.facade} />
    <House d={d} p={[8.3, 0, -14.5]} s={0.95} />
  </>);
};

export const SetAfter: React.FC<P> = ({d, f}) => {
  const t = f / 30;
  const prog = ez(cl01((t - 24.6) / 3.4));
  const parts = useMemo(() => { const r = rng(42); return Array.from({length: 30}).map(() => ({x: (r() - 0.5) * 8.5, y: 0.5 + r() * 5, z: (r() - 0.5) * 2, s: 0.6 + r() * 1.5, sp: 0.7 + r() * 0.6})); }, []);
  if (prog <= 0) return null;
  return (<group position={[0, 0, -16.2]}>
    {parts.map((p, i) => {
      const e = ez(cl01(prog * p.sp));
      return (<mesh key={i} position={[p.x * (0.45 + e * 0.7), p.y * (0.55 + e * 0.55), p.z + e * 1.6]} scale={p.s * (0.35 + e * 0.6)}>
        <sphereGeometry args={[1, 12, 10]} /><meshBasicMaterial color="#d8c4a4" transparent opacity={0.3 * (1 - e * 0.45)} depthWrite={false} /></mesh>);
    })}
    {Array.from({length: 6}).map((_, i) => {
      const e = cl01(prog * 1.5 - i * 0.1);
      return (<mesh key={'d' + i} position={[-2.2 + i * 0.9, 5.0 - ez(e) * 4.5, 0.6 + (i % 3) * 0.6]} rotation={[ez(e) * 3 + i, ez(e) * 2, 0]} material={d.woodD}>
        <boxGeometry args={[0.5, 0.38, 0.42]} /></mesh>);
    })}
  </group>);
};
