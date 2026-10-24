import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {c, font, mono} from '../theme';
import {Blink, clamp, Ico, Keycap, Pill, Prompt, rise, Terminal} from '../components';

const INSTALL_CMD =
  'powershell -ExecutionPolicy Bypass -File .\\scripts\\Install-SteamBigScreenPatch.ps1';
const RESTORE_CMD = '.\\scripts\\Restore-SteamBigScreenPatch.ps1 -BackupDir <backup-folder>';

export const S6Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // phase 1: terminal group
  const p1Opacity = interpolate(frame, [140, 158], [1, 0], clamp);
  const p1Y = interpolate(frame, [140, 158], [0, -40], clamp);
  const p1Scale = interpolate(frame, [140, 158], [1, 0.96], clamp);

  // phase 2: outro group
  const p2Opacity = interpolate(frame, [150, 170], [0, 1], clamp);
  const zoom = interpolate(frame, [200, 240], [1, 1.03], clamp);

  const typed = INSTALL_CMD.slice(0, Math.floor(Math.max(0, frame - 14) * 2.2));
  const cmdDone = frame >= 14 + INSTALL_CMD.length / 2.2;

  const keyDrop = spring({frame: frame - 152, fps, config: {damping: 11, stiffness: 110, mass: 0.9}});

  return (
    <AbsoluteFill style={{fontFamily: font, color: c.text}}>
      {/* phase 1 */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: 190,
          opacity: p1Opacity,
          transform: `translateY(${p1Y}px) scale(${p1Scale})`,
        }}
      >
        <Terminal width={1300} height={250}>
          <div style={{display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: 10}}>
            <Prompt>PS C:\SteamBigScreenDriverPatch&gt;</Prompt>
            <span style={{fontFamily: mono}}>{typed}</span>
            {!cmdDone ? <Blink /> : null}
          </div>
          {frame >= 62 ? (
            <div style={{marginTop: 8}}>
              <span style={{color: c.muted}}># 恢复原厂驱动</span>
            </div>
          ) : null}
          {frame >= 74 ? (
            <div style={{fontFamily: mono}}>
              <span style={{color: c.green}}>{RESTORE_CMD}</span>
            </div>
          ) : null}
        </Terminal>

        <div style={{display: 'flex', gap: 20, marginTop: 36}}>
          {['安装前自动完整备份', '随时可还原原厂驱动'].map((t, i) => (
            <div key={t} style={{...rise(frame, 100 + i * 12)}}>
              <Pill fontSize={23}>
                <span style={{display: 'inline-flex', alignItems: 'center', gap: 10}}>
                  <Ico name="check" size={20} color={c.green} />
                  {t}
                </span>
              </Pill>
            </div>
          ))}
        </div>
      </div>

      {/* phase 2 */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: p2Opacity,
          transform: `scale(${zoom})`,
        }}
      >
        <div
          style={{
            transform: `translateY(${interpolate(keyDrop, [0, 1], [-120, 0])}px) scale(${interpolate(
              keyDrop,
              [0, 1],
              [0.7, 0.95]
            )})`,
            marginBottom: 44,
          }}
        >
          <Keycap label="Fn + F9" glow={frame > 180} />
        </div>
        <div style={{fontSize: 72, fontWeight: 800, ...rise(frame, 170, 30)}}>
          Steam Big Picture Driver Patch
        </div>
        <div style={{color: c.muted, fontSize: 30, marginTop: 18, ...rise(frame, 184)}}>
          把 Fn+F9 还给玩家
        </div>
        <div
          style={{
            color: c.muted,
            opacity: 0.7,
            fontSize: 22,
            fontFamily: mono,
            marginTop: 44,
            ...rise(frame, 198),
          }}
        >
          gitee.com/Yanhe06/SteamBigScreenDriverPatch
        </div>
        <div style={{marginTop: 26, ...rise(frame, 212)}}>
          <Pill fontSize={20} color={c.muted}>
            Demo · docs/demo.mp4
          </Pill>
        </div>
      </div>
    </AbsoluteFill>
  );
};
