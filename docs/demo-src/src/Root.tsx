import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import {FPS} from './theme';

// 120 + 240 + 330 + 270 + 330 + 240 = 1530 scene frames
// minus 5 transitions x 18 frames overlap = 1440 total
export const RemotionRoot: React.FC = () => (
  <Composition
    id="Demo"
    component={Video}
    durationInFrames={1440}
    fps={FPS}
    width={1920}
    height={1080}
  />
);
