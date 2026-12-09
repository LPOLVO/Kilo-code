// AoT Part 01 set — Shiganshina street, the three walls, the outer gate and the Colossal Titan.
// Built from the supplied environment references (three_walls_map / wall_maria / outer_gate /
// shiganshina_streets / rooftops / colossal_titan_reveal). Timeline beats (identity warp):
// Titan rises behind Wall Maria 39.48-44.2s, strikes the OUTER gate at 44.44s.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {drawBrick, drawWood, drawSidewalk, drawSign} from '../../engine/look/draw';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null; bedVolume: number; sfx: {src: string; at: number; volume?: number}[]} = {
  voice: 'aot-part01/voiceover.mp3',
  bed: 'aot-part01/background_music.mp3',
  bedVolume: 0.12, // within the user's 10-15% range; gate default max 0.15
  sfx: [
    {src: 'aot-part01/sfx/wind_amb.wav', at: 0, volume: 0.08},
    {src: 'aot-part01/sfx/whoosh.wav', at: 9.08, volume: 0.06},
    {src: 'aot-part01/sfx/whoosh.wav', at: 20.32, volume: 0.05},
    {src: 'aot-part01/sfx/rumble_riser.wav', at: 39.20, volume: 0.08},
    {src: 'aot-part01/sfx/gate_impact.wav', at: 44.44, volume: 0.08},
    {src: 'aot-part01/sfx/chaos_bed.wav', at: 50.96, volume: 0.08},
    {src: 'aot-part01/sfx/soft_accent.wav', at: 56.40, volume: 0.06},
    {src: 'aot-part01/sfx/soft_accent.wav', at: 70.82, volume: 0.06},
  ],
};

const ss = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export const useSetData = () => useMemo(() => {
  const wallTex = drawBrick('#a08b74', '#6e6152'); wallTex.repeat.set(24, 4);
  const groundTex = drawSidewalk('#9a8a72'); groundTex.repeat.set(90, 55);
  const woodTex = drawWood('#8a6844'); woodTex.repeat.set(2, 2);
  const houseTex = drawBrick('#b99f7e', '#7a6a54'); houseTex.repeat.set(3, 2);
  const sign = (t: string) => drawSign([t], {w: 1024, h: 256, bg: '#eadfc6', fg: '#33241a', font: '900'});
  return {
    wall: new THREE.MeshStandardMaterial({map: wallTex, roughness: 0.95}),
    wallFar: new THREE.MeshStandardMaterial({map: wallTex, color: '#cbb9a0', roughness: 0.95}),
    ground: new THREE.MeshStandardMaterial({map: groundTex, roughness: 1}),
    wood: new THREE.MeshStandardMaterial({map: woodTex, roughness: 0.9}),
    house: new THREE.MeshStandardMaterial({map: houseTex, roughness: 0.95}),
    roof: new THREE.MeshStandardMaterial({color: '#9a4a32', roughness: 0.9, flatShading: true}),
    stone: new THREE.MeshStandardMaterial({color: '#8d8478', roughness: 1, flatShading: true}),
    gateWood: new THREE.MeshStandardMaterial({map: woodTex, color: '#7a5233', roughness: 0.85}),
    muscle: new THREE.MeshStandardMaterial({color: '#a52a20', roughness: 0.85}),
    muscleDark: new THREE.MeshStandardMaterial({color: '#7e1d16', roughness: 0.9}),
    bone: new THREE.MeshStandardMaterial({color: '#e6d7c3', roughness: 0.7}),
    teeth: new THREE.MeshStandardMaterial({color: '#efe6d4', roughness: 0.5}),
    steam: new THREE.MeshStandardMaterial({color: '#f2f2ee', transparent: true, opacity: 0.09, roughness: 1, depthWrite: false}),
    dust: new THREE.MeshStandardMaterial({color: '#c2a878', transparent: true, opacity: 0, roughness: 1, depthWrite: false}),
    dark: new THREE.MeshStandardMaterial({color: '#2c2118', roughness: 1}),
    signMaria: sign('سور ماريا'), signRose: sign('سور روز'), signSina: sign('سور سينا'),
  };
}, []);
export type Mats = ReturnType<typeof useSetData>;
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const Box = ({p, s, m}: {p: [number, number, number]; s: [number, number, number]; m: THREE.Material}) =>
  (<mesh position={p} material={m}><boxGeometry args={s} /></mesh>);
const Sign = ({tex, p, w = 9, h = 2.25}: {tex: THREE.Texture; p: [number, number, number]; w?: number; h?: number}) =>
  (<mesh position={p}><planeGeometry args={[w, h]} /><meshBasicMaterial map={tex} /></mesh>);

