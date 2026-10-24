import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {c, font, mono} from '../theme';
import {Blink, clamp, Ico, Prompt, rise, SceneHeader, Terminal} from '../components';

const STEPS = [
  {icon: 'archive', t: '备份驱动目录', d: '完整复制 DriverStore 文件夹'},
  {icon: 'power', t: '停止服务与进程', d: 'LenovoFnAndFunctionKeys'},
  {icon: 'copy', t: '放入 F9Hub.exe', d: '静默启动器就位'},
  {icon: 'binary', t: '等宽二进制替换', d: 'UTF-16 原地改写,不动 PE'},
  {icon: 'rotate', t: '重启服务', d: '补丁即刻生效'},
];

const CMD = 'powershell -ExecutionPolicy Bypass -File .\\scripts\\Install-SteamBigScreenPatch.ps1';

export const S4Install: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const lineDraw = interpolate(frame, [18, 190], [0, 1], clamp);
  const termY = interpolate(frame, [202, 218], [60, 0], clamp);
  const termOpacity = interpolate(frame, [202, 214], [0, 1], clamp);
  const typed = CMD.slice(0, Math.floor(Math.max(0, frame - 214) * 2.2));
  const done = frame >= 214 + CMD.length / 2.2;

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      <SceneHeader eyebrow="安装 · 一条命令搞定" title="安装器做了什么" delay={0} index="04 / 06" />

      {/* connector line (through circle centers; nodes render above it) */}
      <div
        style={{
          position: 'absolute',
          left: 288,
          top: 413,
          width: 1344,
          height: 2,
          background: `linear-gradient(90deg, ${c.blue}, rgba(26,159,255,0.25))`,
          transformOrigin: 'left center',
          transform: `scaleX(${lineDraw})`,
        }}
      />

      {/* steps */}
      {STEPS.map((step, i) => {
        const delay = 22 + i * 40;
        const pop = spring({frame: frame - delay, fps, config: {damping: 12, mass: 0.8}});
        const active = frame >= delay + 8;
        const cx = 120 + i * 336;
        return (
          <div
            key={step.t}
            style={{
              position: 'absolute',
              left: cx,
              top: 360,
              width: 336,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              opacity: interpolate(pop, [0, 0.4], [0, 1], clamp),
              transform: `scale(${interpolate(pop, [0, 1], [0.55, 1])})`,
            }}
          >
            <div
              style={{
                width: 108,
                height: 108,
                borderRadius: 54,
                background: active ? '#142844' : '#111a26',
                border: `2px solid ${active ? c.blue : c.line}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: active ? '0 0 44px rgba(26,159,255,0.30)' : 'none',
              }}
            >
              <Ico name={step.icon} size={46} color={active ? c.blue : c.muted} />
            </div>
            <div
              style={{
                marginTop: 22,
                fontSize: 27,
                fontWeight: 600,
                color: active ? c.text : c.muted,
              }}
            >
              {step.t}
            </div>
            <div style={{marginTop: 8, fontSize: 19, color: c.muted, lineHeight: 1.4, padding: '0 18px' }}>
              {step.d}
            </div>
          </div>
        );
      })}

      {/* terminal */}
      <div
        style={{
          position: 'absolute',
          left: 280,
          top: 742,
          opacity: termOpacity,
          transform: `translateY(${termY}px)`,
        }}
      >
        <Terminal width={1360} height={230}>
          <div style={{display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: 10}}>
            <Prompt>PS C:\SteamBigScreenDriverPatch&gt;</Prompt>
            <span style={{fontFamily: mono}}>{typed}</span>
            {!done ? <Blink /> : null}
          </div>
          {done ? (
            <div style={{color: c.green, marginTop: 10}}>
              Install complete. Reboot recommended.
            </div>
          ) : null}
        </Terminal>
      </div>
    </AbsoluteFill>
  );
};
