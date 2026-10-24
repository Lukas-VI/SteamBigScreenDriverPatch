import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {Background} from './components';
import {SCENES, TRANSITION} from './theme';
import {S1Title} from './scenes/S1Title';
import {S2Pain} from './scenes/S2Pain';
import {S3Demo} from './scenes/S3Demo';
import {S4Install} from './scenes/S4Install';
import {S5Highlights} from './scenes/S5Highlights';
import {S6Outro} from './scenes/S6Outro';

const transition = (key: string) => (
  <TransitionSeries.Transition
    key={key}
    presentation={fade()}
    timing={linearTiming({durationInFrames: TRANSITION})}
  />
);

export const Video: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#0a0f16'}}>
    <Background />
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={SCENES.s1}>
        <S1Title />
      </TransitionSeries.Sequence>
      {transition('t1')}
      <TransitionSeries.Sequence durationInFrames={SCENES.s2}>
        <S2Pain />
      </TransitionSeries.Sequence>
      {transition('t2')}
      <TransitionSeries.Sequence durationInFrames={SCENES.s3}>
        <S3Demo />
      </TransitionSeries.Sequence>
      {transition('t3')}
      <TransitionSeries.Sequence durationInFrames={SCENES.s4}>
        <S4Install />
      </TransitionSeries.Sequence>
      {transition('t4')}
      <TransitionSeries.Sequence durationInFrames={SCENES.s5}>
        <S5Highlights />
      </TransitionSeries.Sequence>
      {transition('t5')}
      <TransitionSeries.Sequence durationInFrames={SCENES.s6}>
        <S6Outro />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
