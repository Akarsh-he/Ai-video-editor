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
  PaperCreamCanvas,
  PinnedNoteCard,
} from '../components/EditorialChrome';
import { CUES, PALETTE, SCENES } from '../lib/timing';

const S = SCENES.database.start; // 766

export const Scene4Database: React.FC = () => {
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
    <PaperCreamCanvas showRibbon ribbonFlip tag="04 // DATABASE">
      <AbsoluteFill
        style={{
          padding: '92px 76px 58px',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 64,
        }}
      >
        {/* LEFT COLUMN: Oversized DATABASE + Red-Pushpin Pinned Card */}
        <div style={{ width: 640, display: 'flex', flexDirection: 'column', gap: 26 }}>
          <div>
            <MaskedKineticWord startFrame={fChecks} fontSize={40} fontWeight={700} color="#57534E">
              The backend checks the
            </MaskedKineticWord>
            <MaskedKineticWord
              startFrame={fDb}
              fontSize={106}
              fontWeight={900}
              color={PALETTE.redCream}
            >
              DATABASE.
            </MaskedKineticWord>
          </div>

          <PinnedNoteCard title="Query Log" enterFrame={18} width={600}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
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
                      padding: '12px 16px',
                      borderRadius: 8,
                      backgroundColor: 'rgba(255,255,255,0.22)',
                      opacity: vis ? 1 : 0,
                      transform: `translateX(${vis ? interpolate(p, [0, 1], [-24, 0]) : -24}px)`,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: '50%',
                          backgroundColor: PALETTE.redCream,
                          color: '#FFFFFF',
                          fontSize: 14,
                          fontWeight: 900,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        ✓
                      </span>
                      <span style={{ fontSize: 24, fontWeight: 800, color: '#1F1F21' }}>
                        {row.label}
                      </span>
                    </div>
                    <span style={{ fontSize: 24, fontWeight: 900, color: PALETTE.redCream }}>
                      {row.value}
                    </span>
                  </div>
                );
              })}
            </div>
          </PinnedNoteCard>
        </div>

        {/* RIGHT COLUMN: Realistic Data Table + PostgreSQL / MongoDB Cards */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 28 }}>
          {/* Data Table UI */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 20,
              padding: 28,
              border: '1px solid rgba(17,17,17,0.1)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.08)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 18,
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 900, color: PALETTE.inkDark }}>
                table: <span style={{ color: PALETTE.redCream }}>products &amp; orders</span>
              </span>
              <span
                style={{
                  fontSize: 13,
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
                  id: 'ORD-9481',
                  col1: 'Studio Desk Mat',
                  col2: 'Completed',
                  col3: '$49.00',
                  active: false,
                },
                {
                  id: 'ORD-9482',
                  col1: 'KeyPro 75 Studio',
                  col2: frame >= fStore ? 'CREATED' : 'PENDING',
                  col3: '$149.00',
                  active: frame >= fStore,
                  isNew: frame >= fStore,
                },
              ].map((r) => (
                <div
                  key={r.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '140px 1fr 160px 120px',
                    alignItems: 'center',
                    padding: '14px 18px',
                    borderRadius: 12,
                    backgroundColor: r.active ? 'rgba(229,9,10,0.07)' : '#FAF7F3',
                    border: `2px solid ${r.active ? PALETTE.redCream : 'rgba(17,17,17,0.06)'}`,
                    fontSize: 18,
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

          {/* PostgreSQL & MongoDB Official Logo Cards */}
          <div>
            <MaskedKineticWord startFrame={fDbLike} fontSize={32} fontWeight={800} color="#44403C">
              Handled by databases like
            </MaskedKineticWord>

            <div style={{ display: 'flex', gap: 24, marginTop: 16 }}>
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
                    <Img src={staticFile(db.logo)} style={{ width: 62, height: 62, objectFit: 'contain' }} />
                    <div>
                      <div style={{ fontSize: 28, fontWeight: 900, color: PALETTE.inkDark }}>{db.name}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: PALETTE.redCream }}>{db.type}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </PaperCreamCanvas>
  );
};
