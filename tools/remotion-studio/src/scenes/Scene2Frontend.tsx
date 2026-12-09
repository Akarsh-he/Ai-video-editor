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
  PaperCreamCanvas,
} from '../components/EditorialChrome';
import { CUES, PALETTE, SCENES } from '../lib/timing';

const S = SCENES.frontend.start; // 187

export const Scene2Frontend: React.FC = () => {
  const frame = useCurrentFrame(); // local frame 0..281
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

  const browserSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 16, stiffness: 130 },
  });
  const browserY = interpolate(browserSpring, [0, 1], [60, 0]);
  const browserScale = interpolate(browserSpring, [0, 1], [0.96, 1]);

  const activeHighlight = (cueFrame: number) =>
    frame >= cueFrame && frame < cueFrame + 28;

  const techItems = [
    { name: 'HTML', logo: 'logos/html5.svg', cue: fHtml, sub: 'Structure' },
    { name: 'CSS', logo: 'logos/css3.svg', cue: fCss, sub: 'Styling' },
    { name: 'JavaScript', logo: 'logos/javascript.svg', cue: fJs, sub: 'Interactivity' },
  ];

  return (
    <PaperCreamCanvas showRibbon tag="02 // FRONTEND">
      <AbsoluteFill style={{ padding: '92px 76px 56px', justifyContent: 'space-between' }}>
        {/* TOP SECTION: Two-column editorial spread */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 56,
            flex: 1,
          }}
        >
          {/* LEFT: Oversized Masked FRONTEND + Kinetic Checklist */}
          <div style={{ width: 690, display: 'flex', flexDirection: 'column', gap: 18 }}>
            <MaskedKineticWord startFrame={2} fontSize={44} fontWeight={700} color="#57534E">
              First, there&apos;s the
            </MaskedKineticWord>

            <MaskedKineticWord
              startFrame={fFrontend}
              fontSize={114}
              fontWeight={900}
              color={PALETTE.redCream}
            >
              FRONTEND.
            </MaskedKineticWord>

            <MaskedKineticWord startFrame={fEverything} fontSize={46} fontWeight={700}>
              It&apos;s everything you see —
            </MaskedKineticWord>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 10 }}>
              {[
                { label: 'Product Images', cue: fImages },
                { label: 'Prices', cue: fPrices },
                { label: 'Buttons', cue: fButtons },
                { label: 'Shopping Cart', cue: fCart },
              ].map((pill) => {
                const visible = frame >= pill.cue;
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
                      padding: '12px 22px',
                      borderRadius: 999,
                      fontSize: 24,
                      fontWeight: 800,
                      backgroundColor: active ? PALETTE.redCream : '#FFFFFF',
                      color: active ? '#FFFFFF' : PALETTE.inkDark,
                      border: `2px solid ${active ? PALETTE.redCream : 'rgba(17,17,17,0.14)'}`,
                      boxShadow: active
                        ? '0 10px 26px rgba(229,9,10,0.28)'
                        : '0 6px 16px rgba(0,0,0,0.05)',
                      opacity: visible ? 1 : 0,
                      transform: `scale(${visible ? interpolate(p, [0, 1], [0.85, 1]) : 0.85})`,
                    }}
                  >
                    {pill.label}
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Realistic E-Commerce Storefront Browser Mockup */}
          <div
            style={{
              flex: 1,
              backgroundColor: '#FFFFFF',
              borderRadius: 20,
              boxShadow: '0 30px 80px rgba(17,17,17,0.14), 0 4px 16px rgba(17,17,17,0.06)',
              border: '1px solid rgba(17,17,17,0.1)',
              overflow: 'hidden',
              transform: `translateY(${browserY}px) scale(${browserScale})`,
            }}
          >
            {/* Browser Top Chrome */}
            <div
              style={{
                height: 46,
                backgroundColor: '#F3EFEA',
                borderBottom: '1px solid rgba(17,17,17,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 20px',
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
                  padding: '5px 28px',
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#57534E',
                  border: '1px solid rgba(17,17,17,0.08)',
                }}
              >
                https://shop.studiogear.dev/keypro-75
              </div>
              {/* Cart Badge highlights on fCart */}
              <div
                style={{
                  padding: '5px 14px',
                  borderRadius: 999,
                  backgroundColor: activeHighlight(fCart) ? PALETTE.redCream : PALETTE.inkDark,
                  color: '#FFFFFF',
                  fontSize: 13,
                  fontWeight: 800,
                  transform: `scale(${activeHighlight(fCart) ? 1.12 : 1})`,
                }}
              >
                CART ({frame >= fCart ? 1 : 0})
              </div>
            </div>

            {/* Storefront Body */}
            <div style={{ padding: 28, display: 'flex', gap: 28, alignItems: 'center' }}>
              {/* Product Photo Area (highlights on fImages) */}
              <div
                style={{
                  width: 340,
                  height: 290,
                  borderRadius: 16,
                  backgroundColor: '#F5F0E8',
                  border: activeHighlight(fImages)
                    ? `3px solid ${PALETTE.redCream}`
                    : '2px solid rgba(17,17,17,0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  boxShadow: activeHighlight(fImages)
                    ? '0 0 0 6px rgba(229,9,10,0.12)'
                    : undefined,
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
                <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
                  {['#18181B', '#E5090A', '#D6D3CD'].map((swatch) => (
                    <span
                      key={swatch}
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: '50%',
                        backgroundColor: swatch,
                        border: '2px solid #FFF',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Product Details Area */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#78716C', letterSpacing: '0.1em' }}>
                  WIRELESS MECHANICAL
                </div>
                <div style={{ fontSize: 30, fontWeight: 900, color: PALETTE.inkDark, lineHeight: 1.1 }}>
                  KeyPro 75 Studio
                </div>

                {/* Price highlights on fPrices */}
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'baseline',
                    gap: 10,
                    padding: '6px 14px',
                    borderRadius: 10,
                    alignSelf: 'flex-start',
                    backgroundColor: activeHighlight(fPrices)
                      ? 'rgba(229,9,10,0.10)'
                      : 'transparent',
                    border: activeHighlight(fPrices)
                      ? `2px solid ${PALETTE.redCream}`
                      : '2px solid transparent',
                  }}
                >
                  <span
                    style={{
                      fontSize: 38,
                      fontWeight: 900,
                      color: activeHighlight(fPrices) ? PALETTE.redCream : PALETTE.inkDark,
                    }}
                  >
                    $149.00
                  </span>
                  <span style={{ fontSize: 18, color: '#A8A29E', textDecoration: 'line-through' }}>
                    $189.00
                  </span>
                </div>

                {/* Buttons highlight on fButtons */}
                <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                  <div
                    style={{
                      flex: 1,
                      height: 54,
                      borderRadius: 12,
                      backgroundColor: activeHighlight(fButtons) ? PALETTE.redCream : PALETTE.inkDark,
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 18,
                      fontWeight: 800,
                      transform: `scale(${activeHighlight(fButtons) ? 1.04 : 1})`,
                    }}
                  >
                    Buy Now
                  </div>
                  <div
                    style={{
                      flex: 1,
                      height: 54,
                      borderRadius: 12,
                      backgroundColor: '#F3EFEA',
                      color: PALETTE.inkDark,
                      border: '1.5px solid rgba(17,17,17,0.16)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 18,
                      fontWeight: 700,
                    }}
                  >
                    Add to Cart
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM STRIP: Built using HTML, CSS, and JavaScript */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 48,
            backgroundColor: 'rgba(255,255,255,0.9)',
            border: '1px solid rgba(17,17,17,0.1)',
            borderRadius: 20,
            padding: '20px 44px',
            boxShadow: '0 16px 40px rgba(0,0,0,0.06)',
            opacity: interpolate(frame, [fBuilt - 4, fBuilt + 6], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <MaskedKineticWord startFrame={fBuilt} fontSize={36} fontWeight={800}>
            Built using
          </MaskedKineticWord>

          <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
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
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: '10px 24px',
                    borderRadius: 14,
                    backgroundColor: '#FFFFFF',
                    border: '1.5px solid rgba(17,17,17,0.1)',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.06)',
                    opacity: vis ? 1 : 0,
                    transform: `translateY(${vis ? interpolate(p, [0, 1], [24, 0]) : 24}px) scale(${
                      vis ? interpolate(p, [0, 1], [0.85, 1]) : 0.85
                    })`,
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

      {/* Expanding Black Circle Iris Wipe into Scene 3 */}
      <IrisCircleWipe startFrame={266} durationFrames={15} color={PALETTE.black} />
    </PaperCreamCanvas>
  );
};
