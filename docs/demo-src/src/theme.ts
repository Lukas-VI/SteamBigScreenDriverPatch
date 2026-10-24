export const FPS = 30;

// Scene lengths in frames; keep in sync with Video.tsx (total 1530 - 5*18 transition overlap = 1440).
export const SCENES = {
  s1: 120,
  s2: 240,
  s3: 330,
  s4: 270,
  s5: 330,
  s6: 240,
};
export const TRANSITION = 18;

export const c = {
  bg0: '#0a0f16',
  bg1: '#0e1621',
  panel: '#111a26',
  panelHi: '#16212f',
  line: 'rgba(255,255,255,0.08)',
  blue: '#1a9fff',
  blueDim: 'rgba(26,159,255,0.16)',
  text: '#e8eef4',
  muted: '#8f9aa8',
  green: '#7cc26a',
  red: '#ff5f56',
};

export const font =
  '"Segoe UI", "Microsoft YaHei UI", "Microsoft YaHei", ui-sans-serif, sans-serif';
export const mono = '"Cascadia Code", Consolas, "Courier New", monospace';

export const easeOutQuint = [0.22, 1, 0.36, 1] as const;
