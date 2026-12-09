import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  IrisCircleWipe,
  MaskedKineticWord,
  PaperCreamVertical,
  ZoomCamera,
} from '../components/EditorialChrome';
import { CUES, PALETTE, SCENES } from '../lib/timing';

const S = SCENES.frontend.start; // 187

export const Scene2Frontend9x16: React.FC = () => {
  const frame = useCurrentFrame(); // local 0..281
  const { fps } = useVideoConfig();

  const fFrontend = CUES.feFrontend - S; // 27
  const fEverything = CUES.feEverything - S; // 48
  const fImages = CUES.feImages - S; // 79
  const fPrices = CUES.fePrices - S; // 109
  const fButtons = CUES.feButtons - S; // 125
  const fCart = CUES.feCart - S; // 144
  const fBuilt = CUES.feBuiltUsing - S; // 178
  const fHtml = CUES.feHtml - S; // 205
  const fCss = CUES.feCss - S; // 224
  const fJs = CUES.feJs - S; // 245

  const activeHighlight = (cueFrame: number) =>
    frame >= cueFrame && frame < cueFrame + 28;

  const techItems = [
    { name: 'HTML', logo: 'logos/html5.svg', cue: fHtml, sub: 'Structure' },
    { name: 'CSS', logo: 'logos/css3.svg', cue: fCss, sub: 'Styling' },
    { name: 'JavaScript', logo: 'logos/javascript.svg', cue: fJs, sub: 'Interactivity' },
  ];

  return (
    <PaperCreamVertical showRibbon tag="02 // FRONTEND">
      <ZoomCamera
        keyframes={[0, 16, 70, 125, 165, 200, 266]}
        scales={[1.14, 1.0, 1.0, 1.08, 1.08, 1.0, 1.0]}
        origin="50% 52%"
      >
        <AbsoluteFill
          style={{
            padding: '124px 56px 86px',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {/* TOP: Oversized FRONTEND + Pills */}
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 12 }}>
            <MaskedKineticWord startFrame={2} fontSize={44} fontWeight={700} color="#57534E">
              First, there&apos;s the
            </MaskedKineticWord>
            <MaskedKineticWord startFrame={fFrontend} fontSize={122} fontWeight={900} color={PALETTE.redCream}>
              FRONTEND.
            </MaskedKineticWord>
            <MaskedKineticWord startFrame={fEverything} fontSize={46} fontWeight={700}>
              It&apos;s everything you see —
            </MaskedKineticWord>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', marginTop: 8 }}>
              {[
                { label: 'Product Images', cue: fImages },
                { label: 'Prices', cue: fPrices },
                { label: 'Buttons', cue: fButtons },
                { label: 'Shopping Cart', cue: fCart },
              ].map((pill) => {
                const vis = frame >= pill.cue;
                const active = activeHighlight(pill.cue);
                const p = spring({
                  frame: Math.max(0, frame - pill.cue),
                  fps,
                  config: { damping: 14, stiffness: 190 },
                });
                return (
                  <div
                    key={pill.label}
                    style={{
                      padding: '11px 22px',
                      borderRadius: 999,
                      fontSize: 24,
                      fontWeight: 800,
                      backgroundColor: active ? PALETTE.redCream : '#FFFFFF',
                      color: active ? '#FFFFFF' : PALETTE.inkDark,
                      border: `2px solid ${active ? PALETTE.redCream : 'rgba(17,17,17,0.14)'}`,
                      boxShadow: active ? '0 10px 26px rgba(229,9,10,0.28)' : '0 6px 16px rgba(0,0,0,0.05)',
                      opacity: vis ? 1 : 0,
                      transform: `scale(${visibleScale(vis, p)})`,
                    }}
                  >
                    {pill.label}
                  </div>
                );
              })}
            </div>
          </div>

          {/* CENTER: Storefront Browser Mockup */}
          <div
            style={{
              width: '100%',
              backgroundColor: '#FFFFFF',
              borderRadius: 24,
              boxShadow: '0 30px 80px rgba(17,17,17,0.14)',
              border: '1px solid rgba(17,17,17,0.1)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: 52,
                backgroundColor: '#F3EFEA',
                borderBottom: '1px solid rgba(17,17,17,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 22px',
              }}
            >
              <div style={{ display: 'flex', gap: 8 }}>
                <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#EF4444' }} />
                <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
                <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#22C55E' }} />
              </div>
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  padding: '6px 24px',
                  borderRadius: 8,
                  fontSize: 15,
                  fontWeight: 600,
                  color: '#57534E',
                  border: '1px solid rgba(17,17,17,0.08)',
                }}
              >
                shop.studiogear.dev/keypro-75
              </div>
              <div
                style={{
                  padding: '6px 14px',
                  borderRadius: 999,
                  backgroundColor: activeHighlight(fCart) ? PALETTE.redCream : PALETTE.inkDark,
                  color: '#FFFFFF',
                  fontSize: 14,
                  fontWeight: 800,
                  transform: `scale(${activeHighlight(fCart) ? 1.12 : 1})`,
                }}
              >
                CART ({frame >= fCart ? 1 : 0})
              </div>
            </div>

            <div style={{ padding: 30, display: 'flex', gap: 28, alignItems: 'center' }}>
              <div
                style={{
                  width: 340,
                  height: 290,
                  borderRadius: 18,
                  backgroundColor: '#F5F0E8',
                  border: activeHighlight(fImages) ? `3px solid ${PALETTE.redCream}` : '2px solid rgba(17,17,17,0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <svg width="260" height="140" viewBox="0 0 460 200">
                  <rect x="20" y="26" width="420" height="148" rx="14" fill="#1D1D20" />
                  {[0, 1, 2, 3].map((row) =>
                    Array.from({ length: 12 }).map((_, col) => (
                      <rect
                        key={`${row}-${col}`}
                        x={44 + col * 31}
                        y={50 + row * 26}
                        width={26}
                        height={20}
                        rx={4}
                        fill={row === 0 && col === 0 ? PALETTE.redCream : '#323238'}
                      />
                    ))
                  )}
                </svg>
              </div>

              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#78716C', letterSpacing: '0.1em' }}>
                  WIRELESS MECHANICAL
                </div>
                <div style={{ fontSize: 34, fontWeight: 900, color: PALETTE.inkDark, lineHeight: 1.1 }}>
                  KeyPro 75 Studio
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'baseline',
                    gap: 10,
                    padding: '6px 14px',
                    borderRadius: 10,
                    alignSelf: 'flex-start',
                    backgroundColor: activeHighlight(fPrices) ? 'rgba(229,9,10,0.10)' : 'transparent',
                    border: activeHighlight(fPrices) ? `2px solid ${PALETTE.redCream}` : '2px solid transparent',
                  }}
                >
                  <span style={{ fontSize: 42, fontWeight: 900, color: activeHighlight(fPrices) ? PALETTE.redCream : PALETTE.inkDark }}>
                    $149.00
                  </span>
                </div>
                <div style={{ display: 'flex', gap: 12, marginTop: 6 }}>
                  <div
                    style={{
                      flex: 1,
                      height: 58,
                      borderRadius: 12,
                      backgroundColor: activeHighlight(fButtons) ? PALETTE.redCream : PALETTE.inkDark,
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 20,
                      fontWeight: 800,
                    }}
                  >
                    Buy Now
                  </div>
                  <div
                    style={{
                      flex: 1,
                      height: 58,
                      borderRadius: 12,
                      backgroundColor: '#F3EFEA',
                      color: PALETTE.inkDark,
                      border: '1.5px solid rgba(17,17,17,0.16)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 20,
                      fontWeight: 700,
                    }}
                  >
                    Add to Cart
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM: Built using HTML, CSS, JavaScript */}
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 18,
              opacity: interpolate(frame, [fBuilt - 4, fBuilt + 6], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            <MaskedKineticWord startFrame={fBuilt} fontSize={40} fontWeight={800}>
              Built using
            </MaskedKineticWord>

            <div style={{ display: 'flex', gap: 18, width: '100%', justifyContent: 'center' }}>
              {techItems.map((item) => {
                const p = spring({
                  frame: Math.max(0, frame - item.cue),
                  fps,
                  config: { damping: 13, stiffness: 180 },
                });
                const vis = frame >= item.cue;
                return (
                  <div
                    key={item.name}
                    style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 12,
                      padding: '16px 12px',
                      borderRadius: 18,
                      backgroundColor: '#FFFFFF',
                      border: '1.5px solid rgba(17,17,17,0.1)',
                      boxShadow: '0 10px 26px rgba(0,0,0,0.06)',
                      opacity: vis ? 1 : 0,
                      transform: `translateY(${vis ? interpolate(p, [0, 1], [24, 0]) : 24}px) scale(${visibleScale(vis, p)})`,
                    }}
                  >
                    <Img src={staticFile(item.logo)} style={{ width: 52, height: 52, objectFit: 'contain' }} />
                    <div>
                      <div style={{ fontSize: 26, fontWeight: 900, color: PALETTE.inkDark }}>{item.name}</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: PALETTE.redCream }}>{item.sub}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </AbsoluteFill>
      </ZoomCamera>

      <IrisCircleWipe startFrame={266} durationFrames={15} color={PALETTE.black} />
    </PaperCreamVertical>
  );
};

function visibleScale(vis: boolean, p: number) {
  return vis ? interpolate(p, [0, 1], [0.85, 1]) : 0.85;
}
