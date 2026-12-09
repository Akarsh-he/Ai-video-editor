import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { DeepBlackCanvas, MaskedKineticWord } from '../components/EditorialChrome';
import { CUES, PALETTE, SCENES } from '../lib/timing';

const S = SCENES.outro.start; // 1560

export const Scene7Outro: React.FC = () => {
  const frame = useCurrentFrame(); // local 0..180
  const { fps } = useVideoConfig();

  const fBuyNow = CUES.outroBuyNow - S; // 32
  const fConnects = CUES.outroConnects - S; // 51
  const fEntire = CUES.outroEntireSystem - S; // 68
  const fFollow = CUES.outroFollow - S; // 101
  const fSimple = CUES.outroSimple - S; // 130

  const nodes = [
    'Buy Now',
    'Frontend',
    'Backend',
    'Database',
    'Payment',
    'Delivery',
  ];

  // Final soft fade to black at very end (172..180)
  const endFade = interpolate(frame, [168, 180], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const underlineProg = interpolate(frame, [fSimple, fSimple + 18], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <DeepBlackCanvas tag="07 // CONNECTED SYSTEM">
      <AbsoluteFill
        style={{
          padding: '108px 92px 86px',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: endFade,
        }}
      >
        {/* TOP: Full Connected 6-Node Pipeline */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            width: '100%',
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
              <React.Fragment key={node}>
                <div
                  style={{
                    padding: '16px 26px',
                    borderRadius: 14,
                    backgroundColor: isHighlighted ? 'rgba(255,36,38,0.14)' : PALETTE.blackElevated,
                    border: `2px solid ${
                      isHighlighted
                        ? PALETTE.redDark
                        : active
                        ? 'rgba(255,255,255,0.28)'
                        : 'rgba(255,255,255,0.08)'
                    }`,
                    color: '#FFFFFF',
                    fontSize: 22,
                    fontWeight: 800,
                    boxShadow: isHighlighted ? '0 0 28px rgba(255,36,38,0.28)' : undefined,
                    opacity: active ? 1 : 0.25,
                    transform: `scale(${active ? interpolate(p, [0, 1], [0.85, 1]) : 0.85})`,
                  }}
                >
                  {node}
                </div>
                {i < nodes.length - 1 && (
                  <div
                    style={{
                      width: 34,
                      height: 3,
                      backgroundColor: frame >= nodeFrame + 5 ? PALETTE.redDark : 'rgba(255,255,255,0.18)',
                      boxShadow: frame >= nodeFrame + 5 ? `0 0 12px ${PALETTE.redDark}` : undefined,
                    }}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* CENTER: Bold Kinetic Payoff */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, flexWrap: 'wrap', justifyContent: 'center' }}>
            <MaskedKineticWord inline startFrame={4} fontSize={48} fontWeight={700} color="#D4D4D8">
              And that&apos;s how a simple
            </MaskedKineticWord>
            <MaskedKineticWord inline startFrame={fBuyNow} fontSize={54} fontWeight={900} color="#FFFFFF">
              Buy Now
            </MaskedKineticWord>
            <MaskedKineticWord inline startFrame={fConnects} fontSize={48} fontWeight={700} color="#D4D4D8">
              button connects an
            </MaskedKineticWord>
          </div>

          <MaskedKineticWord
            startFrame={fEntire}
            fontSize={124}
            fontWeight={900}
            color={PALETTE.redDark}
            glow
          >
            ENTIRE SYSTEM!
          </MaskedKineticWord>
        </div>

        {/* BOTTOM: Clean Editorial End Frame */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
            <MaskedKineticWord inline startFrame={fFollow} fontSize={42} fontWeight={700} color="#F5F5F5">
              Follow for more tech
            </MaskedKineticWord>
            <MaskedKineticWord
              inline
              startFrame={fSimple}
              fontSize={44}
              fontWeight={900}
              color="#FFFFFF"
            >
              explained simply.
            </MaskedKineticWord>
          </div>
          <div
            style={{
              width: 340,
              height: 4,
              backgroundColor: 'rgba(255,255,255,0.12)',
              borderRadius: 999,
              overflow: 'hidden',
            }}
          >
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
    </DeepBlackCanvas>
  );
};
