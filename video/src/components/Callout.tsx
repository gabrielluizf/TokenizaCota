import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../theme';

interface CalloutProps {
  eyebrow: string;
  headline: string;
  keyValue?: string;
  accent?: 'petrol' | 'terracotta' | 'red' | 'emerald';
  delayFrames?: number;
}

const ACCENTS = {
  petrol: THEME.colors.charcoal,
  terracotta: THEME.colors.terracotta,
  red: THEME.colors.red,
  emerald: THEME.colors.emerald,
};

export const Callout: React.FC<CalloutProps> = ({
  eyebrow,
  headline,
  keyValue,
  accent = 'terracotta',
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - delayFrames);
  const entrance = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 160 },
  });

  const opacity = interpolate(localFrame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        opacity,
        translate: `0px ${(1 - entrance) * 18}px`,
      }}
    >
      <div
        style={{
          fontSize: 21,
          fontWeight: 800,
          letterSpacing: 1.3,
          textTransform: 'uppercase',
          color: ACCENTS[accent],
        }}
      >
        {eyebrow}
      </div>

      <h2
        style={{
          margin: '10px 0 0',
          fontFamily: THEME.fonts.display,
          fontSize: 43,
          fontWeight: 800,
          lineHeight: 1.15,
          color: THEME.colors.ink,
        }}
      >
        {headline}
      </h2>

      {keyValue && (
        <div
          style={{
            marginTop: 18,
            display: 'inline-block',
            backgroundColor: THEME.colors.surface,
            border: `3px solid ${ACCENTS[accent]}`,
            color: ACCENTS[accent],
            borderRadius: 16,
            padding: '12px 22px',
            fontFamily: THEME.fonts.mono,
            fontSize: 38,
            fontWeight: 700,
          }}
        >
          {keyValue}
        </div>
      )}
    </div>
  );
};
