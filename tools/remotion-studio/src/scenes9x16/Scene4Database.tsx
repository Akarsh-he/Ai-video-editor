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
  MaskedKineticWord,
  PaperCreamVertical,
  PinnedNoteCard,
  ZoomCamera,
} from '../components/EditorialChrome';
import { CUES, PALETTE, SCENES } from '../lib/timing';

const S = SCENES.database.start; // 766

export const Scene4Database9x16: React.FC = () => {
  const frame = useCurrentFrame(); // local 0..328
  const { fps } = useVideoConfig();

  const fChecks = CUES.dbChecks - S; // 16
  const fDb = CUES.dbDatabase - S; // 31
  const fStock = CUES.dbInStock - S; // 74
  const fPrice = CUES.dbPrice - S; // 105
  const fStore = CUES.dbStoresOrder - S; // 150
  const fDbLike = CUES.dbDatabasesLike - S; // 189
  const fPostgres = CUES.dbPostgres - S; // 226
  const fMongo = CUES.dbMongo - S; // 264

  const noteItems = [
    { label: 'Product In Stock', value: '14 units', cue: fStock },
    { label: 'Price Retrieved', value: '$149.00', cue: fPrice },
    { label: 'Order Stored', value: '#ORD-9482', cue: fStore },
  ];

  const dbLogos = [
    { name: 'PostgreSQL', logo: 'logos/postgresql.svg', cue: fPostgres, type: 'Relational SQL' },
    { name: 'MongoDB', logo: 'logos/mongodb.svg', cue: fMongo, type: 'Document Store' },
  ];

  return (
    <PaperCreamVertical showRibbon ribbonFlip tag="04 // DATABASE">
      <ZoomCamera
        keyframes={[0, 16, 65, 155, 195, 328]}
        scales={[1.12, 1.0, 1.0, 1.07, 1.0, 1.03]}
        origin="50% 42%"
      >
        <AbsoluteFill
          style={{
            padding: '124px 60px 84px',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {/* TOP HEADLINE */}
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <MaskedKineticWord startFrame={fChecks} fontSize={44} fontWeight={700} color="#57534E">
              The backend checks the
            </MaskedKineticWord>
            <MaskedKineticWord startFrame={fDb} fontSize={114} fontWeight={900} color={PALETTE.redCream}>
              DATABASE.
            </MaskedKineticWord>
          </div>

          {/* CENTER-TOP: Red-Pushpin Pinned Card (homage to reference "Value" card) */}
          <PinnedNoteCard title="Query Log" enterFrame={18} width={860}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {noteItems.map((row) => {
                const vis = frame >= row.cue;
                const p = spring({
                  frame: Math.max(0, frame - row.cue),
                  fps,
                  config: { damping: 14, stiffness: 180 },
                });
                return (
                  <div
                    key={row.label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '16px 22px',
                      borderRadius: 10,
                      backgroundColor: 'rgba(255,255,255,0.24)',
                      opacity: vis ? 1 : 0,
                      transform: `translateX(${vis ? interpolate(p, [0, 1], [-24, 0]) : -24}px)`,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <span
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: '50%',
                          backgroundColor: PALETTE.redCream,
                          color: '#FFFFFF',
                          fontSize: 16,
                          fontWeight: 900,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        ✓
                      </span>
                      <span style={{ fontSize: 28, fontWeight: 800, color: '#1F1F21' }}>{row.label}</span>
                    </div>
                    <span style={{ fontSize: 28, fontWeight: 900, color: PALETTE.redCream }}>{row.value}</span>
                  </div>
                );
              })}
            </div>
          </PinnedNoteCard>

          {/* CENTER-BOTTOM: Database Table Snippet */}
          <div
            style={{
              width: '100%',
              backgroundColor: '#FFFFFF',
              borderRadius: 22,
              padding: 26,
              border: '1px solid rgba(17,17,17,0.1)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.08)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ fontSize: 20, fontWeight: 900, color: PALETTE.inkDark }}>
                table: <span style={{ color: PALETTE.redCream }}>products &amp; orders</span>
              </span>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: '#57534E',
                  backgroundColor: '#F3EFEA',
                  padding: '5px 12px',
                  borderRadius: 8,
                }}
              >
                READ / WRITE · 1.4ms
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                {
                  id: 'SKU-KP75',
                  col1: 'KeyPro 75 Studio',
                  col2: 'Stock: 14',
                  col3: '$149.00',
                  active: frame >= fStock && frame < fStore,
                },
                {
                  id: 'ORD-9482',
                  col1: 'KeyPro 75 Studio',
                  col2: frame >= fStore ? 'CREATED' : 'PENDING',
                  col3: '$149.00',
                  active: frame >= fStore,
                },
              ].map((r) => (
                <div
                  key={r.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '150px 1fr 160px 130px',
                    alignItems: 'center',
                    padding: '15px 18px',
                    borderRadius: 12,
                    backgroundColor: r.active ? 'rgba(229,9,10,0.07)' : '#FAF7F3',
                    border: `2px solid ${r.active ? PALETTE.redCream : 'rgba(17,17,17,0.06)'}`,
                    fontSize: 20,
                    fontWeight: 700,
                    opacity: r.id === 'ORD-9482' && frame < fStore ? 0.35 : 1,
                  }}
                >
                  <span style={{ fontFamily: 'monospace', color: PALETTE.redCream }}>{r.id}</span>
                  <span style={{ color: PALETTE.inkDark }}>{r.col1}</span>
                  <span style={{ color: r.active ? PALETTE.redCream : '#57534E' }}>{r.col2}</span>
                  <span style={{ textAlign: 'right', fontWeight: 900 }}>{r.col3}</span>
                </div>
              ))}
            </div>
          </div>

          {/* BOTTOM: PostgreSQL & MongoDB Official Logos */}
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <MaskedKineticWord startFrame={fDbLike} fontSize={36} fontWeight={800} color="#44403C">
              Handled by databases like
            </MaskedKineticWord>

            <div style={{ display: 'flex', gap: 22, width: '100%' }}>
              {dbLogos.map((db) => {
                const vis = frame >= db.cue;
                const p = spring({
                  frame: Math.max(0, frame - db.cue),
                  fps,
                  config: { damping: 13, stiffness: 175 },
                });
                return (
                  <div
                    key={db.name}
                    style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 18,
                      padding: '20px 24px',
                      borderRadius: 18,
                      backgroundColor: '#FFFFFF',
                      border: '1.5px solid rgba(17,17,17,0.1)',
                      boxShadow: '0 16px 38px rgba(0,0,0,0.08)',
                      opacity: vis ? 1 : 0,
                      transform: `translateY(${vis ? interpolate(p, [0, 1], [30, 0]) : 30}px)`,
                    }}
                  >
                    <Img src={staticFile(db.logo)} style={{ width: 64, height: 64, objectFit: 'contain' }} />
                    <div>
                      <div style={{ fontSize: 30, fontWeight: 900, color: PALETTE.inkDark }}>{db.name}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: PALETTE.redCream }}>{db.type}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </AbsoluteFill>
      </ZoomCamera>
    </PaperCreamVertical>
  );
};
