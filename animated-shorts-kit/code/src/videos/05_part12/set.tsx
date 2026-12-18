// Part 12 set: Full 3D cinematic Trost environments with Pure Titans, Maneuver Gear, atmospheric effects.
// NO CAPTIONS anywhere. Ending: slow down -> music fade -> darken -> black -> end text.
import React, {useMemo, useEffect, useRef} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import {drawBrick, drawSidewalk} from '../../engine/look/draw';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {shotAt} from '../../engine/core/clock';
import {SHOT_REAL, END_REAL, VOICE_END} from './timeline';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null; bedVolume: number; sfx: {src: string; at: number; volume?: number}[]} = {
  voice: 'part12/voiceover.mp3',
  bed: 'part12/background_music.mp3',
  bedVolume: 0.14,
  sfx: [
    {src: 'part12/sfx/part12_distant_alarm.wav', at: SHOT_REAL.stunned, volume: 0.06},
    {src: 'part12/sfx/part12_rooftop_wind.wav', at: SHOT_REAL.stunned, volume: 0.05},
    {src: 'part12/sfx/part12_rooftop_footsteps.wav', at: SHOT_REAL.focus + 2, volume: 0.07},
    {src: 'part12/sfx/SFX_17_FINAL_SUSPENSE.wav', at: SHOT_REAL.mikasa, volume: 0.07},
    {src: 'part12/sfx/part12_tension_riser.wav', at: SHOT_REAL.intercut, volume: 0.06},
    {src: 'part12/sfx/SFX_18_AMBIENCE_FADE.wav', at: SHOT_REAL.final + 10, volume: 0.05},
  ],
};

export const useSetData = () => useMats();

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V3 = [number, number, number];

// Titan positions (distant, non-graphic)
const TITAN_ROOF: V3 = [8, 12, -35];
const TITAN_STREET: V3 = [-12, 8, -28];
const EREN_LAST: V3 = [0, 0, -3];

const cl01 = (x: number) => Math.min(1, Math.max(0, x));
const ez = (t: number) => { t = cl01(t); return t * t * (3 - 2 * t); };
const smoother = (t: number) => { t = cl01(t); return t * t * t * (t * (t * 6 - 15) + 10); };

function rng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

