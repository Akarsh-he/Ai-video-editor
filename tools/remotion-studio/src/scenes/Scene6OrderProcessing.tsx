import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  IrisCircleWipe,
  MaskedKineticWord,
  PaperCreamCanvas,
} from '../components/EditorialChrome';
import { CUES, PALETTE, SCENES } from '../lib/timing';

const S = SCENES.order.start; // 1320

export const Scene6OrderProcessing: React.FC = () => {
  const frame = useCurrentFrame(); // local 0..240
  const { fps } = useVideoConfig();

  const fConfirmed = CUES.ordConfirmed - S; // 32
  const fCreated = CUES.ordCreated - S; // 62
  const fInventory = CUES.ordInventory - S; // 106
  const fUpdated = CUES.ordUpdated - S; // 132
  const fSeller = CUES.ordSeller - S; // 163
  const fPackage = CUES.ordPackage - S; // 205

  // Gentle camera drift
  const camScale = interpolate(frame, [0, 225], [1, 1.035], {
    extrapolateRight: 'clamp',
  });

  const steps = [
    {
      num: '01',
      title: 'Order Created',
      detail: '#ORD-9482 locked in system',
      cue: fCreated,
    },
    {
      num: '02',
      title: 'Inventory Updated',
      detail: frame >= fUpdated ? 'KeyPro 75 Stock: 14 → 13' : 'KeyPro 75 Stock: 14',
      cue: fInventory,
    },
    {
      num: '03',
      title: 'Preparing Package',
      detail: 'Seller packing & dispatch label ready',
      cue: fSeller,
    },
  ];

  const parcelSpring = spring({
    frame: Math.max(0, frame - (fSeller - 8)),
    fps,
    config: { damping: 14, stiffness: 130 },
  });
  const parcelY = interpolate(parcelSpring, [0, 1], [65, 0]);
  const parcelRot = interpolate(parcelSpring, [0, 1], [4, -1.5]);

  return (
    <PaperCreamCanvas tag="06 // ORDER PROCESSING">
      <AbsoluteFill
        style={{
          transform: `scale(${camScale})`,
          padding: '92px 84px 64px',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 64,
        }}
      >
        {/* LEFT COLUMN: ORDER PROCESSING + Live 3-Step Progression */}
        <div style={{ width: 780, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div>
            <MaskedKineticWord startFrame={2} fontSize={36} fontWeight={700} color="#57534E">
              Once everything is confirmed,
            </MaskedKineticWord>
            <MaskedKineticWord
              startFrame={fConfirmed - 12}
              fontSize={74}
              fontWeight={900}
              color={PALETTE.redCream}
            >
              ORDER PROCESSING.
            </MaskedKineticWord>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 8 }}>
            {steps.map((st) => {
              const vis = frame >= st.cue;
              const p = spring({
                frame: Math.max(0, frame - st.cue),
                fps,
                config: { damping: 14, stiffness: 175 },
              });
              const isCurrent = vis && (st.num !== '03' || frame >= fPackage - 20);
              return (
                <div
                  key={st.num}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '22px 28px',
                    borderRadius: 18,
                    backgroundColor: '#FFFFFF',
                    border: `2px solid ${isCurrent ? PALETTE.redCream : 'rgba(17,17,17,0.1)'}`,
                    boxShadow: '0 14px 36px rgba(0,0,0,0.07)',
                    opacity: vis ? 1 : 0.2,
                    transform: `translateX(${vis ? interpolate(p, [0, 1], [-30, 0]) : 0}px)`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                    <span
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                        backgroundColor: vis ? PALETTE.redCream : '#E7E5E4',
                        color: '#FFFFFF',
                        fontSize: 20,
                        fontWeight: 900,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {vis ? '✓' : st.num}
                    </span>
                    <div>
                      <div style={{ fontSize: 28, fontWeight: 900, color: PALETTE.inkDark }}>
                        {st.title}
                      </div>
                      <div style={{ fontSize: 18, fontWeight: 600, color: '#57534E', marginTop: 2 }}>
                        {st.detail}
                      </div>
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      color: vis ? PALETTE.redCream : '#A8A29E',
                    }}
                  >
                    {vis ? 'DONE' : 'QUEUED'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: Tactile Taped Parcel Card (homage to reference taped cutout) */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: 560,
              backgroundColor: '#E8D9C5',
              borderRadius: 14,
              padding: 36,
              position: 'relative',
              boxShadow: '0 30px 70px rgba(0,0,0,0.16)',
              border: '2px solid rgba(120, 95, 65, 0.25)',
              transform: `translateY(${parcelY}px) rotate(${parcelRot}deg)`,
              opacity: interpolate(frame, [fSeller - 14, fSeller - 2], [0.2, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            {/* Beige Masking Tape Corners (from reference keyboard cutout) */}
            <div
              style={{
                position: 'absolute',
                top: -16,
                left: 34,
                width: 110,
                height: 32,
                backgroundColor: PALETTE.tapeBeige,
                opacity: 0.9,
                transform: 'rotate(-8deg)',
                boxShadow: '0 4px 10px rgba(0,0,0,0.14)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: -14,
                right: 34,
                width: 110,
                height: 32,
                backgroundColor: PALETTE.tapeBeige,
                opacity: 0.9,
                transform: 'rotate(-6deg)',
                boxShadow: '0 4px 10px rgba(0,0,0,0.14)',
              }}
            />

            {/* White Shipping Label */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 10,
                padding: 28,
                border: '2px solid #111111',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '2px solid #111111',
                  paddingBottom: 14,
                  marginBottom: 18,
                }}
              >
                <span style={{ fontSize: 15, fontWeight: 900, letterSpacing: '0.12em' }}>
                  DISPATCH LABEL
                </span>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 900,
                    backgroundColor: frame >= fPackage ? PALETTE.redCream : '#111111',
                    color: '#FFFFFF',
                    padding: '5px 12px',
                    borderRadius: 6,
                  }}
                >
                  {frame >= fPackage ? 'READY FOR DELIVERY' : 'PACKING'}
                </span>
              </div>

              <div style={{ fontSize: 32, fontWeight: 900, color: '#111111', marginBottom: 6 }}>
                ORDER #ORD-9482
              </div>
              <div style={{ fontSize: 19, fontWeight: 600, color: '#57534E', marginBottom: 22 }}>
                Item: KeyPro 75 Studio (Qty: 1)
              </div>

              {/* Barcode */}
              <svg width="100%" height="58" viewBox="0 0 420 58">
                {Array.from({ length: 42 }).map((_, i) => (
                  <rect
                    key={i}
                    x={i * 10}
                    y={0}
                    width={i % 4 === 0 ? 6 : i % 2 === 0 ? 3 : 2}
                    height={58}
                    fill="#111111"
                  />
                ))}
              </svg>
            </div>
          </div>
        </div>
      </AbsoluteFill>

      {/* Expanding Black Circle Iris Wipe into Scene 7 */}
      <IrisCircleWipe startFrame={226} durationFrames={14} color={PALETTE.black} />
    </PaperCreamCanvas>
  );
};
