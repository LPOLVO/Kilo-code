import React from 'react';
import {Composition} from 'remotion';
import {Part09, DUR, FPS} from './Part09';
export const Part09Root = () => (<>
  <Composition id="Part09Preview" component={Part09} durationInFrames={DUR} fps={FPS} width={540} height={960} />
  <Composition id="Part09" component={Part09} durationInFrames={DUR} fps={FPS} width={1080} height={1920} />
</>);
