import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {c, font} from '../theme';
import {clamp, Ico, Keycap, SceneHeader} from '../components';

/* ----- laptop screen: desktop layer ----- */

const DesktopLayer: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(160deg,#8ab4f8 0%,#b7cdf5 55%,#e8effc 100%)'}}>
    <div style={{position: 'absolute', top: 22, left: 22, display: 'flex', flexDirection: 'column', gap: 16}}>
      {['folder', 'trash'].map((name) => (
        <div
          key={name}
          style={{
            width: 56,
            height: 56,
            borderRadius: 10,
            background: 'rgba(255,255,255,0.55)',
            border: '1px solid rgba(255,255,255,0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#3c4043',
          }}
        >
          <Ico name={name} size={26} />
        </div>
      ))}
    </div>
    <div
      style={{
        position: 'absolute',
        left: '50%',
        bottom: 14,
        transform: 'translateX(-50%)',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '7px 18px',
        borderRadius: 14,
        background: 'rgba(20,26,33,0.66)',
        color: '#e8eaed',
      }}
    >
      {[0, 1].map((i) => (
        <div key={i} style={{width: 9, height: 9, borderRadius: 3, background: 'rgba(255,255,255,0.75)'}} />
      ))}
      <Ico name="gamepad" size={17} color="#e8eaed" />
      <div style={{width: 9, height: 9, borderRadius: 3, background: 'rgba(255,255,255,0.75)'}} />
      <span style={{fontSize: 15, marginLeft: 6}}>21:47</span>
    </div>
  </AbsoluteFill>
);

/* ----- laptop screen: big picture layer ----- */

const TILE_GRADS = [
  'linear-gradient(135deg,#2a4d69,#1b2838)',
  'linear-gradient(135deg,#4c6b52,#22301f)',
  'linear-gradient(135deg,#5c4a7d,#241b33)',
  'linear-gradient(135deg,#7d5a4a,#33241b)',
];

