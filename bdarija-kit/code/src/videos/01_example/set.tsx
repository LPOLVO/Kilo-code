// TEMPLATE set: pick kits (engine/kits/*) + story props. Rendered before (SetBefore) and after (SetAfter) the characters.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null; bedVolume: number; sfx: {src: string; at: number; volume?: number}[]} = {
  voice: null, // required: path relative to public/, e.g. 'story/voiceover.wav'
  bed: null,   // required: user-supplied background music, path relative to public/
  bedVolume: 0.15, // 15% background music
  sfx: [],     // optional: {src: 'story/door-creak.wav', at: 32.4, volume: 0.08}
};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
</>);
export const SetAfter: React.FC<P> = () => null;