// ============================================================
// PURE TITAN - Detailed 3D model from pure_titan.png reference
// ============================================================
const PureTitan: React.FC<{pos: V3; scale?: number; f: number; variant?: number}> = ({pos, scale = 1, f, variant = 0}) => {
  const mats = useMemo(() => {
    const skinColor = variant === 0 ? '#a87c52' : variant === 1 ? '#967048' : '#8a6540';
    const darkColor = variant === 0 ? '#3a2818' : variant === 1 ? '#332418' : '#2d2015';
    return {
      skin: lookToon({color: skinColor, roughness: 0.85}),
      dark: lookToon({color: darkColor, roughness: 0.9}),
      teeth: lookToon({color: '#e8dcc8', roughness: 0.7}),
      eye: lookToon({color: '#1a1008', roughness: 0.5}),
      steam: lookToon({color: '#eef3f8', transparent: true, opacity: 0.3, depthWrite: false}),
    };
  }, [variant]);

  const t = f / 30;
  const breathe = Math.sin(t * 0.7) * 0.08;
  const sway = Math.sin(t * 0.35 + variant * 2.1) * 0.12;
  const steamPuff = (Math.sin(t * 2.5 + variant * 3) * 0.5 + 0.5) * 0.4;

  return (
    <group position={pos} scale={scale} rotation={[0, sway * 0.05, 0]}>
      {/* Steam from shoulders/neck */}
      <group position={[0, 14.5, 0]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[Math.sin(t * 1.2 + i) * 0.8, i * 0.7, Math.cos(t * 1.2 + i) * 0.8]} scale={0.6 + steamPuff * 0.8}>
            <sphereGeometry args={[1, 12, 10]} />
            <meshBasicMaterial color="#eef3f8" transparent opacity={0.25 * steamPuff} depthWrite={false} />
          </mesh>
        ))}
      </group>

      {/* Legs */}
      <mesh position={[-1.8 * scale, 3.5 * scale, 0]} material={mats.skin}>
        <capsuleGeometry args={[1.1 * scale, 5.5 * scale, 8, 16]} />
      </mesh>
      <mesh position={[1.8 * scale, 3.5 * scale, 0]} material={mats.skin}>
        <capsuleGeometry args={[1.1 * scale, 5.5 * scale, 8, 16]} />
      </mesh>

      {/* Torso */}
      <mesh position={[0, 10.5 * scale, 0]} scale={[1.3 * scale, 1.4 * scale, 0.9 * scale]} material={mats.skin}>
        <sphereGeometry args={[3.2, 24, 18]} />
      </mesh>

      {/* Arms - variant 0: reaching, variant 1: hanging, variant 2: forward */}
      <group position={[-4.2 * scale, 11.5 * scale, 0]} rotation={variant === 0 ? [0.2, 0, 0.6 + breathe] : variant === 1 ? [-0.3, 0, 0.4] : [0.5, 0, 0.2]}>
        <mesh position={[0, -2.8 * scale, 0]} material={mats.skin}><capsuleGeometry args={[0.9 * scale, 4.2 * scale, 6, 14]} /></mesh>
        <mesh position={[0, -6.2 * scale, 0.2 * scale]} scale={[1.2, 0.9, 1]} material={mats.skin}><sphereGeometry args={[1.1 * scale, 16, 12]} /></mesh>
        {[-0.5, 0, 0.5].map((x, i) => (
          <mesh key={i} position={[x * scale, -7.2 * scale, 0.3 * scale]} rotation={[0.4, 0, x * 0.3]} material={mats.dark}>
            <capsuleGeometry args={[0.25 * scale, 0.9 * scale, 4, 10]} />
          </mesh>
        ))}
      </group>
      <group position={[4.2 * scale, 11.5 * scale, 0]} rotation={variant === 0 ? [0.2, 0, -0.6 - breathe] : variant === 1 ? [-0.3, 0, -0.4] : [0.5, 0, -0.2]}>
        <mesh position={[0, -2.8 * scale, 0]} material={mats.skin}><capsuleGeometry args={[0.9 * scale, 4.2 * scale, 6, 14]} /></mesh>
        <mesh position={[0, -6.2 * scale, 0.2 * scale]} scale={[1.2, 0.9, 1]} material={mats.skin}><sphereGeometry args={[1.1 * scale, 16, 12]} /></mesh>
        {[-0.5, 0, 0.5].map((x, i) => (
          <mesh key={i} position={[x * scale, -7.2 * scale, 0.3 * scale]} rotation={[0.4, 0, x * 0.3]} material={mats.dark}>
            <capsuleGeometry args={[0.25 * scale, 0.9 * scale, 4, 10]} />
          </mesh>
        ))}
      </group>

      {/* Neck */}
      <mesh position={[0, 13.5 * scale, 0]} material={mats.skin}>
        <capsuleGeometry args={[1.0 * scale, 1.8 * scale, 8, 14]} />
      </mesh>

      {/* Head */}
      <group position={[0, 15.2 * scale, 0.3 * scale]}>
        <mesh scale={[1.15 * scale, 1.2 * scale, 1.0 * scale]} material={mats.skin}>
          <sphereGeometry args={[2.6, 28, 20]} />
        </mesh>
        {/* Face details - stylized but detailed */}
        <group position={[0, 0.4 * scale, 2.4 * scale]}>
          {/* Eye sockets */}
          {[-0.85, 0.85].map((x, i) => (
            <group key={i} position={[x * scale, 0.2 * scale, 0]}>
              <mesh scale={[0.7, 0.5, 0.4]} material={mats.dark}><sphereGeometry args={[1, 16, 12]} /></mesh>
              <mesh position={[0, 0, 0.45 * scale]} scale={[0.35, 0.35, 0.2]} material={mats.eye}><sphereGeometry args={[1, 12, 10]} /></mesh>
            </group>
          ))}
          {/* Nose */}
          <mesh position={[0, -0.4 * scale, 2.2 * scale]} rotation={[0.3, 0, 0]} scale={[0.6, 0.4, 0.7]} material={mats.skin}>
            <sphereGeometry args={[1, 12, 10]} />
          </mesh>
          {/* Mouth */}
          <mesh position={[0, -1.3 * scale, 2.3 * scale]} rotation={[0.15, 0, 0]} material={mats.dark}>
            <boxGeometry args={[1.6 * scale, 0.4 * scale, 0.3 * scale]} />
          </mesh>
          {/* Teeth hint */}
          <mesh position={[0, -1.5 * scale, 2.35 * scale]} rotation={[0.2, 0, 0]} material={mats.teeth}>
            <boxGeometry args={[1.3 * scale, 0.25 * scale, 0.15 * scale]} />
          </mesh>
          {/* Ear hints */}
          {[-1.5, 1.5].map((x, i) => (
            <mesh key={i} position={[x * scale, 0.3 * scale, 0.5 * scale]} rotation={[0, 0, x * 0.2]} scale={[0.5, 0.7, 0.3]} material={mats.skin}>
              <sphereGeometry args={[1, 10, 8]} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
};

// ============================================================
// 3D MANEUVER GEAR - Complete harness, canisters, launchers, cables, hooks, blades, gas effects
// ============================================================
type GearProps = {f: number; active?: boolean; who: string};
const ManeuverGear: React.FC<GearProps> = ({f, active = false, who}) => {
  const mats = useMemo(() => ({
    leather: lookToon({color: '#2a1a0e', roughness: 0.9}),
    metal: lookToon({color: '#5a5a5a', roughness: 0.4, metalness: 0.8}),
    metalDark: lookToon({color: '#3a3a3a', roughness: 0.3, metalness: 0.9}),
    brass: lookToon({color: '#b8860b', roughness: 0.3, metalness: 0.7}),
    gas: lookToon({color: '#ffffff', transparent: true, opacity: 0.4, depthWrite: false}),
    blade: lookToon({color: '#c0c0c0', roughness: 0.2, metalness: 0.95}),
    cable: lookToon({color: '#2a2a2a', roughness: 0.6}),
  }), []);

  const t = f / 30;
  const gasPulse = active ? (Math.sin(t * 15) * 0.5 + 0.5) * 0.6 : 0;
  const cableSway = active ? Math.sin(t * 8) * 0.15 : 0;

  // Character-specific offsets
  const isArmin = who === 'armin';
  const isMikasa = who === 'mikasa';
  const hScale = isArmin ? 0.92 : isMikasa ? 0.95 : 1.0;

  return (
    <group scale={hScale}>
      {/* Waist harness */}
      <group position={[0, 1.05, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.leather}>
          <torusGeometry args={[0.55, 0.08, 8, 16]} />
        </mesh>
        <mesh position={[0, 0.12, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.leather}>
          <torusGeometry args={[0.55, 0.06, 8, 16]} />
        </mesh>
        {/* Back plate */}
        <mesh position={[0, 0, -0.35]} scale={[1.1, 1.3, 0.15]} material={mats.leather}>
          <boxGeometry args={[1, 1, 1]} />
        </mesh>
        {/* Front buckle */}
        <mesh position={[0, 0, 0.4]} scale={[0.3, 0.25, 0.1]} material={mats.metal}>
          <boxGeometry args={[1, 1, 1]} />
        </mesh>
      </group>

      {/* Leg straps */}
      {[-0.25, 0.25].map((x) => (
        <group key={x} position={[x, 0.6, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.leather}>
            <torusGeometry args={[0.22, 0.05, 6, 12]} />
          </mesh>
          <mesh position={[0, -0.4, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.leather}>
            <torusGeometry args={[0.22, 0.05, 6, 12]} />
          </mesh>
        </group>
      ))}

      {/* Gas canisters - LEFT and RIGHT */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.65, 1.0, -0.15]}>
          {/* Canister body */}
          <mesh position={[0, -0.8, 0]} material={mats.metal}>
            <cylinderGeometry args={[0.22, 0.22, 1.6, 16]} />
          </mesh>
          {/* Canister caps */}
          <mesh position={[0, 0, 0]} material={mats.brass}>
            <cylinderGeometry args={[0.25, 0.25, 0.15, 12]} />
          </mesh>
          <mesh position={[0, -1.6, 0]} material={mats.brass}>
            <cylinderGeometry args={[0.25, 0.25, 0.15, 12]} />
          </mesh>
          {/* Valve on top */}
          <mesh position={[0, 0.1, 0]} scale={[0.12, 0.15, 0.12]} material={mats.brass}>
            <boxGeometry args={[1, 1, 1]} />
          </mesh>
          {/* Gas release effect */}
          {active && gasPulse > 0.1 && (
            <group position={[0, 0.15, 0]}>
              {[0, 1, 2].map((i) => (
                <mesh key={i} position={[(Math.random() - 0.5) * 0.1, -i * 0.15 * gasPulse, (Math.random() - 0.5) * 0.1]} scale={0.15 * gasPulse * (1 - i * 0.2)}>
                  <sphereGeometry args={[1, 8, 6]} />
                  <meshBasicMaterial color="#ffffff" transparent opacity={0.5 * gasPulse * (1 - i * 0.3)} depthWrite={false} />
                </mesh>
              ))}
            </group>
          )}
        </group>
      ))}

      {/* Launchers / Grappling hook mechanisms - on hips */}
      {[-1, 1].map((side) => (
        <group key={'launcher' + side} position={[side * 0.75, 0.7, 0.1]} rotation={[0, 0, side * -0.3]}>
          {/* Housing */}
          <mesh position={[0, -0.2, 0]} scale={[0.35, 0.5, 0.25]} material={mats.metalDark}>
            <boxGeometry args={[1, 1, 1]} />
          </mesh>
          {/* Trigger */}
          <mesh position={[side * 0.15, -0.45, 0.15]} scale={[0.08, 0.15, 0.08]} material={mats.brass}>
            <boxGeometry args={[1, 1, 1]} />
          </mesh>
          {/* Cable exit */}
          <mesh position={[0, -0.5, 0]} scale={[0.06, 0.06, 0.1]} material={mats.metal}>
            <cylinderGeometry args={[1, 1, 1, 8]} />
          </mesh>
        </group>
      ))}

      {/* Blades - stored on hips (spare) and in hands when active */}
      {[-1, 1].map((side) => (
        <group key={'blade' + side} position={[side * 0.55, 0.3, -0.25]} rotation={[0, 0, side * 0.15]}>
          {/* Sheath */}
          <mesh position={[0, -0.3, 0]} scale={[0.1, 0.6, 0.04]} material={mats.leather}>
            <boxGeometry args={[1, 1, 1]} />
          </mesh>
          {/* Blade in sheath (hilt visible) */}
          <mesh position={[0, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.08, 0.08, 0.15]} material={mats.metal}>
            <cylinderGeometry args={[1, 1, 1, 8]} />
          </mesh>
        </group>
      ))}

      {/* Active cables when maneuvering */}
      {active && (
        <group>
          {[-1, 1].map((side, si) => (
            <group key={'cable' + side}>
              {[0, 1, 2, 3, 4, 5].map((seg) => (
                <mesh
                  key={seg}
                  position={[
                    side * (0.75 + seg * 1.2 * Math.cos(t * 2 + si + seg * 0.5)) * cableSway,
                    0.7 - seg * 0.8,
                    0.1 - seg * 2.5
                  ]}
                  rotation={[Math.PI / 2 + seg * 0.1, 0, side * 0.05]}
                  scale={[0.025, 0.025, 2.5]}
                  material={mats.cable}
                >
                  <cylinderGeometry args={[1, 1, 1, 6]} />
                </mesh>
              ))}
              {/* Hook at end */}
              <mesh
                position={[side * 7, -3.5, -12.5]}
                rotation={[0, 0, Math.PI / 4]}
                scale={0.3}
                material={mats.metalDark}
              >
                <group>
                  <mesh position={[0, 0, 0]}><torusGeometry args={[0.5, 0.1, 8, 12]} /></mesh>
                  <mesh position={[0.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}><coneGeometry args={[0.15, 0.6, 6]} /></mesh>
                </group>
              </mesh>
            </group>
          ))}
        </group>
      )}
    </group>
  );
};

// ============================================================
// ENVIRONMENTS - Trost rooftops, streets, buildings
// ============================================================

// Rooftop slab with damage
const Rooftop: React.FC<{f: number; damaged?: boolean}> = ({f, damaged = false}) => {
  const mats = useMats();
  const roofMat = useMemo(() => {
    const t = drawBrick('#8b6d52', '#6b533d');
    t.repeat.set(24, 20);
    return lookToon({map: t});
  }, []);
  const debrisMat = useMemo(() => lookToon({color: '#4a3a2a', roughness: 0.95}), []);

  return (
    <group position={[0, -1.5, -8]}>
      {/* Main roof slab */}
      <mesh material={roofMat} receiveShadow>
        <boxGeometry args={[70, 3, 50]} />
      </mesh>
      {/* Parapets */}
      <mesh position={[-34, 1.5, 17]} material={mats.stone} castShadow>
        <boxGeometry args={[68, 3, 1]} />
      </mesh>
      <mesh position={[-34, 1.5, -33]} material={mats.stone} castShadow>
        <boxGeometry args={[68, 3, 1]} />
      </mesh>
      <mesh position={[-34, 1.5, -8]} rotation={[0, Math.PI / 2, 0]} material={mats.stone} castShadow>
        <boxGeometry args={[40, 3, 1]} />
      </mesh>
      <mesh position={[34, 1.5, -8]} rotation={[0, Math.PI / 2, 0]} material={mats.stone} castShadow>
        <boxGeometry args={[40, 3, 1]} />
      </mesh>

      {damaged && (
        <group>
          {/* Impact crater */}
          <mesh position={[0, 0.03, -5]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[3, 32]} />
            <meshBasicMaterial color="#1a120a" />
          </mesh>
          <mesh position={[-4, 0.03, -2]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[1.5, 24]} />
            <meshBasicMaterial color="#2a1d12" />
          </mesh>
          {/* Debris pieces */}
          {[...Array(12)].map((_, i) => {
            const r = rng(100 + i);
            return (
              <mesh
                key={i}
                position={[-6 + r() * 12, 0.1, -8 + r() * 8]}
                rotation={[r() * 0.5, r() * 3, r() * 0.3]}
                material={debrisMat}
                castShadow
              >
                <boxGeometry args={[0.6 + r() * 0.8, 0.15, 0.4 + r() * 0.6]} />
              </mesh>
            );
          })}
          {/* Broken tiles */}
          {[...Array(8)].map((_, i) => {
            const r = rng(200 + i);
            return (
              <mesh
                key={'tile' + i}
                position={[-8 + r() * 16, 0.05, -10 + r() * 10]}
                rotation={[Math.PI / 2, r() * 3, 0]}
                material={roofMat}
              >
                <planeGeometry args={[0.8 + r() * 0.6, 0.8 + r() * 0.6]} />
              </mesh>
            );
          })}
        </group>
      )}

      {/* Chimneys / vents */}
      {[[-28, -25], [26, -22], [-10, 12], [15, -15]].map(([x, z], i) => (
        <group key={i} position={[x, 0.5, z]}>
          <mesh position={[0, 1.2, 0]} material={mats.brickD} castShadow>
            <boxGeometry args={[1.2, 2.4, 1.2]} />
          </mesh>
          <mesh position={[0, 2.7, 0]} material={mats.red} castShadow>
            <coneGeometry args={[0.8, 1.2, 6]} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// Street environment
const Street: React.FC<{f: number}> = ({f}) => {
  const mats = useMats();
  const streetMat = useMemo(() => {
    const t = drawSidewalk('#5a5045', '#4a4035');
    t.repeat.set(40, 8);
    return lookToon({map: t});
  }, []);
  const bldgMat = useMemo(() => {
    const t = drawBrick('#7a6550', '#5a4a3a');
    t.repeat.set(8, 12);
    return lookToon({map: t});
  }, []);

  return (
    <group>
      {/* Street surface */}
      <mesh position={[0, -0.1, -10]} rotation={[-Math.PI / 2, 0, 0]} material={streetMat} receiveShadow>
        <planeGeometry args={[35, 60]} />
      </mesh>

      {/* Buildings lining street - LEFT */}
      {[...Array(6)].map((_, i) => (
        <group key={'bldgL' + i} position={[-22, 0, -38 + i * 10]}>
          <mesh position={[0, 6, 0]} scale={[6, 12, 8]} material={bldgMat} castShadow receiveShadow>
            <boxGeometry args={[1, 1, 1]} />
          </mesh>
          {/* Windows */}
          {[...Array(4)].map((_, j) => (
            <mesh key={j} position={[-2.8, 2 + j * 3, 4.1]} scale={[0.8, 1.2, 0.1]} material={lookToon({color: '#1a1a2a', roughness: 0.1})}>
              <boxGeometry args={[1, 1, 1]} />
            </mesh>
          ))}
          {[...Array(4)].map((_, j) => (
            <mesh key={j} position={[2.8, 2 + j * 3, 4.1]} scale={[0.8, 1.2, 0.1]} material={lookToon({color: '#1a1a2a', roughness: 0.1})}>
              <boxGeometry args={[1, 1, 1]} />
            </mesh>
          ))}
          {/* Roof */}
          <mesh position={[0, 12.5, 0]} scale={[7, 1, 9]} material={mats.red} castShadow>
            <boxGeometry args={[1, 1, 1]} />
          </mesh>
        </group>
      ))}

      {/* Buildings lining street - RIGHT */}
      {[...Array(6)].map((_, i) => (
        <group key={'bldgR' + i} position={[22, 0, -38 + i * 10]}>
          <mesh position={[0, 6, 0]} scale={[6, 12, 8]} material={bldgMat} castShadow receiveShadow>
            <boxGeometry args={[1, 1, 1]} />
          </mesh>
          {[...Array(4)].map((_, j) => (
            <mesh key={j} position={[-2.8, 2 + j * 3, 4.1]} scale={[0.8, 1.2, 0.1]} material={lookToon({color: '#1a1a2a', roughness: 0.1})}>
              <boxGeometry args={[1, 1, 1]} />
            </mesh>
          ))}
          {[...Array(4)].map((_, j) => (
            <mesh key={j} position={[2.8, 2 + j * 3, 4.1]} scale={[0.8, 1.2, 0.1]} material={lookToon({color: '#1a1a2a', roughness: 0.1})}>
              <boxGeometry args={[1, 1, 1]} />
            </mesh>
          ))}
          <mesh position={[0, 12.5, 0]} scale={[7, 1, 9]} material={mats.red} castShadow>
            <boxGeometry args={[1, 1, 1]} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// Wall Rose + Gate backdrop
const WallRose: React.FC<{f: number}> = ({f}) => {
  const mats = useMats();
  const wallMat = useMemo(() => {
    const t = drawBrick('#b8956a', '#9a7a5a');
    t.repeat.set(60, 10);
    return lookToon({map: t});
  }, []);
  const gateSign = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 256;
    const g = c.getContext('2d')!;
    g.fillStyle = '#f2e3c0'; g.fillRect(0, 0, 1024, 256);
    g.lineWidth = 18; g.strokeStyle = '#7a4a2a'; g.strokeRect(10, 10, 1004, 236);
    g.fillStyle = '#3a2a1a'; g.font = '900 150px "Noto Sans Arabic", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('تروست', 512, 138);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return lookToon({map: tex});
  }, []);

  return (
    <group position={[0, 0, -40]}>
      {/* Main wall */}
      <mesh position={[0, 11, 0]} scale={[120, 22, 3]} material={wallMat} castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
      </mesh>
      {/* Battlements */}
      {[...Array(40)].map((_, i) => (
        <mesh key={i} position={[-57 + i * 3, 22.5, 0]} scale={[1.2, 3, 3.5]} material={mats.stone} castShadow>
          <boxGeometry args={[1, 1, 1]} />
        </mesh>
      ))}
      {/* Gatehouse */}
      <group position={[0, 0, 2]}>
        {[-4.5, 4.5].map((x, i) => (
          <group key={i}>
            <mesh position={[x, 9, 0]} scale={[1.8, 18, 2]} material={mats.stone} castShadow>
              <boxGeometry args={[1, 1, 1]} />
            </mesh>
            <mesh position={[x, 18.5, 0]} scale={[2.2, 1, 2.5]} material={mats.stone} castShadow>
              <boxGeometry args={[1, 1, 1]} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 17.5, 0.5]} scale={[12, 2, 1.5]} material={mats.trim} castShadow>
          <boxGeometry args={[1, 1, 1]} />
        </mesh>
        <mesh position={[0, 15.5, 1.5]} material={gateSign}>
          <planeGeometry args={[6, 1.5]} />
        </mesh>
      </group>
    </group>
  );
};

// Colossal Titan distant silhouette
const ColossalSilhouette: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  const sway = Math.sin(t * 0.15) * 0.05;
  const steam = (Math.sin(t * 0.8) * 0.5 + 0.5) * 0.6;

  return (
    <group position={[0, 0, -55]} rotation={[0, 0, sway]}>
      {/* Legs */}
      <mesh position={[-4, 18, 0]} material={lookToon({color: '#3a2a1a'})}>
        <capsuleGeometry args={[2.5, 12, 8, 16]} />
      </mesh>
      <mesh position={[4, 18, 0]} material={lookToon({color: '#3a2a1a'})}>
        <capsuleGeometry args={[2.5, 12, 8, 16]} />
      </mesh>
      {/* Torso */}
      <mesh position={[0, 38, 0]} scale={[1, 1.3, 0.6]} material={lookToon({color: '#4a3a2a'})}>
        <sphereGeometry args={[8, 24, 18]} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 52, 0]} scale={[1, 1.1, 0.5]} material={lookToon({color: '#3a2a1a'})}>
        <sphereGeometry args={[6, 24, 18]} />
      </mesh>
      {/* Arms - crossed/raised */}
      <group position={[-10, 40, 0]} rotation={[0, 0, 0.3]}>
        <mesh position={[0, -5, 0]} material={lookToon({color: '#3a2a1a'})}>
          <capsuleGeometry args={[1.8, 8, 6, 14]} />
        </mesh>
      </group>
      <group position={[10, 40, 0]} rotation={[0, 0, -0.3]}>
        <mesh position={[0, -5, 0]} material={lookToon({color: '#3a2a1a'})}>
          <capsuleGeometry args={[1.8, 8, 6, 14]} />
        </mesh>
      </group>
      {/* Steam clouds */}
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          position={[Math.sin(t * 0.5 + i) * 4, 55 + i * 3, Math.cos(t * 0.5 + i) * 3]}
          scale={2 + steam * 1.5}
          material={{...lookToon({color: '#eef3f8'}), transparent: true, opacity: 0.25 * steam, depthWrite: false}}
        >
          <sphereGeometry args={[1, 16, 12]} />
        </mesh>
      ))}
    </group>
  );
};

// Atmospheric clouds/smoke
const Atmosphere: React.FC<{f: number; shot: string}> = ({f, shot}) => {
  const t = f / 30;
  const isFinal = shot === 'final';
  const isEvac = shot === 'evac';

  const smoke = useMemo(() => {
    const r = rng(500);
    return Array.from({length: isFinal ? 25 : 18}).map((_, i) => ({
      x: -18 + (i % 6) * 7 + r() * 2,
      z: -20 - r() * 15,
      s: 1.5 + r() * 2.5,
      ph: r() * 6.28,
      y: 2 + r() * 4,
    }));
  }, []);

  const intensity = isFinal ? 1.0 : isEvac ? 0.7 : 0.5;

  return (
    <group>
      {smoke.map((p, i) => {
        const cyc = ((t * 0.12 + p.ph) % 3) / 3;
        const y = p.y + cyc * 6;
        const op = 0.35 * intensity * (1 - cyc * 0.5);
        return (
          <mesh
            key={i}
            position={[p.x, y, p.z]}
            scale={p.s * (0.7 + cyc * 0.8)}
          >
            <sphereGeometry args={[1, 14, 12]} />
            <meshBasicMaterial color="#bcc5cc" transparent opacity={op} depthWrite={false} />
          </mesh>
        );
      })}
    </group>
  );
};

// ============================================================
// ENDING SEQUENCE: Slow down -> music fade -> darken -> black -> end text
// ============================================================
const EndingOverlay: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  const endStart = VOICE_END; // ~89.9s
  const endDur = 8; // 8 seconds for full ending sequence
  const prog = cl01((t - endStart) / endDur);

  if (prog <= 0) return null;

  // Phase 1: Slow down (0-2s) - handled by camera
  // Phase 2: Music fade (0-4s) - handled by audio
  // Phase 3: Darken image (2-5s)
  // Phase 4: Fade to black (4-6s)
  // Phase 5: Fade in text (6-8s)

  const darkenProg = cl01((prog * endDur - 2) / 3); // 2-5s
  const blackProg = cl01((prog * endDur - 5) / 2);  // 5-7s
  const textProg = cl01((prog * endDur - 6.5) / 2); // 6.5-8.5s

  const overlayOpacity = Math.min(1, darkenProg + blackProg);
  const textOpacity = smoother(textProg);

  if (overlayOpacity <= 0 && textOpacity <= 0) return null;

  return (
    <>
      {/* Darken overlay */}
      {overlayOpacity > 0 && (
        <mesh position={[0, 0, -0.1]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[200, 200]} />
          <meshBasicMaterial color="#000000" transparent opacity={overlayOpacity} depthWrite={false} />
        </mesh>
      )}
      {/* End text - rendered as 3D text meshes */}
      {textOpacity > 0 && (
        <group position={[0, 2, -5]} scale={textOpacity}>
          {/* Arabic text: "يتبع في الجزء 13" */}
          <mesh position={[0, 1.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <textGeometry
              text="يتبع في الجزء 13"
              options={{
                font: undefined, // Will use default
                size: 0.8,
                height: 0.05,
                curveSegments: 12,
              }}
            />
            <meshBasicMaterial color="#ffffff" transparent opacity={textOpacity} />
          </mesh>
          {/* English text: "FOLLOW WHATABOUTBDARIJA" */}
          <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <textGeometry
              text="FOLLOW WHATABOUTBDARIJA"
              options={{
                font: undefined,
                size: 0.45,
                height: 0.04,
                curveSegments: 10,
              }}
            />
            <meshBasicMaterial color="#cccccc" transparent opacity={textOpacity} />
          </mesh>
        </group>
      )}
    </>
  );
};

// Helper for text geometry (Three.js TextGeometry would need font loading)
// Using a simple canvas texture approach instead
const EndText: React.FC<{opacity: number}> = ({opacity}) => {
  const texRef = useRef<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 512;
    const g = c.getContext('2d')!;
    g.fillStyle = '#00000000'; g.fillRect(0, 0, 1024, 512);
    // Arabic
    g.fillStyle = '#ffffff'; g.font = 'bold 72px "Noto Sans Arabic", "Amiri", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('يتبع في الجزء 13', 512, 180);
    // English
    g.fillStyle = '#cccccc'; g.font = 'bold 48px "Arial", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('FOLLOW WHATABOUTBDARIJA', 512, 320);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    texRef.current = tex;
  }, []);

  if (!texRef.current || opacity <= 0) return null;

  return (
    <mesh position={[0, 1.5, -8]} rotation={[-Math.PI / 2, 0, 0]} scale={[12, 6, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={texRef.current} transparent opacity={opacity} depthWrite={false} />
    </mesh>
  );
};

const EndingSequence: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  const endStart = VOICE_END;
  const endDur = 8;
  const prog = cl01((t - endStart) / endDur);

  if (prog <= 0) return null;

  const textDelay = 6.5;
  const textProg = smoother(cl01((t - endStart - textDelay) / 2));

  return (
    <>
      {/* Full screen darken */}
      <mesh position={[0, 0, 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[200, 200]} />
        <meshBasicMaterial color="#000000" transparent opacity={Math.min(1, prog * 1.5)} depthWrite={false} />
      </mesh>
      {/* End text */}
      <EndText opacity={textProg} />
    </>
  );
};

// ============================================================
// MAIN SET COMPONENTS
// ============================================================

export const SetBefore: React.FC<P> = ({d, f, st, cam}) => {
  const shot = shotAt(f).name;
  const t = f / 30;

  // Determine which environment to show based on shot
  const showRooftop = ['stunned', 'rooftops', 'focus', 'intercut', 'final'].includes(shot);
  const showStreet = shot === 'evac';
  const showMikasaRoof = ['mikasa', 'intercut', 'final'].includes(shot);
  const damaged = ['stunned', 'focus'].includes(shot);

  return (
    <>
      {/* Sky dome */}
      <mesh position={[0, 20, -20]} rotation={[-Math.PI / 2, 0, 0]}>
        <sphereGeometry args={[200, 32, 32]} />
        <meshBasicMaterial color="#2a2d3a" side={THREE.BackSide} />
      </mesh>

      {/* Distant clouds */}
      <Atmosphere f={f} shot={shot} />

      {/* Wall Rose + Gate - always visible in distance */}
      <WallRose f={f} />

      {/* Colossal Titan silhouette - always in far distance */}
      <ColossalSilhouette f={f} />

      {/* Pure Titans in specific shots */}
      {shot === 'stunned' && <PureTitan pos={TITAN_ROOF} scale={1.2} f={f} variant={0} />}
      {shot === 'rooftops' && (
        <>
          <PureTitan pos={[15, 10, -40]} scale={1.0} f={f} variant={1} />
          <PureTitan pos={[-18, 11, -38]} scale={0.9} f={f} variant={2} />
        </>
      )}
      {shot === 'evac' && (
        <>
          <PureTitan pos={TITAN_STREET} scale={1.1} f={f} variant={1} />
          <PureTitan pos={[20, 9, -30]} scale={0.85} f={f} variant={2} />
        </>
      )}

      {/* Environments per shot */}
      {showRooftop && <Rooftop f={f} damaged={damaged} />}
      {showStreet && <Street f={f} />}
      {showMikasaRoof && shot !== 'evac' && <Rooftop f={f} damaged={false} />}

      {/* Ending sequence overlay */}
      <EndingSequence f={f} />
    </>
  );
};

export const SetAfter: React.FC<P> = ({d, f, st, cam}) => {
  // Additional particle effects, lens flares, etc.
  const shot = shotAt(f).name;
  const t = f / 30;

  // Steam puffs near Titans
  if (shot === 'stunned') {
    const lt = t - SHOT_REAL.stunned;
    return (
      <group position={[8, 14, -35]}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[Math.sin(t * 1.5 + i) * 1.2, 2 + i * 0.8, Math.cos(t * 1.5 + i) * 1.2]} scale={0.8 + Math.sin(t * 2 + i) * 0.3}>
            <sphereGeometry args={[1, 10, 8]} />
            <meshBasicMaterial color="#f0f4f8" transparent opacity={0.3} depthWrite={false} />
          </mesh>
        ))}
      </group>
    );
  }

  if (shot === 'evac') {
    return (
      <group position={TITAN_STREET}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[Math.sin(t * 1.2 + i * 2) * 1.5, 10 + i * 1.5, Math.cos(t * 1.2 + i * 2) * 1.5]} scale={1.2}>
            <sphereGeometry args={[1, 12, 10]} />
            <meshBasicMaterial color="#eef3f8" transparent opacity={0.25} depthWrite={false} />
          </mesh>
        ))}
      </group>
    );
  }

  return null;
};

// Three.js TextGeometry shim (inline to avoid font loading)
declare global {
  namespace JSX {
    interface IntrinsicElements {
      textGeometry: React.DetailedHTMLProps<React.Object3DNodeProps<THREE.BufferGeometry>, THREE.BufferGeometry>;
    }
  }
}