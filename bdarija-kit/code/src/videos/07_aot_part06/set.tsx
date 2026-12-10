// AoT Part 03 set — geography continues Parts 01-02: BOTH gates of Wall Maria breached/open,
// Armored Titan standing in the inner breach (aftermath), refugee camp with canvas tents (centre),
// wooden training ground with rig + harness pole + barracks (left, x≈-16).
// References: shiganshina_damaged(outer/inner breaches) · refugee_camp/shelter tents ·
// trost_district (Rose interior) · military_training_ground (cadet drill) ·
// cadet_uniform_details (harness pole training) · ODM design sheet (gear at hips).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {drawBrick, drawWood, drawSidewalk, drawSign} from '../../engine/look/draw';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null; bedVolume: number; sfx: {src: string; at: number; volume?: number}[]} = {
  voice: 'aot-part06/voiceover.mp3',
  bed: 'aot-part06/background_music_part_06.mp3',
  bedVolume: 0.15,
  sfx: [
    {src: 'aot-part06/sfx/wind_amb.wav', at: 0, volume: 0.06},
    {src: 'aot-part06/sfx/SFX_01_TRAINING_CAMP_AMBIENCE.wav', at: 6.78, volume: 0.07},
    {src: 'aot-part06/sfx/SFX_09_CADET_GROUP_AMBIENCE.wav', at: 9.94, volume: 0.06},
    {src: 'aot-part06/sfx/SFX_03_GROUP_TRAINING_MOVEMENT.wav', at: 16.72, volume: 0.07},
    {src: 'aot-part06/sfx/SFX_06_MIKASA_TRAINING.wav', at: 26.56, volume: 0.08},
    {src: 'aot-part06/sfx/SFX_07_ARMIN_OBSERVATION.wav', at: 32.06, volume: 0.07},
    {src: 'aot-part06/sfx/SFX_08_EREN_TRAINING.wav', at: 39.14, volume: 0.08},
    {src: 'aot-part06/sfx/SFX_15_FRIENDLY_COMPETITION.wav', at: 44.80, volume: 0.06},
    {src: 'aot-part06/sfx/SFX_10_JEAN_CHARACTER_ACCENT.wav', at: 47.54, volume: 0.08},
    {src: 'aot-part06/sfx/SFX_11_CONNIE_LIGHT_MOMENT.wav', at: 52.38, volume: 0.08},
    {src: 'aot-part06/sfx/SFX_12_SASHA_CHARACTER_ACCENT.wav', at: 54.14, volume: 0.08},
    {src: 'aot-part06/sfx/soft_accent.wav', at: 58.28, volume: 0.05},
    {src: 'aot-part06/sfx/SFX_13_REINER_INTRODUCTION.wav', at: 64.72, volume: 0.08},
    {src: 'aot-part06/sfx/SFX_14_BERTHOLDT_INTRODUCTION.wav', at: 76.72, volume: 0.08},
    {src: 'aot-part06/sfx/SFX_15_FRIENDLY_COMPETITION.wav', at: 84.56, volume: 0.06},
    {src: 'aot-part06/sfx/SFX_16_WIND_TRAINING_GROUND.wav', at: 80.00, volume: 0.06},
    {src: 'aot-part06/sfx/SFX_17_FINAL_SUSPENSE.wav', at: 95.78, volume: 0.07},
    {src: 'aot-part06/sfx/SFX_18_AMBIENCE_FADE.wav', at: 104.40, volume: 0.07},
  ],
};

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
  const groundTex = drawSidewalk('#8f8069'); groundTex.repeat.set(90, 55);
  const woodTex = drawWood('#8a6844'); woodTex.repeat.set(2, 2);
  const houseTex = drawBrick('#b99f7e', '#7a6a54'); houseTex.repeat.set(3, 2);
  const sign = (t: string) => drawSign([t], {w: 1024, h: 256, bg: '#eadfc6', fg: '#33241a', font: '900'});
  return {
    wall: new THREE.MeshStandardMaterial({map: wallTex, roughness: 0.95}),
    ground: new THREE.MeshStandardMaterial({map: groundTex, roughness: 1}),
    wood: new THREE.MeshStandardMaterial({map: woodTex, roughness: 0.9}),
    woodDark: new THREE.MeshStandardMaterial({color: '#6e4f30', roughness: 0.95}),
    house: new THREE.MeshStandardMaterial({map: houseTex, roughness: 0.95}),
    roof: new THREE.MeshStandardMaterial({color: '#9a4a32', roughness: 0.9, flatShading: true}),
    stone: new THREE.MeshStandardMaterial({color: '#8d8478', roughness: 1, flatShading: true}),
    gateWood: new THREE.MeshStandardMaterial({map: woodTex, color: '#7a5233', roughness: 0.85}),
    canvas: new THREE.MeshStandardMaterial({color: '#cfc4a8', roughness: 1, flatShading: true}),
    canvas2: new THREE.MeshStandardMaterial({color: '#b8ab8d', roughness: 1, flatShading: true}),
    muscle: new THREE.MeshStandardMaterial({color: '#8e2a1e', roughness: 0.9}),
    muscleDark: new THREE.MeshStandardMaterial({color: '#5e2018', roughness: 0.95}),
    plate: new THREE.MeshStandardMaterial({color: '#c9ab7c', roughness: 0.5, metalness: 0.35, flatShading: true}),
    plateDark: new THREE.MeshStandardMaterial({color: '#a8895c', roughness: 0.6, metalness: 0.3, flatShading: true}),
    bone: new THREE.MeshStandardMaterial({color: '#e6d7c3', roughness: 0.7}),
    hairW: new THREE.MeshStandardMaterial({color: '#e8e4da', roughness: 0.9}),
    dark: new THREE.MeshStandardMaterial({color: '#2c2118', roughness: 1}),
    rope: new THREE.MeshStandardMaterial({color: '#4a3b2a', roughness: 1}),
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
const Post = ({p, h, m, r = 0.16}: {p: [number, number, number]; h: number; m: THREE.Material; r?: number}) =>
  (<mesh position={[p[0], h / 2, p[2]]} material={m}><cylinderGeometry args={[r, r * 1.15, h, 8]} /></mesh>);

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

function Tent({m, p, ry = 0, alt = false}: {m: Mats; p: [number, number, number]; ry?: number; alt?: boolean}) {
  const mat = alt ? m.canvas2 : m.canvas;
  return (<group position={p} rotation={[0, ry, 0]}>
    <Box p={[0, 1.1, 0]} s={[3.6, 2.2, 2.8]} m={mat} />
    <mesh position={[0, 3.1, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1, 1, 0.8]} material={mat}>
      <coneGeometry args={[2.9, 1.9, 4]} />
    </mesh>
    <Box p={[0, 0.9, 1.42]} s={[1.1, 1.8, 0.06]} m={m.dark} />
  </group>);
}

// Armored Titan standing in the breached inner gate (static aftermath silhouette)
function ArmoredStatic({m}: {m: Mats}) {
  return (<group position={[17, 1.8, -16.9]} scale={1.18}>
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
    <group position={[0, 13.9, 0.2]}>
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
    <group position={[3.1, 11.8, 0]} rotation={[-0.35, 0, -0.16]}>
      <mesh position={[0, -2.2, 0]} material={m.muscle}><capsuleGeometry args={[0.9, 3.4, 6, 12]} /></mesh>
      <Box p={[0, -5.6, 0.5]} s={[1.4, 3.4, 0.6]} m={m.plate} />
    </group>
  </group>);
}

// Distant plain Titan advancing through the inner breach (aftermath/loss only)
function Stalker({m, x, sc, t}: {m: Mats; x: number; sc: number; t: number}) {
  const prog = cl((t - 6.44) / 13.5, 0, 1);
  if (!(t > 5.9 && t < 20.5)) return null;
  return (<group position={[x, 0, -19 + prog * 3]} scale={sc}>
    <mesh position={[-0.8, 3, 0]} material={m.muscleDark}><capsuleGeometry args={[0.8, 4, 6, 10]} /></mesh>
    <mesh position={[0.8, 3, 0.3]} material={m.muscleDark}><capsuleGeometry args={[0.8, 4, 6, 10]} /></mesh>
    <mesh position={[0, 8.6, 0]} material={m.muscleDark}><cylinderGeometry args={[1.7, 1.3, 4.6, 10]} /></mesh>
    <mesh position={[0, 12, 0.2]} material={m.bone} scale={[1, 1.2, 1]}><sphereGeometry args={[1.15, 14, 10]} /></mesh>
    <mesh position={[-2, 9.6, 0]} rotation={[0.1, 0, 0.15]} material={m.muscleDark}><capsuleGeometry args={[0.65, 3.4, 6, 9]} /></mesh>
    <mesh position={[2, 9.6, 0]} rotation={[0.1, 0, -0.15]} material={m.muscleDark}><capsuleGeometry args={[0.65, 3.4, 6, 9]} /></mesh>
  </group>);
}

export const SetBefore: React.FC<P> = ({d: m, f}) => {
  const t = f / 30;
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
    {/* Wall Maria: outer gate (x=0) + inner gate (x=17), both breached/open */}
    <Box p={[-21.8, 6.5, -14]} s={[36.4, 13, 3]} m={m.wall} />
    <Box p={[8.55, 6.5, -14]} s={[9.9, 13, 3]} m={m.wall} />
    <Box p={[30.25, 6.5, -14]} s={[19.5, 13, 3]} m={m.wall} />
    <Box p={[0, 11.1, -14]} s={[7.2, 3.8, 3]} m={m.wall} />
    <Box p={[17, 10.75, -14]} s={[7, 4.5, 3]} m={m.wall} />
    {Array.from({length: 25}, (_, i) => <Box key={'p' + i} p={[-48 + i * 4, 13.5, -14]} s={[2.2, 1, 3.4]} m={m.wall} />)}
    <Sign tex={m.signMaria} p={[-4.2, 10.4, -12.4]} />
    <WallRun m={m} z={-32} h={13.5} label={m.signRose} signX={-8} />
    <WallRun m={m} z={-50} h={14} label={m.signSina} signX={-8} />
    {/* broken outer-gate doors (Part 01 continuity) */}
    <group position={[-3.6, 0, -14]} rotation={[0, 2.15, 0.12]}><Box p={[1.8, 4.6, 0]} s={[3.6, 9.2, 0.7]} m={m.gateWood} /></group>
    <group position={[3.4, 0.45, -11.2]} rotation={[-1.5, 0.35, 0]}><Box p={[0, 0, 0]} s={[3.6, 9.2, 0.7]} m={m.gateWood} /></group>
    {/* inner gate: towers, sign, doors flung open, rubble */}
    <Box p={[12.9, 5, -13.2]} s={[1.6, 10, 1.6]} m={m.wall} />
    <Box p={[21.1, 5, -13.2]} s={[1.6, 10, 1.6]} m={m.wall} />
    <Sign tex={m.signInner} p={[17, 9.6, -12.35]} w={7.5} h={1.9} />
    <group position={[13.6, 0, -14]} rotation={[0, 2.05, 0.1]}><Box p={[1.7, 4.25, 0]} s={[3.4, 8.5, 0.7]} m={m.gateWood} /></group>
    <group position={[20.4, 0, -14]} rotation={[0, -1.95, -0.08]}><Box p={[-1.7, 4.25, 0]} s={[3.4, 8.5, 0.7]} m={m.gateWood} /></group>
    <Box p={[15.4, 0.4, -12.4]} s={[2.8, 0.8, 1.8]} m={m.stone} /><Box p={[18.6, 0.35, -12]} s={[2.2, 0.7, 1.5]} m={m.stone} />
    <Box p={[0.2, 0.3, -11.4]} s={[2, 0.6, 1.4]} m={m.stone} />
    {dustSprites(17, -12.4, 0.12, 6, 3)}
    {dustSprites(0, -12.6, 0.1, 5, 3)}
    <ArmoredStatic m={m} />
    <Stalker m={m} x={15.2} sc={1.0} t={t} />
    <Stalker m={m} x={19.4} sc={0.88} t={t} />
    {/* refugee camp tents flanking the central lane */}
    <Tent m={m} p={[-7.5, 0, 7.4]} ry={0.15} /><Tent m={m} p={[7.5, 0, 7.4]} ry={-0.12} alt />
    <Tent m={m} p={[-7.5, 0, 12.2]} ry={-0.1} alt /><Tent m={m} p={[7.5, 0, 12.2]} ry={0.18} />
    <Tent m={m} p={[-7.5, 0, 1.2]} ry={0.3} alt /><Tent m={m} p={[7.5, 0, 1.2]} ry={-0.25} />
    {[[-4.9, 8.9], [4.9, 8.7], [-4.7, 3.4], [4.8, 3.6]].map(([x, z], i) => (
      <Box key={i} p={[x, 0.35, z]} s={[0.9, 0.7, 0.7]} m={i % 2 ? m.gateWood : m.wood} ry={i * 0.7} />))}
    {/* surviving street houses */}
    <House m={m} p={[-11, 0, -9.5]} ry={0.12} tilt={0.045} roofOff={0.5} />
    <House m={m} p={[11, 0, -10]} ry={-0.1} w={5.6} />
    <House m={m} p={[10.5, 0, 1]} ry={-0.25} w={4.8} />
    <House m={m} p={[-8.5, 0, -11]} ry={0.05} w={4.4} tilt={0.07} roofOff={-0.4} />
    <House m={m} p={[8.5, 0, -11.5]} ry={-0.05} w={4.4} />
    {/* barracks behind the training ground */}
    <group position={[-17, 0, -10.5]}>
      <Box p={[0, 2.25, 0]} s={[7, 4.5, 4]} m={m.wood} />
      <mesh position={[0, 5.3, 0]} rotation={[0, Math.PI / 4, 0]} material={m.roof}><coneGeometry args={[5.6, 2.2, 4]} /></mesh>
      <Box p={[-1.8, 1.2, 2.02]} s={[1.2, 2.4, 0.08]} m={m.dark} />
      <Box p={[1.6, 2.8, 2.02]} s={[1.4, 1.1, 0.08]} m={m.dark} />
      <Box p={[-1.8, 2.9, 2.02]} s={[1.2, 1, 0.08]} m={m.dark} />
    </group>
    {/* wooden training rig: 4 posts, beams, platforms, hanging ropes, ladder */}
    <Post p={[-18, 0, -5]} h={7} m={m.woodDark} /><Post p={[-14, 0, -5]} h={7} m={m.woodDark} />
    <Post p={[-18, 0, 0]} h={7} m={m.woodDark} /><Post p={[-14, 0, 0]} h={7} m={m.woodDark} />
    <Box p={[-16, 6.9, -5]} s={[4.6, 0.35, 0.35]} m={m.wood} />
    <Box p={[-16, 6.9, 0]} s={[4.6, 0.35, 0.35]} m={m.wood} />
    <Box p={[-18, 6.9, -2.5]} s={[0.35, 0.35, 5.4]} m={m.wood} />
    <Box p={[-16, 3.4, -2.5]} s={[4.2, 0.18, 4.6]} m={m.wood} />
    <Box p={[-16, 6.35, -2.5]} s={[4.2, 0.18, 4.6]} m={m.wood} />
    {[-17.2, -15.8, -14.4].map((x, i) => (
      <mesh key={i} position={[x, 5.1, -5]} material={m.rope}><cylinderGeometry args={[0.045, 0.045, 2.4, 6]} /></mesh>))}
    {Array.from({length: 7}, (_, i) => <Box key={i} p={[-18.35, 0.7 + i * 0.95, -2.5]} s={[0.1, 0.12, 0.8]} m={m.woodDark} />)}
    {/* A-frame balance-test rigs (training_platform.png): tripod legs + crossbar + hanging ropes */}
    {[[-19.5, -6.5], [-9.5, -6.5]].map(([x, z], ai) => (
      <group key={ai} position={[x, 0, z]}>
        <mesh position={[-1.4, 2.2, 0]} rotation={[0, 0, 0.62]} material={m.woodDark}><cylinderGeometry args={[0.14, 0.17, 5.2, 8]} /></mesh>
        <mesh position={[1.4, 2.2, 0]} rotation={[0, 0, -0.62]} material={m.woodDark}><cylinderGeometry args={[0.14, 0.17, 5.2, 8]} /></mesh>
        <mesh position={[0, 2.2, -1.3]} rotation={[0.62, 0, 0]} material={m.woodDark}><cylinderGeometry args={[0.14, 0.17, 5.2, 8]} /></mesh>
        <Box p={[0, 4.35, 0]} s={[2.2, 0.3, 0.3]} m={m.wood} />
        <mesh position={[-0.5, 3.2, 0]} material={m.rope}><cylinderGeometry args={[0.04, 0.04, 2.0, 6]} /></mesh>
        <mesh position={[0.5, 3.2, 0]} material={m.rope}><cylinderGeometry args={[0.04, 0.04, 2.0, 6]} /></mesh>
        <Box p={[0, 2.1, 0]} s={[1.1, 0.12, 0.5]} m={m.wood} />
      </group>))}
    {/* harness training frame + ropes (Shot 10) */}
    <Post p={[-13.3, 0, 0.55]} h={3.6} m={m.woodDark} r={0.13} />
    <Post p={[-11.7, 0, 0.55]} h={3.6} m={m.woodDark} r={0.13} />
    <Box p={[-12.5, 3.55, 0.55]} s={[2.1, 0.22, 0.3]} m={m.wood} />
    <mesh position={[-12.85, 2.35, 0.62]} material={m.rope}><cylinderGeometry args={[0.035, 0.035, 2.1, 6]} /></mesh>
    <mesh position={[-12.15, 2.35, 0.62]} material={m.rope}><cylinderGeometry args={[0.035, 0.035, 2.1, 6]} /></mesh>
    <Box p={[-12.5, 0.18, 0.55]} s={[1.6, 0.36, 1.2]} m={m.stone} />
  </>);
};
export const SetAfter: React.FC<P> = () => null;
