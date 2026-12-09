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

const S = SCENES.payment.start; // 1094

export const Scene5Payment9x16: React.FC = () => {
  const frame = useCurrentFrame(); // local 0..226
  const { fps } = useVideoConfig();

  const fGateway = CUES.payGateway - S; // 15
  const fRazorpay = CUES.payRazorpay - S; // 53
  const fStripe = CUES.payStripe - S; // 74
  const fProcesses = CUES.payProcesses - S; // 103
  const fConfirms = CUES.payConfirms - S; // 150
  const fSuccess = CUES.paySuccessful - S; // 204

  const entryClip = interpolate(frame, [0, 10], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const procProg = interpolate(frame, [fProcesses, fConfirms + 20], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isSuccess = frame >= fSuccess - 6;
  const successSpring = spring({
    frame: Math.max(0, frame - (fSuccess - 6)),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  return (
    <DeepBlackVertical tag="05 // PAYMENT">
      <AbsoluteFill style={{ clipPath: `inset(0 ${entryClip}% 0 0)` }}>
        <ZoomCamera
          keyframes={[0, 16, 100, 185, 194, 214]}
          scales={[1.12, 1.0, 1.0, 1.08, 1.08, 1.0]}
          origin="50% 62%"
        >
          <AbsoluteFill
            style={{
              padding: '132px 60px 96px',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            {/* TOP: Masked PAYMENT + Razorpay & Stripe Pills */}
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 16 }}>
              <MaskedKineticWord startFrame={2} fontSize={42} fontWeight={700} color="#A3A3A3">
                Next, a secure gateway handles
              </MaskedKineticWord>
              <MaskedKineticWord startFrame={fGateway} fontSize={122} fontWeight={900} color={PALETTE.redDark} glow>
                PAYMENT.
              </MaskedKineticWord>
              <MaskedKineticWord startFrame={fRazorpay - 12} fontSize={36} fontWeight={700} color="#E5E5E5">
                Gateways like
              </MaskedKineticWord>

              <div style={{ display: 'flex', gap: 24, marginTop: 8 }}>
                {[
                  { name: 'Razorpay', logo: 'logos/razorpay.svg', cue: fRazorpay, w: 220 },
                  { name: 'Stripe', logo: 'logos/stripe.svg', cue: fStripe, w: 170 },
                ].map((gw) => {
                  const vis = frame >= gw.cue;
                  const p = spring({
                    frame: Math.max(0, frame - gw.cue),
                    fps,
                    config: { damping: 14, stiffness: 180 },
                  });
                  return (
                    <div
                      key={gw.name}
                      style={{
                        height: 102,
                        padding: '0 36px',
                        borderRadius: 18,
                        backgroundColor: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 18px 42px rgba(0,0,0,0.45)',
                        opacity: vis ? 1 : 0,
                        transform: `translateY(${vis ? interpolate(p, [0, 1], [24, 0]) : 24}px) scale(${
                          vis ? interpolate(p, [0, 1], [0.9, 1]) : 0.9
                        })`,
                      }}
                    >
                      <Img src={staticFile(gw.logo)} style={{ width: gw.w, height: 52, objectFit: 'contain' }} />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CENTER: Clearly Illustrative Checkout UI */}
            <div
              style={{
                width: '100%',
                maxWidth: 880,
                backgroundColor: PALETTE.blackElevated,
                borderRadius: 26,
                padding: 40,
                border: `2px solid ${isSuccess ? 'rgba(34, 197, 94, 0.65)' : PALETTE.blackBorder}`,
                boxShadow: isSuccess
                  ? '0 0 60px rgba(34, 197, 94, 0.20), 0 28px 60px rgba(0,0,0,0.6)'
                  : '0 28px 60px rgba(0,0,0,0.6)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 20,
                  borderBottom: '1px solid rgba(255,255,255,0.1)',
                  marginBottom: 28,
                }}
              >
                <span style={{ fontSize: 15, fontWeight: 800, letterSpacing: '0.12em', color: '#A3A3A3' }}>
                  ILLUSTRATIVE CHECKOUT UI (DEMO)
                </span>
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: '#22C55E',
                    backgroundColor: 'rgba(34,197,94,0.12)',
                    padding: '6px 14px',
                    borderRadius: 999,
                  }}
                >
                  TLS 1.3 ENCRYPTED
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 }}>
                <div>
                  <div style={{ fontSize: 18, color: '#A3A3A3', fontWeight: 600 }}>Order #ORD-9482</div>
                  <div style={{ fontSize: 32, color: '#FFFFFF', fontWeight: 800, marginTop: 4 }}>
                    KeyPro 75 Studio × 1
                  </div>
                </div>
                <div style={{ fontSize: 52, fontWeight: 900, color: '#FFFFFF' }}>$149.00</div>
              </div>

              {!isSuccess ? (
                <div
                  style={{
                    padding: 28,
                    borderRadius: 18,
                    backgroundColor: '#070709',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, fontWeight: 700, marginBottom: 16 }}>
                    <span style={{ color: '#E5E5E5' }}>
                      {frame >= fConfirms ? 'Confirming transaction...' : 'Authorizing payment token...'}
                    </span>
                    <span style={{ color: PALETTE.redDark }}>{Math.round(procProg)}%</span>
                  </div>
                  <div style={{ height: 14, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${procProg}%`,
                        height: '100%',
                        borderRadius: 999,
                        backgroundColor: PALETTE.redDark,
                        boxShadow: `0 0 18px ${PALETTE.redDark}`,
                      }}
                    />
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    padding: 28,
                    borderRadius: 18,
                    backgroundColor: 'rgba(34, 197, 94, 0.12)',
                    border: '2px solid rgba(34, 197, 94, 0.55)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 22,
                    transform: `scale(${interpolate(successSpring, [0, 1], [0.92, 1])})`,
                  }}
                >
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: '50%',
                      backgroundColor: '#22C55E',
                      color: '#030303',
                      fontSize: 34,
                      fontWeight: 900,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    ✓
                  </div>
                  <div>
                    <div style={{ fontSize: 30, fontWeight: 900, color: '#FFFFFF' }}>TRANSACTION CONFIRMED</div>
                    <div style={{ fontSize: 19, fontWeight: 600, color: '#86EFAC', marginTop: 4 }}>
                      Webhook signed · Payment verified · 200 OK
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* BOTTOM: Payment Successful Payoff */}
            <div style={{ height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {isSuccess && (
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
                  <MaskedKineticWord inline startFrame={fSuccess - 6} fontSize={54} fontWeight={800} color="#FFFFFF">
                    Payment
                  </MaskedKineticWord>
                  <MaskedKineticWord inline startFrame={fSuccess - 2} fontSize={64} fontWeight={900} color={PALETTE.redDark} glow>
                    SUCCESSFUL.
                  </MaskedKineticWord>
                </div>
              )}
            </div>
          </AbsoluteFill>
        </ZoomCamera>
      </AbsoluteFill>
    </DeepBlackVertical>
  );
};
