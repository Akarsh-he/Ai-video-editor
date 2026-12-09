import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  MaskedKineticWord,
  PaperCreamVertical,
  ZoomCamera,
} from '../components/EditorialChrome';
import { CUES, PALETTE } from '../lib/timing';

export const Scene1Hook9x16: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 130 },
  });
  const cardY = interpolate(cardSpring, [0, 1], [54, 0]);
  const cardOp = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });

  // Cursor glides to Buy Now button at f=68
  const cursorT = interpolate(frame, [32, 66], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const easedCursor = cursorT * cursorT * (3 - 2 * cursorT);
  const cursorX = interpolate(easedCursor, [0, 1], [240, 0]);
  const cursorY = interpolate(easedCursor, [0, 1], [190, 0]);
  const cursorOpacity = interpolate(frame, [28, 36, 128, 142], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const clickLocal = frame - CUES.hookBuyNow;
  const buttonScale =
    clickLocal >= 0 && clickLocal < 14
      ? interpolate(clickLocal, [0, 3, 10], [1, 0.92, 1.04], { extrapolateRight: 'clamp' })
      : clickLocal >= 14
      ? interpolate(clickLocal, [14, 22], [1.04, 1], { extrapolateRight: 'clamp' })
      : 1;

  const rippleProgress = interpolate(clickLocal, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <PaperCreamVertical tag="01 // HOOK">
      <ZoomCamera
        keyframes={[0, 22, 52, 76, 105, 134, 172, 187]}
        scales={[1.09, 1.0, 1.0, 1.08, 1.08, 1.0, 1.0, 1.14]}
        origin="50% 50%"
      >
        <AbsoluteFill
          style={{
            padding: '160px 64px 128px',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {/* TOP: Kinetic Hook Typography */}
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 10,
            }}
          >
            <MaskedKineticWord startFrame={CUES.hookEver} fontSize={60} fontWeight={800}>
              Ever wondered what
            </MaskedKineticWord>
            <MaskedKineticWord startFrame={CUES.hookHappens} fontSize={62} fontWeight={800}>
              actually happens
            </MaskedKineticWord>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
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
              color="#57534E"
            >
              on an e-commerce website?
            </MaskedKineticWord>
          </div>

          {/* CENTER: Vertical E-Commerce Product Card */}
          <div
            style={{
              width: '100%',
              maxWidth: 860,
              backgroundColor: '#FFFFFF',
              borderRadius: 28,
              padding: 36,
              boxShadow: '0 32px 80px rgba(17,17,17,0.12), 0 6px 18px rgba(17,17,17,0.05)',
              border: '1px solid rgba(17,17,17,0.08)',
              transform: `translateY(${cardY}px)`,
              opacity: cardOp,
              position: 'relative',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  color: PALETTE.redCream,
                  backgroundColor: 'rgba(229, 9, 10, 0.08)',
                  padding: '8px 16px',
                  borderRadius: 999,
                }}
              >
                IN STOCK · SHIPS TODAY
              </span>
              <span style={{ fontSize: 18, fontWeight: 700, color: '#57534E' }}>4.9 ★ (412)</span>
            </div>

            <div
              style={{
                height: 330,
                borderRadius: 20,
                background: 'linear-gradient(145deg, #F4EFE8 0%, #E7DFD3 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 26,
              }}
            >
              <svg width="560" height="240" viewBox="0 0 460 200">
                <rect x="20" y="26" width="420" height="148" rx="14" fill="#18181B" />
                <rect x="34" y="40" width="392" height="120" rx="8" fill="#1F1F23" />
                {[0, 1, 2, 3].map((row) =>
                  Array.from({ length: 12 }).map((_, col) => {
                    const isAccent = (row === 0 && col === 0) || (row === 3 && col === 11);
                    if (row === 3 && col >= 3 && col <= 7) return null;
                    return (
                      <rect
                        key={`${row}-${col}`}
                        x={44 + col * 31}
                        y={50 + row * 26}
                        width={26}
                        height={20}
                        rx={4}
                        fill={isAccent ? PALETTE.redCream : '#323238'}
                      />
                    );
                  })
                )}
                <rect x={137} y={128} width={150} height={20} rx={4} fill="#3F3F46" />
              </svg>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 26 }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#78716C', letterSpacing: '0.08em' }}>
                  STUDIO GEAR
                </div>
                <div style={{ fontSize: 38, fontWeight: 900, color: PALETTE.inkDark }}>
                  KeyPro 75 Wireless
                </div>
              </div>
              <div style={{ fontSize: 48, fontWeight: 900, color: PALETTE.inkDark }}>
                $149<span style={{ fontSize: 26, color: '#78716C' }}>.00</span>
              </div>
            </div>

            <div style={{ position: 'relative' }}>
              <div
                style={{
                  height: 88,
                  borderRadius: 18,
                  backgroundColor: clickLocal >= 0 ? PALETTE.redCream : PALETTE.inkDark,
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 34,
                  fontWeight: 900,
                  transform: `scale(${buttonScale})`,
                  boxShadow:
                    clickLocal >= 0
                      ? '0 16px 40px rgba(229, 9, 10, 0.36)'
                      : '0 12px 28px rgba(17,17,17,0.18)',
                }}
              >
                BUY NOW →
              </div>

              {clickLocal >= 0 && clickLocal < 22 && (
                <div
                  style={{
                    position: 'absolute',
                    left: '55%',
                    top: '50%',
                    width: 44 + rippleProgress * 160,
                    height: 44 + rippleProgress * 160,
                    borderRadius: '50%',
                    border: '4px solid rgba(255,255,255,0.85)',
                    transform: 'translate(-50%, -50%)',
                    opacity: 1 - rippleProgress,
                    pointerEvents: 'none',
                  }}
                />
              )}

              <svg
                width="48"
                height="48"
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

          {/* BOTTOM: Payoff Headline */}
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <MaskedKineticWord inline startFrame={CUES.hookItsMore} fontSize={54} fontWeight={700}>
                It&apos;s
              </MaskedKineticWord>
              <MaskedKineticWord
                inline
                startFrame={CUES.hookMoreThanButton}
                fontSize={70}
                fontWeight={900}
                color={PALETTE.redCream}
              >
                more than just
              </MaskedKineticWord>
            </div>
            <MaskedKineticWord
              startFrame={CUES.hookMoreThanButton + 5}
              fontSize={74}
              fontWeight={900}
              color={PALETTE.redCream}
            >
              a button!
            </MaskedKineticWord>
          </div>
        </AbsoluteFill>
      </ZoomCamera>
    </PaperCreamVertical>
  );
};
