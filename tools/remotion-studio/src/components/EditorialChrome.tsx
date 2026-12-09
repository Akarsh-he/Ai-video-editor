import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONT_FAMILY, PALETTE } from '../lib/timing';

/** Warm cream paper background with subtle editorial grid patch and micro-badges */
export const PaperCreamCanvas: React.FC<{
  children: React.ReactNode;
  showRibbon?: boolean;
  ribbonFlip?: boolean;
  tag?: string;
}> = ({ children, showRibbon = false, ribbonFlip = false, tag = 'SYS // 01' }) => {
  const frame = useCurrentFrame();
  const ribbonShift = interpolate(frame, [0, 300], [0, 28], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.cream,
        fontFamily: FONT_FAMILY,
        color: PALETTE.inkDark,
        overflow: 'hidden',
      }}
    >
      {/* Subtle tactile radial vignette matching reference paper */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.45) 0%, rgba(235,224,210,0.38) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Sweeping S-curve ribbon from reference video (t=4.88s & t=7.48s) */}
      {showRibbon && (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            transform: `${ribbonFlip ? 'scaleX(-1)' : ''} translateY(${-ribbonShift * 0.4}px)`,
            opacity: 0.72,
          }}
        >
          <path
            d="M -120 180 C 380 40, 520 540, 980 510 C 1420 480, 1520 960, 2060 920"
            fill="none"
            stroke={PALETTE.ribbonGray}
            strokeWidth="76"
            strokeLinecap="round"
          />
        </svg>
      )}

      {/* Subtle architectural grid patch (reference t=0.0s & t=1.5s) */}
      <div
        style={{
          position: 'absolute',
          right: 120,
          top: 120,
          width: 480,
          height: 360,
          backgroundImage: `
            linear-gradient(to right, ${PALETTE.creamGrid} 1px, transparent 1px),
            linear-gradient(to bottom, ${PALETTE.creamGrid} 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 78%)',
          pointerEvents: 'none',
        }}
      />

      {/* Editorial micro-chrome top bar: barcode + HD/4K badge */}
      <div
        style={{
          position: 'absolute',
          top: 38,
          left: 68,
          right: 68,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: 0.55,
          pointerEvents: 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {/* Registration mark */}
          <svg width="20" height="20" viewBox="0 0 20 20">
            <circle cx="10" cy="10" r="8" fill="none" stroke="#111" strokeWidth="1.5" />
            <path d="M10 2 A8 8 0 0 1 18 10 L10 10 Z" fill="#111" />
            <path d="M10 18 A8 8 0 0 1 2 10 L10 10 Z" fill="#111" />
          </svg>
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.14em',
              border: '1.5px solid #111',
              borderRadius: 4,
              padding: '2px 7px',
            }}
          >
            HD
          </span>
          <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.12em' }}>{tag}</span>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              border: '1.5px solid #111',
              borderRadius: '50%',
              width: 24,
              height: 24,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            4K
          </span>
        </div>

        {/* Barcode accent from reference frame 1 */}
        <svg width="108" height="28" viewBox="0 0 108 28">
          {[0, 5, 8, 14, 17, 23, 28, 31, 36, 42, 46, 52, 55, 61, 66, 70, 76, 80, 86, 92, 96, 102].map(
            (x, idx) => (
              <rect
                key={idx}
                x={x}
                y={0}
                width={idx % 3 === 0 ? 4 : idx % 2 === 0 ? 2.5 : 1.5}
                height={28}
                fill="#111"
              />
            )
          )}
        </svg>
      </div>

      {children}
    </AbsoluteFill>
  );
};

/** Deep #030303 dramatic black canvas from reference video */
export const DeepBlackCanvas: React.FC<{
  children: React.ReactNode;
  tag?: string;
}> = ({ children, tag = 'SYS // CORE' }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.black,
        fontFamily: FONT_FAMILY,
        color: PALETTE.inkLight,
        overflow: 'hidden',
      }}
    >
      {/* Subtle dark grid vignette */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(circle at 50% 50%, black 20%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 20%, transparent 78%)',
          pointerEvents: 'none',
        }}
      />

      {/* Subtle top corner editorial tag */}
      <div
        style={{
          position: 'absolute',
          top: 38,
          left: 68,
          right: 68,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: 0.42,
          pointerEvents: 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: PALETTE.redDark,
              boxShadow: `0 0 12px ${PALETTE.redDark}`,
            }}
          />
          <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.16em' }}>{tag}</span>
        </div>
        <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.14em' }}>1920 × 1080 // 30FPS</span>
      </div>

      {children}
    </AbsoluteFill>
  );
};

/** Signature Blur-to-Sharp + Masked Reveal text matching reference kinetic style */
export const MaskedKineticWord: React.FC<{
  children: React.ReactNode;
  startFrame: number; // local frame within parent Sequence
  fontSize?: number;
  fontWeight?: number;
  color?: string;
  glow?: boolean;
  direction?: 'up' | 'down' | 'left';
  inline?: boolean;
  style?: React.CSSProperties;
}> = ({
  children,
  startFrame,
  fontSize = 68,
  fontWeight = 800,
  color = PALETTE.inkDark,
  glow = false,
  direction = 'up',
  inline = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const local = frame - startFrame;
  const prog = spring({
    frame: Math.max(0, local),
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.7 },
  });

  const opacity = interpolate(local, [0, 5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const blurPx = interpolate(local, [0, 7], [8, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scale = interpolate(prog, [0, 1], [1.08, 1]);
  const offset = interpolate(prog, [0, 1], [direction === 'down' ? -44 : 44, 0]);
  const transform =
    direction === 'left'
      ? `translateX(${offset}px) scale(${scale})`
      : `translateY(${offset}px) scale(${scale})`;

  const Wrapper = inline ? 'span' : 'div';

  return (
    <Wrapper
      style={{
        display: inline ? 'inline-block' : 'block',
        overflow: 'hidden',
        verticalAlign: 'bottom',
        ...style,
      }}
    >
      <Wrapper
        style={{
          display: inline ? 'inline-block' : 'block',
          fontSize,
          fontWeight,
          lineHeight: 1.04,
          letterSpacing: '-0.035em',
          color,
          opacity,
          filter: blurPx > 0.1 ? `blur(${blurPx.toFixed(1)}px)` : 'none',
          transform,
          textShadow: glow ? `0 0 28px ${PALETTE.redGlow}` : undefined,
        }}
      >
        {children}
      </Wrapper>
    </Wrapper>
  );
};

/** Expanding Black Circle Iris Wipe (exact signature transition from reference t=12.72s) */
export const IrisCircleWipe: React.FC<{
  startFrame: number;
  durationFrames?: number;
  color?: string;
}> = ({ startFrame, durationFrames = 14, color = PALETTE.black }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  if (t <= 0) return null;

  // Circle radius expands from 0 to 115% of diagonal
  const eased = t * t * (3 - 2 * t);
  const diameter = eased * 2400;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        zIndex: 90,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: diameter,
          height: diameter,
          transform: 'translate(-50%, -50%)',
          borderRadius: '50%',
          backgroundColor: color,
        }}
      />
    </AbsoluteFill>
  );
};

/** Gray Pinned-Note Card with Red Pushpin (inspired by reference t=7.48s "Value" card) */
export const PinnedNoteCard: React.FC<{
  title: string;
  children: React.ReactNode;
  enterFrame?: number;
  width?: number;
}> = ({ title, children, enterFrame = 0, width = 540 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const prog = spring({
    frame: Math.max(0, frame - enterFrame),
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  const y = interpolate(prog, [0, 1], [60, 0]);
  const rot = interpolate(prog, [0, 1], [-4, -1.2]);
  const op = interpolate(frame - enterFrame, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width,
        backgroundColor: '#A9AAAC',
        borderRadius: 6,
        padding: '44px 36px 34px',
        boxShadow: '0 24px 55px rgba(0,0,0,0.16), 0 6px 14px rgba(0,0,0,0.08)',
        position: 'relative',
        transform: `translateY(${y}px) rotate(${rot}deg)`,
        opacity: op,
      }}
    >
      {/* Red 3D Pushpin */}
      <div
        style={{
          position: 'absolute',
          top: -14,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 34,
          height: 34,
          borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 30%, #FF4D4D 0%, #CC0000 72%, #800000 100%)',
          boxShadow: '0 8px 14px rgba(0,0,0,0.35)',
        }}
      />
      <div
        style={{
          fontSize: 44,
          fontWeight: 900,
          color: '#FFFFFF',
          letterSpacing: '-0.03em',
          paddingBottom: 14,
          borderBottom: '3px solid rgba(35,35,35,0.45)',
          marginBottom: 22,
        }}
      >
        {title}
      </div>
      {children}
    </div>
  );
};

/** Smooth keyframed Zoom-In / Zoom-Out Camera wrapper */
export const ZoomCamera: React.FC<{
  children: React.ReactNode;
  keyframes: number[];
  scales: number[];
  origin?: string;
  translateY?: number[];
}> = ({ children, keyframes, scales, origin = '50% 50%', translateY }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, keyframes, scales, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ty = translateY
    ? interpolate(frame, keyframes, translateY, {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <AbsoluteFill
      style={{
        transform: `translateY(${ty}px) scale(${scale})`,
        transformOrigin: origin,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Vertical 9:16 (1080x1920) Warm Cream Paper Canvas matching reference format */
export const PaperCreamVertical: React.FC<{
  children: React.ReactNode;
  showRibbon?: boolean;
  ribbonFlip?: boolean;
  tag?: string;
}> = ({ children, showRibbon = false, ribbonFlip = false, tag = 'SYS // 01' }) => {
  const frame = useCurrentFrame();
  const ribbonShift = interpolate(frame, [0, 300], [0, 36], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.cream,
        fontFamily: FONT_FAMILY,
        color: PALETTE.inkDark,
        overflow: 'hidden',
      }}
    >
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255,255,255,0.45) 0%, rgba(235,224,210,0.42) 100%)',
          pointerEvents: 'none',
        }}
      />

      {showRibbon && (
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            transform: `${ribbonFlip ? 'scaleX(-1)' : ''} translateY(${-ribbonShift * 0.45}px)`,
            opacity: 0.72,
          }}
        >
          <path
            d="M -100 220 C 320 120, 140 820, 560 940 C 980 1060, 820 1620, 1180 1760"
            fill="none"
            stroke={PALETTE.ribbonGray}
            strokeWidth="84"
            strokeLinecap="round"
          />
        </svg>
      )}

      <div
        style={{
          position: 'absolute',
          right: 60,
          top: 240,
          width: 420,
          height: 420,
          backgroundImage: `
            linear-gradient(to right, ${PALETTE.creamGrid} 1px, transparent 1px),
            linear-gradient(to bottom, ${PALETTE.creamGrid} 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 78%)',
          pointerEvents: 'none',
        }}
      />

      {/* Editorial micro-chrome header */}
      <div
        style={{
          position: 'absolute',
          top: 54,
          left: 52,
          right: 52,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: 0.58,
          pointerEvents: 'none',
          zIndex: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <svg width="20" height="20" viewBox="0 0 20 20">
            <circle cx="10" cy="10" r="8" fill="none" stroke="#111" strokeWidth="1.5" />
            <path d="M10 2 A8 8 0 0 1 18 10 L10 10 Z" fill="#111" />
            <path d="M10 18 A8 8 0 0 1 2 10 L10 10 Z" fill="#111" />
          </svg>
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.12em',
              border: '1.5px solid #111',
              borderRadius: 4,
              padding: '2px 7px',
            }}
          >
            HD
          </span>
          <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.1em' }}>{tag}</span>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              border: '1.5px solid #111',
              borderRadius: '50%',
              width: 24,
              height: 24,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            4K
          </span>
        </div>
        <svg width="104" height="26" viewBox="0 0 104 26">
          {[0, 5, 8, 14, 17, 23, 28, 31, 36, 42, 46, 52, 55, 61, 66, 70, 76, 80, 86, 92, 96].map(
            (x, idx) => (
              <rect
                key={idx}
                x={x}
                y={0}
                width={idx % 3 === 0 ? 4 : idx % 2 === 0 ? 2.5 : 1.5}
                height={26}
                fill="#111"
              />
            )
          )}
        </svg>
      </div>

      {children}
    </AbsoluteFill>
  );
};

/** Vertical 9:16 (1080x1920) Deep Black Canvas */
export const DeepBlackVertical: React.FC<{
  children: React.ReactNode;
  tag?: string;
}> = ({ children, tag = 'SYS // CORE' }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.black,
        fontFamily: FONT_FAMILY,
        color: PALETTE.inkLight,
        overflow: 'hidden',
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(circle at 50% 50%, black 20%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 20%, transparent 78%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 54,
          left: 52,
          right: 52,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: 0.44,
          pointerEvents: 'none',
          zIndex: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: PALETTE.redDark,
              boxShadow: `0 0 12px ${PALETTE.redDark}`,
            }}
          />
          <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.14em' }}>{tag}</span>
        </div>
        <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.12em' }}>1080 × 1920 // 30FPS</span>
      </div>
      {children}
    </AbsoluteFill>
  );
};
