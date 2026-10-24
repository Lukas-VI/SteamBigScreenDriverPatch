import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {c, easeOutQuint, font} from '../theme';
import {BrowserWindow, clamp, Ico, Keycap, Pill, rise, SceneHeader} from '../components';

const PAINS = [
  '弹出浏览器,打断当前操作',
  '支持页 / 二维码对玩家毫无用处',
  '按键目标出厂写死,无法自定义',
];

export const S2Pain: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const keyIn = spring({frame: frame - 12, fps, config: {damping: 13}});
  const keyPress = frame >= 32 && frame < 41;

  const browserIn = spring({frame: frame - 48, fps, config: {damping: 13}});
  const bScale = interpolate(browserIn, [0, 1], [0.82, 1]);
  const bY = interpolate(browserIn, [0, 1], [70, 0]);

  const urlProgress = interpolate(frame, [58, 88], [0, 1], clamp);
  const qrIn = interpolate(frame, [92, 104], [0, 1], clamp);

  const xDraw = interpolate(frame, [116, 134], [0, 1], {
    ...clamp,
    easing: Easing.bezier(...easeOutQuint),
  });
  const shakeT = Math.max(0, frame - 116);
  const shake = shakeT > 0 ? Math.sin(shakeT / 1.6) * 9 * Math.exp(-shakeT / 12) : 0;

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      <SceneHeader eyebrow="痛点 · 出厂行为" title="一个被浪费的专属按键" delay={0} index="02 / 06" />

      {/* left column: key → browser */}
      <div
        style={{
          position: 'absolute',
          left: 150,
          top: 292,
          width: 720,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div style={{opacity: interpolate(frame, [12, 24], [0, 1], clamp)}}>
          <Keycap label="Fn + F9" size={0.68} pressed={keyPress} />
        </div>

        <div style={{opacity: interpolate(frame, [42, 50], [0, 1], clamp), margin: '14px 0'}}>
          <Ico name="zap" size={30} color={c.blue} />
        </div>

        <div
          style={{
            opacity: browserIn,
            transform: `translateY(${bY}px) scale(${bScale}) translateX(${shake}px)`,
          }}
        >
          <BrowserWindow url="QRCode.html" urlProgress={urlProgress} width={660} height={430}>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 20,
                background: '#fbfbfc',
              }}
            >
              <div style={{transform: `scale(${qrIn})`, opacity: qrIn, color: '#5f6368'}}>
                <Ico name="qr" size={128} />
              </div>
              <div
                style={{
                  color: '#3c4043',
                  fontSize: 25,
                  opacity: qrIn,
                }}
              >
                联想支持页 · 二维码
              </div>
              <div style={{color: '#9aa0a6', fontSize: 19, opacity: qrIn}}>
                support.lenovo.com
              </div>
            </div>
            {/* red cross */}
            {[45, -45].map((deg) => (
              <div
                key={deg}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: 7,
                  height: 250,
                  marginLeft: -3.5,
                  background: c.red,
                  borderRadius: 4,
                  transform: `translateY(-50%) rotate(${deg}deg) scaleY(${xDraw})`,
                  boxShadow: '0 0 34px rgba(255,95,86,0.55)',
                }}
              />
            ))}
          </BrowserWindow>
        </div>
      </div>

      {/* right column: pain list */}
      <div
        style={{
          position: 'absolute',
          left: 1010,
          top: 360,
          width: 800,
          display: 'flex',
          flexDirection: 'column',
          gap: 38,
        }}
      >
        {PAINS.map((pain, i) => {
          const d = 130 + i * 16;
          return (
            <div
              key={pain}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 22,
                opacity: interpolate(frame, [d, d + 14], [0, 1], clamp),
                transform: `translateX(${interpolate(frame, [d, d + 18], [40, 0], clamp)}px)`,
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 26,
                  background: 'rgba(255,95,86,0.13)',
                  border: '1px solid rgba(255,95,86,0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Ico name="x" size={26} color={c.red} />
              </div>
              <span style={{fontSize: 30, color: c.text}}>{pain}</span>
            </div>
          );
        })}

        <div style={{marginTop: 26, ...rise(frame, 196)}}>
          <Pill
            color={c.blue}
            bg="rgba(26,159,255,0.10)"
            borderColor="rgba(26,159,255,0.45)"
            fontSize={26}
            style={{padding: '14px 28px'}}
          >
            这个键,值得更好的归属
          </Pill>
        </div>
      </div>
    </AbsoluteFill>
  );
};
