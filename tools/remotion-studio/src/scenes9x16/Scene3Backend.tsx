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
  DeepBlackVertical,
  MaskedKineticWord,
  ZoomCamera,
} from '../components/EditorialChrome';
import { CUES, PALETTE, SCENES } from '../lib/timing';

const S = SCENES.backend.start; // 468

export const Scene3Backend9x16: React.FC = () => {
  const frame = useCurrentFrame(); // local 0..298
  const { fps } = useVideoConfig();

  const fMagicPhrase = CUES.beMagicPhrase - S; // 5
  const fMagicWord = CUES.beMagicWord - S; // 31
  const fClickBuyNow = CUES.beClickBuyNow - S; // 69
  const fRequest = CUES.beRequest - S; // 99
  const fBackend = CUES.beBackend - S; // 136
  const fPowered = CUES.bePoweredBy - S; // 165
  const fNode = CUES.beNode - S; // 219
  const fPython = CUES.bePython - S; // 243
  const fJava = CUES.beJava - S; // 276

  const packetProg = interpolate(frame, [fRequest, fBackend + 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const packetVisible = frame >= fRequest && frame <= fBackend + 16;

  const backendPop = spring({
    frame: Math.max(0, frame - fBackend),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const logos = [
    { name: 'Node.js', logo: 'logos/nodejs.svg', cue: fNode, tag: 'Runtime' },
    { name: 'Python', logo: 'logos/python.svg', cue: fPython, tag: 'API & ML' },
    { name: 'Java', logo: 'logos/java.svg', cue: fJava, tag: 'Enterprise' },
  ];

  return (
    <DeepBlackVertical tag="03 // BACKEND">
      <ZoomCamera
        keyframes={[0, 18, 95, 150, 195, 298]}
        scales={[1.16, 1.0, 1.0, 1.08, 1.0, 1.03]}
        origin="50% 56%"
      >
        <AbsoluteFill
          style={{
            padding: '132px 60px 90px',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {/* TOP HEADLINE */}
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <MaskedKineticWord startFrame={fMagicPhrase} fontSize={54} fontWeight={700} color={PALETTE.inkLight}>
              But here&apos;s where
            </MaskedKineticWord>
            <MaskedKineticWord startFrame={fMagicWord} fontSize={82} fontWeight={900} color={PALETTE.redDark} glow>
              THE MAGIC HAPPENS.
            </MaskedKineticWord>
          </div>

          {/* CENTER VERTICAL FLOW: Browser -> Traveling Request -> BACKEND Server */}
          <div
            style={{
              width: '100%',
              maxWidth: 860,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 0,
            }}
          >
            {/* Browser Card */}
            <div
              style={{
                width: '100%',
                padding: '28px 34px',
                borderRadius: 22,
                backgroundColor: PALETTE.blackElevated,
                border: `1.5px solid ${
                  frame >= fClickBuyNow && frame < fRequest ? PALETTE.redDark : PALETTE.blackBorder
                }`,
                boxShadow:
                  frame >= fClickBuyNow && frame < fRequest
                    ? '0 0 36px rgba(255,36,38,0.28)'
                    : '0 20px 50px rgba(0,0,0,0.5)',
                opacity: interpolate(frame, [fClickBuyNow - 8, fClickBuyNow + 4], [0.25, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: PALETTE.inkMutedLight, letterSpacing: '0.12em' }}>
                  CLIENT BROWSER
                </span>
                <span style={{ fontSize: 22, fontWeight: 800, color: '#FFFFFF' }}>Click &ldquo;Buy Now&rdquo;</span>
              </div>
              <div
                style={{
                  marginTop: 14,
                  padding: '14px 18px',
                  borderRadius: 12,
                  backgroundColor: '#070709',
                  border: '1px solid rgba(255,255,255,0.08)',
                  fontFamily: 'monospace',
                  fontSize: 20,
                  color: '#E5E7EB',
                }}
              >
                <span style={{ color: PALETTE.redDark, fontWeight: 700 }}>POST</span> /api/v1/checkout
              </div>
            </div>

            {/* Vertical Conduit */}
            <div style={{ width: 6, height: 180, position: 'relative', display: 'flex', justifyContent: 'center' }}>
              <div
                style={{
                  width: 3,
                  height: '100%',
                  backgroundImage:
                    'repeating-linear-gradient(to bottom, rgba(255,255,255,0.28) 0 12px, transparent 12px 24px)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  width: 4,
                  height: `${packetProg * 100}%`,
                  backgroundColor: PALETTE.redDark,
                  boxShadow: `0 0 22px ${PALETTE.redDark}`,
                }}
              />
              {packetVisible && (
                <div
                  style={{
                    position: 'absolute',
                    top: `${packetProg * 72}%`,
                    padding: '10px 22px',
                    borderRadius: 999,
                    backgroundColor: PALETTE.redDark,
                    color: '#FFFFFF',
                    fontSize: 18,
                    fontWeight: 900,
                    letterSpacing: '0.06em',
                    boxShadow: `0 0 28px ${PALETTE.redGlow}`,
                    whiteSpace: 'nowrap',
                  }}
                >
                  HTTPS REQUEST ↓
                </div>
              )}
            </div>

            {/* BACKEND Server Card */}
            <div
              style={{
                width: '100%',
                padding: '34px 36px',
                borderRadius: 24,
                backgroundColor: PALETTE.blackElevated,
                border: `2px solid ${frame >= fBackend ? PALETTE.redDark : PALETTE.blackBorder}`,
                boxShadow:
                  frame >= fBackend
                    ? '0 0 55px rgba(255, 36, 38, 0.30)'
                    : '0 20px 50px rgba(0,0,0,0.5)',
                textAlign: 'center',
                transform: `scale(${frame >= fBackend ? interpolate(backendPop, [0, 1], [0.95, 1.02]) : 0.95})`,
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 700, color: PALETTE.inkMutedLight, letterSpacing: '0.14em' }}>
                APPLICATION SERVER
              </div>
              <MaskedKineticWord startFrame={fBackend} fontSize={106} fontWeight={900} color={PALETTE.redDark} glow>
                BACKEND
              </MaskedKineticWord>
              <div style={{ fontSize: 22, fontWeight: 500, color: '#D4D4D8', marginTop: 8 }}>
                Validates auth, business rules &amp; routes services
              </div>
            </div>
          </div>

          {/* BOTTOM: Powered by Node.js, Python, or Java */}
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
            <MaskedKineticWord startFrame={fPowered} fontSize={38} fontWeight={700} color="#D4D4D8">
              Powered by technologies like
            </MaskedKineticWord>

            <div style={{ display: 'flex', gap: 18, width: '100%', justifyContent: 'center' }}>
              {logos.map((item) => {
                const vis = frame >= item.cue;
                const p = spring({
                  frame: Math.max(0, frame - item.cue),
                  fps,
                  config: { damping: 13, stiffness: 180 },
                });
                return (
                  <div
                    key={item.name}
                    style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 14,
                      padding: '18px 16px',
                      borderRadius: 18,
                      backgroundColor: '#16161A',
                      border: '1.5px solid rgba(255,255,255,0.16)',
                      opacity: vis ? 1 : 0,
                      transform: `translateY(${vis ? interpolate(p, [0, 1], [28, 0]) : 28}px) scale(${
                        vis ? interpolate(p, [0, 1], [0.88, 1]) : 0.88
                      })`,
                    }}
                  >
                    <div
                      style={{
                        width: 58,
                        height: 58,
                        borderRadius: 12,
                        backgroundColor: 'rgba(255,255,255,0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Img src={staticFile(item.logo)} style={{ width: 44, height: 44, objectFit: 'contain' }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 26, fontWeight: 900, color: '#FFFFFF' }}>{item.name}</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: PALETTE.redDark }}>{item.tag}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </AbsoluteFill>
      </ZoomCamera>
    </DeepBlackVertical>
  );
};
