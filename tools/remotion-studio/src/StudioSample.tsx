import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const StudioSample: React.FC<{ title: string }> = ({ title }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <div
        style={{
          color: '#f8fafc',
          fontSize: 56,
          fontWeight: 700,
          opacity,
          transform: `scale(${scale})`,
          textAlign: 'center',
          padding: '24px 48px',
          borderRadius: 16,
          border: '2px solid rgba(56, 189, 248, 0.5)',
          background: 'rgba(15, 23, 42, 0.6)',
        }}
      >
        {title}
      </div>
    </AbsoluteFill>
  );
};
