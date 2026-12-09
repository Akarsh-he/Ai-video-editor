import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MaskedKineticWord, PaperCreamCanvas } from '../components/EditorialChrome';
import { CUES, PALETTE } from '../lib/timing';

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle camera push-in at end of Hook (f=172..187)
  const zoomOut = interpolate(frame, [172, 187], [1, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Product card entrance
  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 130 },
  });
  const cardY = interpolate(cardSpring, [0, 1], [48, 0]);
  const cardOp = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });

  // Cursor glide to Buy Now button at f=68
  const cursorT = interpolate(frame, [32, 66], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const easedCursor = cursorT * cursorT * (3 - 2 * cursorT);
  const cursorX = interpolate(easedCursor, [0, 1], [320, 0]);
  const cursorY = interpolate(easedCursor, [0, 1], [210, 0]);
  const cursorOpacity = interpolate(frame, [28, 36, 130, 145], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Click press bounce at CUES.hookBuyNow (f=68)
  const clickLocal = frame - CUES.hookBuyNow;
  const buttonScale =
    clickLocal >= 0 && clickLocal < 14
      ? interpolate(clickLocal, [0, 3, 10], [1, 0.93, 1.03], { extrapolateRight: 'clamp' })
      : clickLocal >= 14
      ? interpolate(clickLocal, [14, 22], [1.03, 1], { extrapolateRight: 'clamp' })
      : 1;

  const rippleProgress = interpolate(clickLocal, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <PaperCreamCanvas tag="01 // HOOK">
      <AbsoluteFill
        style={{
          transform: `scale(${zoomOut})`,
          padding: '105px 88px 80px',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 72,
        }}
      >
        {/* LEFT COLUMN: Realistic E-Commerce Product Card */}
        <div
          style={{
            width: 720,
            backgroundColor: '#FFFFFF',
            borderRadius: 24,
            padding: 36,
            boxShadow: '0 28px 70px rgba(17,17,17,0.10), 0 4px 16px rgba(17,17,17,0.05)',
            border: '1px solid rgba(17,17,17,0.08)',
            transform: `translateY(${cardY}px)`,
            opacity: cardOp,
            position: 'relative',
          }}
        >
          {/* Product Header Tag */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 22,
            }}
          >
            <span
              style={{
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: '0.12em',
                color: PALETTE.redCream,
                backgroundColor: 'rgba(229, 9, 10, 0.08)',
                padding: '6px 12px',
                borderRadius: 999,
              }}
            >
              IN STOCK · SHIPS TODAY
            </span>
            <span style={{ fontSize: 15, fontWeight: 700, color: '#57534E' }}>4.9 ★ (412)</span>
          </div>

          {/* Product Studio Visual (Crisp Mechanical Keyboard illustration) */}
          <div
            style={{
              height: 290,
              borderRadius: 18,
              background: 'linear-gradient(145deg, #F4EFE8 0%, #E7DFD3 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 26,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <svg width="460" height="200" viewBox="0 0 460 200">
              <defs>
                <linearGradient id="kbCase" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#262629" />
                  <stop offset="100%" stopColor="#121214" />
                </linearGradient>
              </defs>
              <rect x="20" y="26" width="420" height="148" rx="14" fill="url(#kbCase)" />
              <rect x="34" y="40" width="392" height="120" rx="8" fill="#1B1B1E" />
              {/* Keycap rows */}
              {[0, 1, 2, 3].map((row) =>
                Array.from({ length: 12 }).map((_, col) => {
                  const isAccent = (row === 0 && col === 0) || (row === 3 && col === 11);
                  const w = row === 3 && col >= 3 && col <= 7 ? 0 : 28;
                  if (w === 0) return null;
                  return (
                    <rect
                      key={`${row}-${col}`}
                      x={44 + col * 31}
                      y={50 + row * 26}
                      width={26}
                      height={20}
                      rx={4}
                      fill={isAccent ? PALETTE.redCream : '#2F2F35'}
                    />
                  );
                })
              )}
              <rect x={137} y={128} width={150} height={20} rx={4} fill="#36363D" />
            </svg>
          </div>

          {/* Title & Price */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginBottom: 24,
            }}
          >
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#78716C', letterSpacing: '0.08em' }}>
                STUDIO GEAR
              </div>
              <div style={{ fontSize: 32, fontWeight: 800, color: PALETTE.inkDark, letterSpacing: '-0.02em' }}>
                KeyPro 75 Wireless
              </div>
            </div>
            <div style={{ fontSize: 40, fontWeight: 900, color: PALETTE.inkDark, letterSpacing: '-0.03em' }}>
              $149<span style={{ fontSize: 22, color: '#78716C' }}>.00</span>
            </div>
          </div>

          {/* Buy Now CTA Button + Animated Cursor */}
          <div style={{ position: 'relative' }}>
            <div
              style={{
                height: 76,
                borderRadius: 16,
                backgroundColor: clickLocal >= 0 ? PALETTE.redCream : PALETTE.inkDark,
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: '-0.01em',
                transform: `scale(${buttonScale})`,
                boxShadow:
                  clickLocal >= 0
                    ? '0 14px 36px rgba(229, 9, 10, 0.36)'
                    : '0 10px 24px rgba(17,17,17,0.18)',
              }}
            >
              BUY NOW →
            </div>

            {/* Click Ripple */}
            {clickLocal >= 0 && clickLocal < 22 && (
              <div
                style={{
                  position: 'absolute',
                  left: '55%',
                  top: '50%',
                  width: 40 + rippleProgress * 140,
                  height: 40 + rippleProgress * 140,
                  borderRadius: '50%',
                  border: '3px solid rgba(255,255,255,0.85)',
                  transform: 'translate(-50%, -50%)',
                  opacity: 1 - rippleProgress,
                  pointerEvents: 'none',
                }}
              />
            )}

            {/* Pointer Cursor */}
            <svg
              width="42"
              height="42"
              viewBox="0 0 24 24"
              style={{
                position: 'absolute',
                left: '56%',
                top: '48%',
                transform: `translate(${cursorX}px, ${cursorY}px) scale(${buttonScale})`,
                opacity: cursorOpacity,
                filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.35))',
                pointerEvents: 'none',
              }}
            >
              <path
                d="M4 2 L4 19 L9 14.5 L12.5 21 L15 19.8 L11.5 13.3 L18 13.3 Z"
                fill="#FFFFFF"
                stroke="#111111"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* RIGHT COLUMN: Reference-Style Kinetic Typography */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 16,
          }}
        >
          <MaskedKineticWord startFrame={CUES.hookEver} fontSize={54} fontWeight={700} color={PALETTE.inkDark}>
            Ever wondered what
          </MaskedKineticWord>

          <MaskedKineticWord startFrame={CUES.hookHappens} fontSize={58} fontWeight={800} color={PALETTE.inkDark}>
            actually happens
          </MaskedKineticWord>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, flexWrap: 'wrap' }}>
            <MaskedKineticWord inline startFrame={CUES.hookClick} fontSize={54} fontWeight={700}>
              when you click
            </MaskedKineticWord>
            <MaskedKineticWord
              inline
              startFrame={CUES.hookBuyNow}
              fontSize={74}
              fontWeight={900}
              color={PALETTE.redCream}
            >
              BUY NOW
            </MaskedKineticWord>
          </div>

          <MaskedKineticWord
            startFrame={CUES.hookEcommerce}
            fontSize={48}
            fontWeight={700}
            color="#44403C"
          >
            on an e-commerce website?
          </MaskedKineticWord>

          <div style={{ height: 14 }} />

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, flexWrap: 'wrap' }}>
            <MaskedKineticWord inline startFrame={CUES.hookItsMore} fontSize={52} fontWeight={700}>
              It&apos;s
            </MaskedKineticWord>
            <MaskedKineticWord
              inline
              startFrame={CUES.hookMoreThanButton}
              fontSize={68}
              fontWeight={900}
              color={PALETTE.redCream}
            >
              more than just a button!
            </MaskedKineticWord>
          </div>
        </div>
      </AbsoluteFill>
    </PaperCreamCanvas>
  );
};