function WallRun({m, z, h, label, gate = false}: {m: Mats; z: number; h: number; label: THREE.Texture; gate?: boolean}) {
  const segs: [number, number, number, number][] = gate // [cx, cy, w, h]
    ? [[-21.8, h / 2, 36.4, h], [21.8, h / 2, 36.4, h], [0, (9.2 + h) / 2, 7.2, h - 9.2]]
    : [[0, h / 2, 160, h]];
  return (<group>
    {segs.map((s, i) => (
      <mesh key={i} position={[s[0], s[1], z]} material={m.wall}>
        <boxGeometry args={[s[2], s[3], 3]} />
      </mesh>))}
    {/* parapet teeth */}
    {Array.from({length: 25}, (_, i) => <Box key={'p' + i} p={[-48 + i * 4, h + 0.5, z]} s={[2.2, 1, 3.4]} m={m.wall} />)}
    <Sign tex={label} p={gate ? [-5.0, h - 2.6, z + 1.6] : [-8, h - 2.6, z + 1.6]} />
  </group>);
}

function House({m, p, ry = 0, w = 5}: {m: Mats; p: [number, number, number]; ry?: number; w?: number}) {
  return (<group position={p} rotation={[0, ry, 0]}>
    <Box p={[0, 2, 0]} s={[w, 4, w * 0.9]} m={m.house} />
    <mesh position={[0, 4 + w * 0.22, 0]} rotation={[0, Math.PI / 4, 0]} material={m.roof}>
      <coneGeometry args={[w * 0.82, w * 0.44, 4]} />
    </mesh>
    <Box p={[0, 1.1, w * 0.46]} s={[1.1, 2.2, 0.08]} m={m.wood} />
    <Box p={[-w * 0.28, 2.8, w * 0.46]} s={[0.9, 0.9, 0.08]} m={m.dark} />
    <Box p={[w * 0.28, 2.8, w * 0.46]} s={[0.9, 0.9, 0.08]} m={m.dark} />
  </group>);
}

function Titan({m, f}: {m: Mats; f: number}) {
  const t = f / 30;
  const rise = ss(39.48, 44.2, t);
  const y = 2.6 * rise - 14.5 * (1 - rise); // head + shoulders clear the 13m wall at full rise
  const strike = ss(44.44, 45.1, t);
  const sway = Math.sin(t * 0.9) * 0.03;
  return (<group position={[6.5, y, -17.5]} scale={1.22}>
    {/* legs */}
    <mesh position={[-1.7, 3.4, 0]} material={m.muscle}><capsuleGeometry args={[1.05, 4.6, 6, 12]} /></mesh>
    <mesh position={[1.7, 3.4, 0.2]} material={m.muscle}><capsuleGeometry args={[1.05, 4.6, 6, 12]} /></mesh>
    <Box p={[0, 6.6, 0]} s={[4.6, 1.8, 2.2]} m={m.muscleDark} />
    {/* torso */}
    <mesh position={[0, 10, 0]} material={m.muscle}><cylinderGeometry args={[2.5, 1.9, 5.4, 14]} /></mesh>
    <mesh position={[0, 11.4, 0.9]} scale={[1.5, 1.7, 0.9]} material={m.muscleDark}><sphereGeometry args={[1.6, 16, 12]} /></mesh>
    {/* pectorals + abdominals + trapezius (muscle read from the reference) */}
    <mesh position={[-1.15, 12.2, 1.7]} scale={[1.25, 0.9, 0.55]} material={m.muscle}><sphereGeometry args={[1.3, 14, 10]} /></mesh>
    <mesh position={[1.15, 12.2, 1.7]} scale={[1.25, 0.9, 0.55]} material={m.muscle}><sphereGeometry args={[1.3, 14, 10]} /></mesh>
    <mesh position={[0, 12.8, -0.9]} scale={[2.3, 0.9, 1.1]} material={m.muscleDark}><sphereGeometry args={[1.4, 14, 10]} /></mesh>
    {[9.4, 10.5, 11.6].map((yy, i) => (
      <mesh key={i} position={[0, yy, 1.95 + i * 0.12]} scale={[1.1, 0.8, 0.5]} material={m.muscleDark}><sphereGeometry args={[0.62, 12, 9]} /></mesh>))}
    {/* head: bald pale skull, exposed teeth — matches colossal_titan.png */}
    <group position={[0, 14.6, 0.2]} rotation={[0.12 + sway, 0, sway * 0.5]}>
      <mesh material={m.bone} scale={[1, 1.25, 1.05]}><sphereGeometry args={[1.45, 20, 16]} /></mesh>
      <Box p={[0, -1.05, 1.3]} s={[1.7, 0.5, 0.75]} m={m.teeth} />
      <Box p={[0, -1.42, 1.05]} s={[1.35, 0.42, 0.9]} m={m.bone} />
      <Box p={[-0.55, 0.18, 1.38]} s={[0.5, 0.34, 0.15]} m={m.dark} />
      <Box p={[0.55, 0.18, 1.38]} s={[0.5, 0.34, 0.15]} m={m.dark} />
    </group>
    {/* left arm hanging */}
    <group position={[-3.1, 12.4, 0]} rotation={[0.08 + Math.sin(t * 0.7) * 0.04, 0, 0.12]}>
      <mesh position={[0, -2.4, 0]} material={m.muscle}><capsuleGeometry args={[0.95, 3.6, 6, 12]} /></mesh>
      <mesh position={[0, -5.4, 0.5]} material={m.muscleDark}><capsuleGeometry args={[0.8, 3.2, 6, 12]} /></mesh>
    </group>
    {/* right arm: raised, strikes forward at the breach */}
    <group position={[3.1, 12.4, 0]} rotation={[-1.25 * strike - 0.15, 0, -0.18]}>
      <mesh position={[0, -2.4, 0]} material={m.muscle}><capsuleGeometry args={[1.0, 3.8, 6, 12]} /></mesh>
      <mesh position={[0, -5.6, 0.4]} rotation={[-0.25 - 0.5 * strike, 0, 0]} material={m.muscleDark}><capsuleGeometry args={[0.85, 3.4, 6, 12]} /></mesh>
    </group>
    {/* steam around shoulders/head */}
    {[[0, 13.2, -1.6, 2.4], [-2.8, 11.6, -1.2, 1.9], [3.0, 12, -1.2, 2.0], [0.6, 15.4, -2.0, 1.7]].map((s, i) => (
      <mesh key={i} position={[s[0], s[1], s[2]]} scale={1 + 0.1 * Math.sin(t * 1.6 + i * 1.7)} material={m.steam}>
        <sphereGeometry args={[s[3], 14, 10]} />
      </mesh>))}
  </group>);
}

