import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { SUBTITLE_CAPTIONS } from '../subtitles';
import { THEME } from '../theme';

export const Caption: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  const active = SUBTITLE_CAPTIONS.find((c) => currentMs >= c.startMs && currentMs < c.endMs);
  if (!active) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left: THEME.safeZone.marginX,
        right: THEME.safeZone.marginX,
        bottom: THEME.safeZone.captionBottom,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          maxWidth: 1520,
          backgroundColor: 'rgba(36, 31, 27, 0.94)',
          color: THEME.colors.buttonText,
          padding: '16px 34px',
          borderRadius: 16,
          fontFamily: THEME.fonts.sans,
          fontSize: 32,
          fontWeight: 600,
          lineHeight: 1.32,
          textAlign: 'center',
          border: '1px solid rgba(190, 153, 131, 0.35)',
          boxShadow: '0 12px 32px rgba(36, 31, 27, 0.28)',
        }}
      >
        {active.text}
      </div>
    </div>
  );
};
