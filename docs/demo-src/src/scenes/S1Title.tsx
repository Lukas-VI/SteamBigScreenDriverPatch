import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {c, font} from '../theme';
import {clamp, Keycap, Pill, rise} from '../components';

const TITLE = 'Steam Big Picture Driver Patch';

export const S1Title: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const drop = spring({frame, fps, config: {damping: 11, stiffness: 110, mass: 0.9}});
  const keyY = interpolate(drop, [0, 1], [-170, 0]);
  const keyScale = interpolate(drop, [0, 1], [0.62, 1]);
  const zoom = interpolate(frame, [96, 120], [1, 1.045], clamp);

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${zoom})`,
        }}
      >
        <div
          style={{
            opacity: interpolate(frame, [0, 10], [0, 1], clamp),
            transform: `translateY(${keyY}px) scale(${keyScale})`,
            marginBottom: 48,
          }}
        >
          <Keycap label="Fn + F9" size={1.15} glow={frame > 34} />
        </div>

        <div style={{display: 'flex', gap: 22, marginBottom: 28}}>
          {TITLE.split(' ').map((word, i) => (
            <span
              key={i}
              style={{
                fontSize: 82,
                fontWeight: 800,
                color: c.text,
                letterSpacing: 0.5,
                ...rise(frame, 18 + i * 4, 34),
              }}
            >
              {word}
            </span>
          ))}
        </div>

        <div style={{color: c.muted, fontSize: 32, ...rise(frame, 38, 22)}}>
          把被浪费的专属按键,变成 Steam 大屏模式的一键开关
        </div>

        <div style={{display: 'flex', gap: 18, marginTop: 44, ...rise(frame, 52)}}>
          <Pill>驱动级热键补丁</Pill>
          <Pill>静默 C# 启动器</Pill>
          <Pill>自动备份 · 可恢复</Pill>
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 76,
            color: c.muted,
            opacity: 0.65,
            fontSize: 21,
            letterSpacing: 2,
            ...rise(frame, 72),
          }}
        >
          Lenovo ThinkBook · Windows 10 / 11 · Steam
        </div>
      </div>
    </AbsoluteFill>
  );
};
