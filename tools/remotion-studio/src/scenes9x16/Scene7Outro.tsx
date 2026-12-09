import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  DeepBlackVertical,
  MaskedKineticWord,
  ZoomCamera,
} from '../components/EditorialChrome';
import { CUES, PALETTE, SCENES } from '../lib/timing';

const S = SCENES.outro.start; // 1560

export const Scene7Outro9x16: React.FC = () => {
  const frame = useCurrentFrame(); // local 0..180
  const { fps } = useVideoConfig();

  const fBuyNow = CUES.outroBuyNow - S; // 32
  const fConnects = CUES.outroConnects - S; // 51
  const fEntire = CUES.outroEntireSystem - S; // 68
  const fFollow = CUES.outroFollow - S; // 101
  const fSimple = CUES.outroSimple - S; // 130

  const nodes = ['Buy Now', 'Frontend', 'Backend', 'Database', 'Payment', 'Delivery'];

  const endFade = interpolate(frame, [168, 180], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const underlineProg = interpolate(frame, [fSimple, fSimple + 18], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <DeepBlackVertical tag="07 // CONNECTED SYSTEM">
      <ZoomCamera
        keyframes={[0, 24, 58, 135, 180]}
        scales={[1.20, 1.0, 1.0, 1.06, 1.03]}
        origin="50% 52%"
      >
        <AbsoluteFill
          style={{
            padding: '150px 64px 120px',
            justifyContent: 'space-between',
            alignItems: 'center',
            opacity: endFade,
          }}
        >
          {/* TOP: 2x3 Connected Pipeline Grid for 9:16 */}
          <div
            style={{
              width: '100%',
              maxWidth: 880,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 18,
            }}
          >
            {nodes.map((node, i) => {
              const nodeFrame = 10 + i * 9;
              const active = frame >= nodeFrame;
              const p = spring({
                frame: Math.max(0, frame - nodeFrame),
                fps,
                config: { damping: 14, stiffness: 180 },
              });
              const isHighlighted = frame >= fEntire;
              return (
                <div
                  key={node}
                  style={{
                    padding: '22px 16px',
                    borderRadius: 16,
                    backgroundColor: isHighlighted ? 'rgba(255,36,38,0.14)' : PALETTE.blackElevated,
                    border: `2px solid ${
                      isHighlighted
                        ? PALETTE.redDark
                        : active
                        ? 'rgba(255,255,255,0.28)'
                        : 'rgba(255,255,255,0.08)'
                    }`,
                    color: '#FFFFFF',
                    fontSize: 26,
                    fontWeight: 800,
                    textAlign: 'center',
                    boxShadow: isHighlighted ? '0 0 28px rgba(255,36,38,0.28)' : undefined,
                    opacity: active ? 1 : 0.25,
                    transform: `scale(${active ? interpolate(p, [0, 1], [0.85, 1]) : 0.85})`,
                  }}
                >
                  <span style={{ color: PALETTE.redDark, marginRight: 8 }}>0{i + 1}</span>
                  {node}
                </div>
              );
            })}
          </div>

          {/* CENTER: Bold Kinetic Payoff */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14 }}>
            <MaskedKineticWord startFrame={4} fontSize={52} fontWeight={700} color="#D4D4D8">
              And that&apos;s how a simple
            </MaskedKineticWord>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <MaskedKineticWord inline startFrame={fBuyNow} fontSize={58} fontWeight={900} color="#FFFFFF">
                Buy Now
              </MaskedKineticWord>
              <MaskedKineticWord inline startFrame={fConnects} fontSize={50} fontWeight={700} color="#D4D4D8">
                button connects an
              </MaskedKineticWord>
            </div>
            <MaskedKineticWord startFrame={fEntire} fontSize={114} fontWeight={900} color={PALETTE.redDark} glow>
              ENTIRE
            </MaskedKineticWord>
            <MaskedKineticWord startFrame={fEntire + 4} fontSize={118} fontWeight={900} color={PALETTE.redDark} glow>
              SYSTEM!
            </MaskedKineticWord>
          </div>

          {/* BOTTOM: Clean Editorial End Frame */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center' }}>
            <MaskedKineticWord startFrame={fFollow} fontSize={44} fontWeight={700} color="#F5F5F5">
              Follow for more tech
            </MaskedKineticWord>
            <MaskedKineticWord startFrame={fSimple} fontSize={48} fontWeight={900} color="#FFFFFF">
              explained simply.
            </MaskedKineticWord>
            <div style={{ width: 380, height: 5, backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 999, overflow: 'hidden' }}>
              <div
                style={{
                  width: `${underlineProg}%`,
                  height: '100%',
                  backgroundColor: PALETTE.redDark,
                  boxShadow: `0 0 14px ${PALETTE.redDark}`,
                }}
              />
            </div>
          </div>
        </AbsoluteFill>
      </ZoomCamera>
    </DeepBlackVertical>
  );
};
