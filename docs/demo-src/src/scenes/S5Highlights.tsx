import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {c, easeOutQuint, font} from '../theme';
import {clamp, Ico, SceneHeader} from '../components';

const CardShell: React.FC<{
  delay: number;
  fromLeft: boolean;
  active: boolean;
  children: React.ReactNode;
}> = ({delay, fromLeft, active, children}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        width: 800,
        height: 330,
        borderRadius: 22,
        background: 'rgba(17,26,38,0.88)',
        border: `1px solid ${active ? 'rgba(26,159,255,0.45)' : c.line}`,
        boxShadow: active ? '0 0 60px rgba(26,159,255,0.14)' : '0 20px 50px rgba(0,0,0,0.35)',
        padding: '30px 36px',
        opacity: interpolate(frame, [delay, delay + 16], [0, 1], clamp),
        transform: `translateX(${interpolate(frame, [delay, delay + 20], [fromLeft ? -70 : 70, 0], {
          ...clamp,
          easing: Easing.bezier(...easeOutQuint),
        })}px)`,
      }}
    >
      {children}
    </div>
  );
};

const CardHead: React.FC<{icon: string; title: string}> = ({icon, title}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 24}}>
    <div
      style={{
        width: 58,
        height: 58,
        borderRadius: 15,
        background: 'rgba(26,159,255,0.14)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Ico name={icon} size={30} color={c.blue} />
    </div>
    <span style={{fontSize: 29, fontWeight: 700}}>{title}</span>
  </div>
);

const Chip: React.FC<{delay: number; children: React.ReactNode; strong?: boolean}> = ({
  delay,
  children,
  strong = false,
}) => {
  const frame = useCurrentFrame();
  return (
    <span
      style={{
        padding: '8px 16px',
        borderRadius: 10,
        background: strong ? 'rgba(26,159,255,0.14)' : 'rgba(255,255,255,0.06)',
        border: `1px solid ${strong ? 'rgba(26,159,255,0.5)' : c.line}`,
        fontSize: 21,
        color: strong ? c.blue : c.text,
        fontFamily: 'Consolas, "Courier New", monospace',
        whiteSpace: 'nowrap',
        opacity: interpolate(frame, [delay, delay + 12], [0, 1], clamp),
        display: 'inline-block',
      }}
    >
      {children}
    </span>
  );
};

const Note: React.FC<{delay: number; children: React.ReactNode}> = ({delay, children}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        color: c.muted,
        fontSize: 20,
        marginTop: 18,
        opacity: interpolate(frame, [delay, delay + 12], [0, 1], clamp),
      }}
    >
      {children}
    </div>
  );
};

export const S5Highlights: React.FC = () => {
  const frame = useCurrentFrame();
  const score = Math.round(
    interpolate(frame, [92, 112], [0, 11], {
      ...clamp,
      easing: Easing.out(Easing.quad),
    })
  );

  return (
    <AbsoluteFill style={{fontFamily: font, color: c.text}}>
      <SceneHeader eyebrow="工程细节 · 为可靠而设计" title="启动器里的工程亮点" delay={0} index="05 / 06" />

      {/* Card A — detection scoring */}
      <div style={{position: 'absolute', left: 120, top: 250}}>
        <CardShell delay={8} fromLeft active={frame >= 30 && frame < 120}>
          <CardHead icon="scan" title="启发式大屏检测" />
          <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
            <div style={{flex: 1, color: c.muted, fontSize: 22, lineHeight: 1.6}}>
              对 Steam 进程的可见窗口逐项打分,
              <br />
              阈值过滤,不误伤普通窗口。
            </div>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, width: 300}}>
              <Chip delay={36}>前台 +4</Chip>
              <Chip delay={48}>全屏 +4</Chip>
              <Chip delay={60}>webhelper +2</Chip>
              <Chip delay={72}>标题 +1</Chip>
            </div>
            <div style={{textAlign: 'center', width: 170}}>
              <div
                style={{
                  fontSize: 84,
                  fontWeight: 800,
                  color: c.blue,
                  fontFamily: 'Consolas, "Courier New", monospace',
                  lineHeight: 1,
                }}
              >
                {score}
              </div>
              <Chip delay={112} strong>
                ≥ 7 判定大屏
              </Chip>
            </div>
          </div>
        </CardShell>
      </div>

      {/* Card B — graceful close chain */}
      <div style={{position: 'absolute', left: 960, top: 250}}>
        <CardShell delay={90} fromLeft={false} active={frame >= 100 && frame < 180}>
          <CardHead icon="logout" title="三级优雅退出" />
          <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
            <Chip delay={104}>1 · WM_CLOSE —— 只关大屏</Chip>
            <Chip delay={124}>2 · 前台补发 ESC</Chip>
            <Chip delay={144}>3 · steam://exit —— 整个退出</Chip>
          </div>
          <Note delay={164}>逐级升级:能只关大屏,就不动整个客户端</Note>
        </CardShell>
      </div>

      {/* Card C — steam discovery chain */}
      <div style={{position: 'absolute', left: 120, top: 620}}>
        <CardShell delay={168} fromLeft active={frame >= 178 && frame < 250}>
          <CardHead icon="route" title="四级回退定位 Steam" />
          <div style={{display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10}}>
            <Chip delay={182}>默认路径</Chip>
            <Arrow delay={190} />
            <Chip delay={196}>HKCU · SteamExe</Chip>
            <Arrow delay={204} />
            <Chip delay={210}>HKCU · SteamPath</Chip>
            <Arrow delay={218} />
            <Chip delay={224}>HKLM · InstallPath</Chip>
          </div>
          <Note delay={244}>装在哪个盘、自定义过安装位置,都找得到</Note>
        </CardShell>
      </div>

      {/* Card D — silent & single-shot */}
      <div style={{position: 'absolute', left: 960, top: 620}}>
        <CardShell delay={238} fromLeft={false} active={frame >= 248}>
          <CardHead icon="shield" title="静默且单发" />
          {[
            'Mutex 单实例 · 防连按抖动',
            '无浏览器 · 无 VBS · 无闪窗',
            'steam:// 协议直达大屏',
          ].map((line, i) => {
            const d = 252 + i * 14;
            return (
              <div
                key={line}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '7px 0',
                  fontSize: 23,
                  opacity: interpolate(frame, [d, d + 12], [0, 1], clamp),
                }}
              >
                <Ico name="check" size={22} color={c.green} />
                {line}
              </div>
            );
          })}
        </CardShell>
      </div>
    </AbsoluteFill>
  );
};

const Arrow: React.FC<{delay: number}> = ({delay}) => {
  const frame = useCurrentFrame();
  return (
    <span
      style={{
        color: c.muted,
        fontSize: 22,
        opacity: interpolate(frame, [delay, delay + 10], [0, 1], clamp),
      }}
    >
      →
    </span>
  );
};