const BpLayer: React.FC = () => (
  <AbsoluteFill
    style={{
      background: 'radial-gradient(120% 90% at 20% 0%, #1b2838 0%, #0e1621 60%, #0a1018 100%)',
      color: '#c7d5e0',
    }}
  >
    <div style={{position: 'absolute', top: 20, bottom: 20, left: 20, display: 'flex', flexDirection: 'column', gap: 12}}>
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 12,
          background: '#1a9fff',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Ico name="grid" size={26} />
      </div>
      {['bag', 'sliders'].map((name) => (
        <div
          key={name}
          style={{
            width: 56,
            height: 56,
            borderRadius: 12,
            background: 'rgba(255,255,255,0.07)',
            color: '#8f9aa8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ico name={name} size={26} />
        </div>
      ))}
    </div>

    <div
      style={{
        position: 'absolute',
        top: 24,
        right: 28,
        bottom: 24,
        left: 100,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <div style={{fontSize: 19, color: '#8f9aa8', textAlign: 'right', letterSpacing: 2}}>
        STEAM · 大屏幕模式
      </div>
      <div
        style={{
          flex: 1,
          borderRadius: 16,
          padding: '0 26px',
          background: 'linear-gradient(135deg, rgba(26,159,255,0.30), rgba(26,159,255,0.05) 55%, rgba(92,141,98,0.28))',
          border: '1px solid rgba(26,159,255,0.35)',
          display: 'flex',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 26,
            background: '#1a9fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ico name="play" size={24} color="#ffffff" />
        </div>
        <span style={{fontSize: 27}}>继续游戏</span>
      </div>
      <div style={{display: 'flex', gap: 12, height: 108}}>
        {TILE_GRADS.map((g) => (
          <div
            key={g}
            style={{
              flex: 1,
              borderRadius: 12,
              background: g,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'rgba(255,255,255,0.85)',
            }}
          >
            <Ico name="gamepad" size={26} />
          </div>
        ))}
      </div>
    </div>
  </AbsoluteFill>
);

/* ----- laptop ----- */

const Laptop: React.FC<{bp: number; pressed: boolean}> = ({bp, pressed}) => (
  <div style={{width: 900}}>
    <div
      style={{
        width: '100%',
        height: 506,
        borderRadius: 18,
        border: '12px solid #1b212a',
        borderBottom: 'none',
        background: '#000',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 44px 110px rgba(0,0,0,0.6)',
      }}
    >
      <div style={{position: 'absolute', inset: 0, opacity: 1 - bp}}>
        <DesktopLayer />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: bp, transform: `scale(${1 + 0.02 * bp})`}}>
        <BpLayer />
      </div>
    </div>
    <div
      style={{
        height: 62,
        borderRadius: '0 0 18px 18px',
        background: 'linear-gradient(180deg,#2a313b,#1a2028)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          width: 150,
          height: 8,
          borderRadius: '0 0 8px 8px',
          background: '#12171d',
        }}
      />
      <Keycap label="Fn + F9" size={0.5} pressed={pressed} />
    </div>
  </div>
);

/* ----- decision log line ----- */

const LogLine: React.FC<{
  delay: number;
  icon: string;
  text: string;
  tone?: 'act' | 'ok' | 'dim';
}> = ({delay, icon, text, tone}) => {
  const frame = useCurrentFrame();
  const iconColor = tone === 'act' ? c.blue : tone === 'ok' ? c.green : c.muted;
  const textColor = tone === 'ok' ? c.green : tone === 'dim' ? c.muted : c.text;
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 13,
        padding: '13px 0',
        borderBottom: `1px dashed ${c.line}`,
        opacity: interpolate(frame, [delay, delay + 12], [0, 1], clamp),
        transform: `translateX(${interpolate(frame, [delay, delay + 14], [20, 0], clamp)}px)`,
      }}
    >
      <div style={{marginTop: 4}}>
        <Ico name={icon} size={21} color={iconColor} />
      </div>
      <span style={{fontSize: 24, color: textColor, lineHeight: 1.45}}>{text}</span>
    </div>
  );
};

const SCORE_ITEMS = ['前台 +4', '全屏 +4', 'steamwebhelper +2', '标题 +1'];

/* ----- scene ----- */

export const S3Demo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const lapIn = spring({frame: frame - 6, fps, config: {damping: 13}});
  const lapY = interpolate(lapIn, [0, 1], [90, 0]);

  const press1 = frame >= 40 && frame < 49;
  const press2 = frame >= 170 && frame < 179;

  const open = interpolate(frame, [70, 92], [0, 1], clamp);
  const close = interpolate(frame, [215, 237], [0, 1], clamp);
  const bp = open * (1 - close);

  return (
    <AbsoluteFill style={{fontFamily: font}}>
      <SceneHeader eyebrow="补丁之后 · 一键切换" title="按一下开,再按一下关" delay={0} index="03 / 06" />

      <div style={{position: 'absolute', left: 120, top: 296, opacity: lapIn, transform: `translateY(${lapY}px)`}}>
        <Laptop bp={bp} pressed={press1 || press2} />
      </div>

      {/* decision panel */}
      <div style={{position: 'absolute', left: 1180, top: 296, width: 620}}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '16px 20px',
            borderRadius: 14,
            background: 'rgba(17,26,38,0.85)',
            border: `1px solid ${c.line}`,
            opacity: interpolate(frame, [10, 22], [0, 1], clamp),
          }}
        >
          <Ico name="terminal" size={22} color={c.blue} />
          <span style={{fontSize: 25, fontWeight: 600}}>决策路径</span>
          <span style={{fontSize: 18, color: c.muted, marginLeft: 'auto', fontFamily: 'Consolas, monospace'}}>
            F9Hub.exe
          </span>
        </div>

        <div style={{marginTop: 14, padding: '4px 20px 0'}}>
          <LogLine delay={48} icon="scan" text="扫描窗口:未发现 Steam 全屏窗口" tone="dim" />
          <LogLine delay={60} icon="zap" text="调用 steam://open/bigpicture" tone="act" />
          <LogLine delay={95} icon="check" text="大屏模式已启动" tone="ok" />
          <LogLine delay={140} icon="scan" text="扫描窗口:发现全屏前台窗口" tone="dim" />

          {/* score chips */}
          <div style={{display: 'flex', flexWrap: 'wrap', gap: 9, padding: '13px 0', borderBottom: `1px dashed ${c.line}`}}>
            {SCORE_ITEMS.map((item, i) => {
              const d = 152 + i * 12;
              return (
                <span
                  key={item}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 999,
                    background: 'rgba(255,255,255,0.06)',
                    border: `1px solid ${c.line}`,
                    fontSize: 19,
                    color: c.text,
                    fontFamily: 'Consolas, monospace',
                    opacity: interpolate(frame, [d, d + 10], [0, 1], clamp),
                  }}
                >
                  {item}
                </span>
              );
            })}
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 999,
                background: 'rgba(26,159,255,0.14)',
                border: '1px solid rgba(26,159,255,0.5)',
                fontSize: 19,
                color: c.blue,
                fontFamily: 'Consolas, monospace',
                fontWeight: 600,
                opacity: interpolate(frame, [202, 212], [0, 1], clamp),
              }}
            >
              合计 11 ≥ 7 · 判定为大屏
            </span>
          </div>

          <LogLine delay={210} icon="logout" text="发送 WM_CLOSE 优雅关闭" tone="act" />
          <LogLine delay={240} icon="check" text="已退出大屏,回到桌面" tone="ok" />
          <LogLine delay={262} icon="shield" text="全程静默 · 无浏览器 · 无闪窗" tone="dim" />
        </div>
      </div>
    </AbsoluteFill>
  );
};
