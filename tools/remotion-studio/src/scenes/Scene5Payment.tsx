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

const S = SCENES.payment.start; // 1094

export const Scene5Payment: React.FC = () => {
  const frame = useCurrentFrame(); // local 0..226
  const { fps } = useVideoConfig();

  const fGateway = CUES.payGateway - S; // 15
  const fRazorpay = CUES.payRazorpay - S; // 53
  const fStripe = CUES.payStripe - S; // 74
  const fProcesses = CUES.payProcesses - S; // 103
  const fConfirms = CUES.payConfirms - S; // 150
  const fSuccess = CUES.paySuccessful - S; // 204

  // Horizontal wipe reveal on entry (0..10)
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
    <DeepBlackCanvas tag="05 // PAYMENT">
      <AbsoluteFill
        style={{
          clipPath: `inset(0 ${entryClip}% 0 0)`,
          padding: '96px 84px 68px',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 64,
        }}
      >
        {/* LEFT COLUMN: Masked PAYMENT + Official Razorpay & Stripe Logos */}
        <div style={{ width: 720, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <MaskedKineticWord startFrame={2} fontSize={40} fontWeight={700} color="#A3A3A3">
            Next, a secure gateway handles
          </MaskedKineticWord>

          <MaskedKineticWord
            startFrame={fGateway}
            fontSize={114}
            fontWeight={900}
            color={PALETTE.redDark}
            glow
          >
            PAYMENT.
          </MaskedKineticWord>

          <MaskedKineticWord startFrame={fRazorpay - 12} fontSize={36} fontWeight={700} color="#E5E5E5">
            Gateways like
          </MaskedKineticWord>

          {/* Official Brand Logo Pills on Crisp White Surfaces */}
          <div style={{ display: 'flex', gap: 24, marginTop: 6 }}>
            {[
              { name: 'Razorpay', logo: 'logos/razorpay.svg', cue: fRazorpay, w: 196 },
              { name: 'Stripe', logo: 'logos/stripe.svg', cue: fStripe, w: 148 },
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
                    height: 92,
                    padding: '0 32px',
                    borderRadius: 16,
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
                  <Img
                    src={staticFile(gw.logo)}
                    style={{ width: gw.w, height: 48, objectFit: 'contain' }}
                  />
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 12 }}>
            {isSuccess && (
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                <MaskedKineticWord inline startFrame={fSuccess - 6} fontSize={44} fontWeight={800} color="#FFFFFF">
                  Payment
                </MaskedKineticWord>
                <MaskedKineticWord
                  inline
                  startFrame={fSuccess - 2}
                  fontSize={52}
                  fontWeight={900}
                  color={PALETTE.redDark}
                  glow
                >
                  SUCCESSFUL.
                </MaskedKineticWord>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Clearly Illustrative Checkout Interface */}
        <div
          style={{
            flex: 1,
            backgroundColor: PALETTE.blackElevated,
            borderRadius: 24,
            padding: 36,
            border: `1.5px solid ${isSuccess ? 'rgba(34, 197, 94, 0.65)' : PALETTE.blackBorder}`,
            boxShadow: isSuccess
              ? '0 0 60px rgba(34, 197, 94, 0.18), 0 28px 60px rgba(0,0,0,0.6)'
              : '0 28px 60px rgba(0,0,0,0.6)',
          }}
        >
          {/* Illustrative Banner */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingBottom: 18,
              borderBottom: '1px solid rgba(255,255,255,0.1)',
              marginBottom: 24,
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.12em', color: '#A3A3A3' }}>
              ILLUSTRATIVE CHECKOUT UI (DEMO)
            </span>
            <span
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: '#22C55E',
                backgroundColor: 'rgba(34,197,94,0.12)',
                padding: '5px 12px',
                borderRadius: 999,
              }}
            >
              TLS 1.3 ENCRYPTED
            </span>
          </div>

          {/* Order Summary */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 26,
            }}
          >
            <div>
              <div style={{ fontSize: 16, color: '#A3A3A3', fontWeight: 600 }}>Order #ORD-9482</div>
              <div style={{ fontSize: 28, color: '#FFFFFF', fontWeight: 800, marginTop: 4 }}>
                KeyPro 75 Studio × 1
              </div>
            </div>
            <div style={{ fontSize: 44, fontWeight: 900, color: '#FFFFFF' }}>$149.00</div>
          </div>

          {/* Authorization Progress / Confirmation State */}
          {!isSuccess ? (
            <div
              style={{
                padding: 24,
                borderRadius: 16,
                backgroundColor: '#070709',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 18,
                  fontWeight: 700,
                  marginBottom: 14,
                }}
              >
                <span style={{ color: '#E5E5E5' }}>
                  {frame >= fConfirms ? 'Confirming transaction...' : 'Authorizing payment token...'}
                </span>
                <span style={{ color: PALETTE.redDark }}>{Math.round(procProg)}%</span>
              </div>
              <div
                style={{
                  height: 12,
                  borderRadius: 999,
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  overflow: 'hidden',
                }}
              >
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
                padding: 26,
                borderRadius: 16,
                backgroundColor: 'rgba(34, 197, 94, 0.12)',
                border: '2px solid rgba(34, 197, 94, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                transform: `scale(${interpolate(successSpring, [0, 1], [0.92, 1])})`,
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  backgroundColor: '#22C55E',
                  color: '#030303',
                  fontSize: 30,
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
                <div style={{ fontSize: 28, fontWeight: 900, color: '#FFFFFF' }}>
                  TRANSACTION CONFIRMED
                </div>
                <div style={{ fontSize: 17, fontWeight: 600, color: '#86EFAC', marginTop: 4 }}>
                  Webhook signed · Payment verified · Returning 200 OK
                </div>
              </div>
            </div>
          )}
        </div>
      </AbsoluteFill>
    </DeepBlackCanvas>
  );
};
