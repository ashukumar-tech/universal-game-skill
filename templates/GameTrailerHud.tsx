import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface GameTrailerHudProps {
  badge?: string;
  headline: string;
  statLabel?: string;
  statValue?: string;
  keyword?: string;
  accentColor?: string;
}

/**
 * Drop-in 9:16 HUD overlay for game launch Reels / trailers.
 * Layer on top of your gameplay <OffthreadVideo src={staticFile('gameplay.mp4')} />.
 */
export const GameTrailerHud: React.FC<GameTrailerHudProps> = ({
  badge = 'BUILT WITH 1 SKILL',
  headline,
  statLabel = 'STACK',
  statValue = 'HTML5 + AI',
  keyword = 'GAME',
  accentColor = '#EF4444',
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const topEnter = spring({ frame, fps, config: { damping: 16, stiffness: 190, mass: 0.7 } });
  const ctaEnter = spring({
    frame: frame - Math.max(0, durationInFrames - 105),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Top Safe-Zone Header */}
      <div
        style={{
          position: 'absolute',
          top: 190,
          left: 64,
          right: 120,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 16,
          transform: `translateY(${interpolate(topEnter, [0, 1], [-28, 0])}px)`,
          opacity: interpolate(topEnter, [0, 1], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span
            style={{
              padding: '8px 20px',
              borderRadius: 999,
              backgroundColor: accentColor,
              color: '#FFFFFF',
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: 1,
            }}
          >
            {badge}
          </span>
          <span
            style={{
              padding: '8px 18px',
              borderRadius: 999,
              backgroundColor: 'rgba(11,15,25,0.82)',
              border: '1px solid rgba(255,255,255,0.16)',
              color: '#F9FAFB',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {statLabel}: {statValue}
          </span>
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: 64,
            fontWeight: 900,
            lineHeight: 1.06,
            color: '#F9FAFB',
            textShadow: '0 8px 28px rgba(0,0,0,0.65)',
          }}
        >
          {headline}
        </h1>
      </div>

      {/* Bottom Safe-Zone Auto-DM CTA */}
      <div
        style={{
          position: 'absolute',
          bottom: 340,
          left: 64,
          right: 64,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${interpolate(ctaEnter, [0, 1], [0.88, 1])})`,
          opacity: interpolate(ctaEnter, [0, 1], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <div
          style={{
            padding: '18px 36px',
            borderRadius: 999,
            backgroundColor: 'rgba(11,15,25,0.88)',
            border: `2px solid ${accentColor}`,
            color: '#F9FAFB',
            fontSize: 34,
            fontWeight: 800,
            boxShadow: `0 16px 40px ${accentColor}55`,
          }}
        >
          Comment <span style={{ color: accentColor }}>{keyword}</span> for repo link
        </div>
      </div>
    </AbsoluteFill>
  );
};
