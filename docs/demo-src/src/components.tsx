import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {c, easeOutQuint, font} from './theme';

/* ---------- animation helpers (frame-driven only; no CSS transitions) ---------- */

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const rise = (frame: number, delay: number, dy = 26): React.CSSProperties => ({
  opacity: interpolate(frame, [delay, delay + 14], [0, 1], clamp),
  transform: `translateY(${interpolate(frame, [delay, delay + 18], [dy, 0], {
    ...clamp,
    easing: Easing.bezier(...easeOutQuint),
  })}px)`,
});

export const usePop = (delay: number, damping = 12): number => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping, stiffness: 130, mass: 0.75}});
};

/* ---------- background ---------- */

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const g1x = 28 + Math.sin(t * 0.35) * 7;
  const g1y = 18 + Math.cos(t * 0.27) * 5;
  const g2x = 76 + Math.cos(t * 0.23 + 2) * 6;
  const g2y = 82 + Math.sin(t * 0.29 + 1) * 4;
  return (
    <AbsoluteFill style={{backgroundColor: c.bg0}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(60% 50% at ${g1x}% ${g1y}%, rgba(26,159,255,0.15), transparent 70%),
            radial-gradient(50% 45% at ${g2x}% ${g2y}%, rgba(62,106,255,0.10), transparent 70%)`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.028) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.028) 1px, transparent 1px)',
          backgroundSize: '120px 120px',
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(120% 100% at 50% 45%, transparent 55%, rgba(4,8,13,0.6))',
        }}
      />
    </AbsoluteFill>
  );
};

/* ---------- icons (hand-drawn stroke set, 24x24) ---------- */

const iconPaths: Record<string, React.ReactNode> = {
  archive: (
    <>
      <rect x="3" y="4" width="18" height="5" rx="1" />
      <path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9" />
      <path d="M10 13h4" />
    </>
  ),
  power: (
    <>
      <path d="M12 3v8" />
      <path d="M6.4 6.6a8 8 0 1 0 11.2 0" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </>
  ),
  binary: (
    <>
      <path d="M8 6l-5 6 5 6" />
      <path d="M16 6l5 6-5 6" />
    </>
  ),
  rotate: (
    <>
      <path d="M20 12a8 8 0 1 1-2.34-5.66" />
      <path d="M20 4v4.2h-4.2" />
    </>
  ),
  check: <path d="M4 12.5l5 5L20 6.5" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  qr: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3h-3z" />
      <path d="M18.5 18.5h2.5v2.5h-2.5z" />
    </>
  ),
  gamepad: (
    <>
      <rect x="2.5" y="8" width="19" height="9.5" rx="4.75" />
      <path d="M8 10.8v3.9M6.05 12.75h3.9" />
      <circle cx="15.4" cy="11.7" r="0.55" fill="currentColor" stroke="none" />
      <circle cx="17.8" cy="13.9" r="0.55" fill="currentColor" stroke="none" />
    </>
  ),
  monitor: (
    <>
      <rect x="2.5" y="4" width="19" height="13" rx="2" />
      <path d="M9 21h6M12 17v4" />
    </>
  ),
  play: <path d="M8 5l11 7-11 7z" />,
  folder: (
    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  ),
  trash: (
    <>
      <path d="M4 7h16M10 4h4M6 7l1 13h10l1-13" />
      <path d="M10 11v5M14 11v5" />
    </>
  ),
  shield: <path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z" />,
  terminal: (
    <>
      <path d="M5 7l4 4-4 4" />
      <path d="M12 17h7" />
    </>
  ),
  scan: (
    <>
      <path d="M4 8V6a2 2 0 0 1 2-2h2" />
      <path d="M16 4h2a2 2 0 0 1 2 2v2" />
      <path d="M20 16v2a2 2 0 0 1-2 2h-2" />
      <path d="M8 20H6a2 2 0 0 1-2-2v-2" />
      <path d="M4 12h16" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="5" r="2" />
      <path d="M8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7" />
    </>
  ),
  logout: (
    <>
      <path d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3" />
      <path d="M15 8l4 4-4 4M19 12H9" />
    </>
  ),
  grid: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1" />
      <rect x="13" y="4" width="7" height="7" rx="1" />
      <rect x="4" y="13" width="7" height="7" rx="1" />
      <rect x="13" y="13" width="7" height="7" rx="1" />
    </>
  ),
  bag: (
    <>
      <path d="M6 8h12l1 12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  sliders: (
    <>
      <path d="M5 8h2M12 8h7" />
      <circle cx="9.5" cy="8" r="2" />
      <path d="M5 16h7M17.5 16H19" />
      <circle cx="14.5" cy="16" r="2" />
    </>
  ),
  zap: <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />,
};

export const Ico: React.FC<{
  name: string;
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({name, size = 24, color = 'currentColor', style}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={style}
    aria-hidden
  >
    {iconPaths[name] ?? null}
  </svg>
);

/* ---------- keycap ---------- */

export const Keycap: React.FC<{
  label?: string;
  size?: number;
  pressed?: boolean;
  glow?: boolean;
}> = ({label = 'Fn + F9', size = 1, pressed = false, glow = false}) => {
  const w = 300 * size;
  const h = 84 * size;
  const parts = label.split('+').map((p) => p.trim());
  return (
    <div style={{width: w, height: h + 12 * size, position: 'relative'}}>
      {/* base / side wall */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 10 * size,
          bottom: 0,
          borderRadius: 22 * size,
          background: 'linear-gradient(180deg, #222932, #11161c)',
          boxShadow: glow
            ? '0 26px 70px rgba(26,159,255,0.38)'
            : '0 18px 44px rgba(0,0,0,0.55)',
        }}
      />
      {/* top face */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          height: h,
          borderRadius: 20 * size,
          background: 'linear-gradient(180deg, #3a434f, #262e38 62%, #20272f)',
          border: '1px solid rgba(255,255,255,0.11)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.14)',
          transform: `translateY(${pressed ? 7 * size : 0}px)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12 * size,
          fontFamily: font,
          color: c.text,
          fontSize: 30 * size,
          fontWeight: 600,
          letterSpacing: 1,
        }}
      >
        {parts.map((part, i) => (
          <React.Fragment key={i}>
            {i > 0 ? (
              <span style={{color: c.muted, fontWeight: 400, fontSize: 24 * size}}>+</span>
            ) : null}
            {part}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

/* ---------- browser window ---------- */

export const BrowserWindow: React.FC<{
  url?: string;
  urlProgress?: number;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({url = '', urlProgress = 1, width = 640, height = 420, style, children}) => (
  <div
    style={{
      width,
      height,
      borderRadius: 14,
      overflow: 'hidden',
      background: '#17181c',
      border: '1px solid rgba(255,255,255,0.12)',
      boxShadow: '0 34px 90px rgba(0,0,0,0.55)',
      ...style,
    }}
  >
    <div
      style={{
        height: 46,
        background: '#232529',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '0 14px',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      {['#ff5f56', '#ffbd2e', '#27c93f'].map((col) => (
        <div key={col} style={{width: 11, height: 11, borderRadius: 6, background: col}} />
      ))}
      <div
        style={{
          flex: 1,
          marginLeft: 12,
          height: 27,
          borderRadius: 14,
          background: 'rgba(0,0,0,0.45)',
          border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: 12,
          color: '#9aa0a6',
          fontSize: 15,
          fontFamily: font,
        }}
      >
        {url.slice(0, Math.ceil(url.length * urlProgress))}
      </div>
    </div>
    <div style={{height: height - 46, position: 'relative'}}>{children}</div>
  </div>
);

/* ---------- terminal ---------- */

export const Terminal: React.FC<{
  width?: number;
  height?: number;
  title?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({width = 900, height = 210, title = 'PowerShell — 管理员', style, children}) => (
  <div
    style={{
      width,
      height,
      borderRadius: 14,
      background: 'rgba(9,14,21,0.94)',
      border: `1px solid ${c.line}`,
      boxShadow: '0 34px 90px rgba(0,0,0,0.5)',
      overflow: 'hidden',
      ...style,
    }}
  >
    <div
      style={{
        height: 42,
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        gap: 8,
        borderBottom: `1px solid ${c.line}`,
        background: 'rgba(255,255,255,0.03)',
      }}
    >
      <Ico name="terminal" size={16} color={c.muted} />
      <span style={{color: c.muted, fontSize: 15, fontFamily: font, marginLeft: 6}}>{title}</span>
    </div>
    <div
      style={{
        padding: '20px 24px',
        fontFamily: '"Cascadia Code", Consolas, "Courier New", monospace',
        fontSize: 21,
        lineHeight: 1.75,
        color: c.text,
      }}
    >
      {children}
    </div>
  </div>
);

export const Prompt: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <span style={{color: c.blue, fontWeight: 600}}>{children}</span>
);

export const Blink: React.FC = () => {
  const frame = useCurrentFrame();
  return <span style={{opacity: frame % 30 < 16 ? 1 : 0, color: c.blue}}>▍</span>;
};

/* ---------- misc ---------- */

export const Pill: React.FC<{
  children?: React.ReactNode;
  color?: string;
  bg?: string;
  borderColor?: string;
  fontSize?: number;
  style?: React.CSSProperties;
}> = ({children, color = c.text, bg = 'rgba(255,255,255,0.06)', borderColor = c.line, fontSize = 22, style}) => (
  <span
    style={{
      padding: '9px 20px',
      borderRadius: 999,
      background: bg,
      color,
      border: `1px solid ${borderColor}`,
      fontSize,
      fontFamily: font,
      fontWeight: 500,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {children}
  </span>
);

export const SceneHeader: React.FC<{
  eyebrow: string;
  title: string;
  delay?: number;
  index?: string;
}> = ({eyebrow, title, delay = 0, index}) => {
  const frame = useCurrentFrame();
  return (
    <React.Fragment>
      <div
        style={{
          position: 'absolute',
          top: 84,
          left: 120,
          ...rise(frame, delay),
        }}
      >
        <div
          style={{
            color: c.blue,
            fontSize: 23,
            letterSpacing: 9,
            fontWeight: 600,
            marginBottom: 16,
          }}
        >
          {eyebrow}
        </div>
        <div style={{color: c.text, fontSize: 56, fontWeight: 700, letterSpacing: 0.5}}>
          {title}
        </div>
      </div>
      {index ? (
        <div
          style={{
            position: 'absolute',
            top: 92,
            right: 120,
            color: c.muted,
            opacity: 0.7,
            fontFamily: font,
            fontSize: 22,
            letterSpacing: 3,
            ...rise(frame, delay),
          }}
        >
          {index}
        </div>
      ) : null}
    </React.Fragment>
  );
};