export const SetBefore: React.FC<P> = ({d: m, f}) => {
  const t = f / 30;
  const breach = ss(44.44, 45.35, t);
  const dustO = breach > 0 ? 0.13 * (1 - breach * 0.3) : 0;
  const dustM = m.dust.clone(); dustM.opacity = dustO;
  return (<>
    {/* ground */}
    <mesh position={[0, -0.02, -18]} rotation={[-Math.PI / 2, 0, 0]} material={m.ground}><planeGeometry args={[240, 140]} /></mesh>
    {/* the three walls: Maria (outer, gated) / Rose / Sina */}
    <WallRun m={m} z={-14} h={13} label={m.signMaria} gate />
    <WallRun m={m} z={-32} h={13.5} label={m.signRose} />
    <WallRun m={m} z={-50} h={14} label={m.signSina} />
    {/* gate doors on hinges — break open at 44.44s */}
    <group position={[-3.6, 0, -14]} rotation={[0, 2.1 * breach, 0.18 * breach]}>
      <Box p={[1.8, 4.6, 0]} s={[3.6, 9.2, 0.7]} m={m.gateWood} />
    </group>
    <group position={[3.6, 0, -14]} rotation={[0, -2.0 * breach, -0.14 * breach]}>
      <Box p={[-1.8, 4.6, 0]} s={[3.6, 9.2, 0.7]} m={m.gateWood} />
    </group>
    {/* rubble + dust at the breached gate */}
    {breach > 0 && <>
      <Box p={[-2, 0.5, -12.6]} s={[3.4, 1, 2]} m={m.stone} />
      <Box p={[2.4, 0.4, -12.2]} s={[2.6, 0.8, 1.8]} m={m.stone} />
      <Box p={[0.2, 0.3, -11.4]} s={[2, 0.6, 1.4]} m={m.stone} />
      {[[0, 2.4, -12.8, 3.4], [-2.6, 1.6, -12.2, 2.6], [2.8, 1.8, -12.4, 2.8], [0.6, 3.6, -13.4, 2.4]].map((s, i) => (
        <mesh key={i} position={[s[0], s[1], s[2]]} scale={0.6 + breach * 0.9} material={dustM}><sphereGeometry args={[s[3], 12, 9]} /></mesh>))}
    </>}
    {/* Shiganshina streets: half-timbered houses flanking the street, market stalls */}
    <House m={m} p={[-11, 0, -9.5]} ry={0.12} /><House m={m} p={[11, 0, -10]} ry={-0.1} w={5.6} />
    <House m={m} p={[-10.5, 0, 2]} ry={0.3} w={4.6} /><House m={m} p={[10.5, 0, 1]} ry={-0.25} w={4.8} />
    <House m={m} p={[-8.5, 0, -11]} ry={0.05} w={4.4} /><House m={m} p={[8.5, 0, -11.5]} ry={-0.05} w={4.4} />
    {[-4.6, 4.6].map((x) => (
      <group key={x} position={[x, 0, 5.8]}>
        <Box p={[0, 1.2, 0]} s={[3.2, 0.9, 1.6]} m={m.wood} />
        <Box p={[-1.4, 2.6, 0]} s={[3.8, 0.12, 2.2]} m={m.roof} />
        <Box p={[-0.8, 1.85, 0.3]} s={[0.7, 0.4, 0.7]} m={m.stone} />
        <Box p={[0.5, 1.85, -0.2]} s={[0.7, 0.4, 0.7]} m={m.gateWood} />
      </group>))}
    <Titan m={m} f={f} />
  </>);
};
export const SetAfter: React.FC<P> = () => null;
