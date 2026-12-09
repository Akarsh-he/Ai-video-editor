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
import { DeepBlackCanvas, MaskedKineticWord } from '../components/EditorialChrome';
import { CUES, PALETTE, SCENES } from '../lib/timing';

const S = SCENES.backend.start; // 468

export const Scene3Backend: React.FC = () => {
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

  // Request packet travels from Browser (left) to Server (right) between fRequest and fBackend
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
    <DeepBlackCanvas tag="03 // BACKEND">
      <AbsoluteFill style={{ padding: '94px 86px 64px', justifyContent: 'space-between' }}>
        {/* TOP HEADLINE */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, flexWrap: 'wrap' }}>
          <MaskedKineticWord
            inline
            startFrame={fMagicPhrase}
            fontSize={56}
            fontWeight={700}
            color={PALETTE.inkLight}
          >
            But here&apos;s where
          </MaskedKineticWord>
          <MaskedKineticWord
            inline
            startFrame={fMagicWord}
            fontSize={76}
            fontWeight={900}
            color={PALETTE.redDark}
            glow
          >
            THE MAGIC HAPPENS.
          </MaskedKineticWord>
        </div>

        {/* CENTER: Clean Browser -> API Request -> Server Architecture */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 28,
            margin: '12px 0',
          }}
        >
          {/* Left Node: Browser Click */}
          <div
            style={{
              width: 450,
              padding: 28,
              borderRadius: 20,
              backgroundColor: PALETTE.blackElevated,
              border: `1.5px solid ${
                frame >= fClickBuyNow && frame < fRequest ? PALETTE.redDark : PALETTE.blackBorder
              }`,
              boxShadow:
                frame >= fClickBuyNow && frame < fRequest
                  ? '0 0 36px rgba(255,36,38,0.25)'
                  : '0 20px 50px rgba(0,0,0,0.5)',
              opacity: interpolate(frame, [fClickBuyNow - 8, fClickBuyNow + 4], [0.25, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 700, color: PALETTE.inkMutedLight, letterSpacing: '0.12em' }}>
              CLIENT BROWSER
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#FFFFFF', marginTop: 8, marginBottom: 18 }}>
              Click &ldquo;Buy Now&rdquo;
            </div>
            <div
              style={{
                padding: '12px 16px',
                borderRadius: 10,
                backgroundColor: '#070709',
                border: '1px solid rgba(255,255,255,0.08)',
                fontFamily: 'monospace',
                fontSize: 16,
                color: '#E5E7EB',
              }}
            >
              <span style={{ color: PALETTE.redDark, fontWeight: 700 }}>POST</span> /api/v1/checkout
            </div>
          </div>

          {/* Middle Conduit: Traveling Request Packet */}
          <div style={{ flex: 1, position: 'relative', height: 96, display: 'flex', alignItems: 'center' }}>
            {/* Dashed Line */}
            <div
              style={{
                width: '100%',
                height: 3,
                backgroundImage:
                  'repeating-linear-gradient(to right, rgba(255,255,255,0.28) 0 14px, transparent 14px 26px)',
              }}
            />
            {/* Red Progress Glow Trail */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                width: `${packetProg * 100}%`,
                height: 4,
                backgroundColor: PALETTE.redDark,
                boxShadow: `0 0 20px ${PALETTE.redDark}`,
              }}
            />
            {/* Flying Request Pill */}
            {packetVisible && (
              <div
                style={{
                  position: 'absolute',
                  left: `${packetProg * 78}%`,
                  transform: 'translateY(-44px)',
                  padding: '8px 18px',
                  borderRadius: 999,
                  backgroundColor: PALETTE.redDark,
                  color: '#FFFFFF',
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  boxShadow: `0 0 28px ${PALETTE.redGlow}`,
                  whiteSpace: 'nowrap',
                }}
              >
                HTTPS REQUEST →
              </div>
            )}
          </div>

          {/* Right Node: Oversized BACKEND Server */}
          <div
            style={{
              width: 560,
              padding: 32,
              borderRadius: 22,
              backgroundColor: PALETTE.blackElevated,
              border: `2px solid ${frame >= fBackend ? PALETTE.redDark : PALETTE.blackBorder}`,
              boxShadow:
                frame >= fBackend
                  ? '0 0 55px rgba(255, 36, 38, 0.28)'
                  : '0 20px 50px rgba(0,0,0,0.5)',
              transform: `scale(${frame >= fBackend ? interpolate(backendPop, [0, 1], [0.95, 1.02]) : 0.95})`,
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 700, color: PALETTE.inkMutedLight, letterSpacing: '0.14em' }}>
              APPLICATION SERVER
            </div>
            <MaskedKineticWord
              startFrame={fBackend}
              fontSize={86}
              fontWeight={900}
              color={PALETTE.redDark}
              glow
            >
              BACKEND
            </MaskedKineticWord>
            <div style={{ fontSize: 19, fontWeight: 500, color: '#D4D4D8', marginTop: 8 }}>
              Validates auth, business rules &amp; orchestrates services
            </div>
          </div>
        </div>

        {/* BOTTOM: Powered by Node.js, Python, or Java */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 18,
            borderTop: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          <MaskedKineticWord startFrame={fPowered} fontSize={36} fontWeight={700} color="#D4D4D8">
            Powered by technologies like
          </MaskedKineticWord>

          <div style={{ display: 'flex', gap: 28 }}>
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
                    display: 'flex',
                    alignItems: 'center',
                    gap: 18,
                    padding: '16px 28px',
                    borderRadius: 16,
                    backgroundColor: '#16161A',
                    border: '1.5px solid rgba(255,255,255,0.14)',
                    boxShadow: '0 14px 32px rgba(0,0,0,0.5)',
                    opacity: vis ? 1 : 0,
                    transform: `translateY(${vis ? interpolate(p, [0, 1], [28, 0]) : 28}px) scale(${
                      vis ? interpolate(p, [0, 1], [0.88, 1]) : 0.88
                    })`,
                  }}
                >
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 12,
                      backgroundColor: 'rgba(255,255,255,0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Img src={staticFile(item.logo)} style={{ width: 48, height: 48, objectFit: 'contain' }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 28, fontWeight: 900, color: '#FFFFFF' }}>{item.name}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: PALETTE.redDark }}>{item.tag}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    </DeepBlackCanvas>
  );
};
