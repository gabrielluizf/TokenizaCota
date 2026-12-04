import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../theme';

export type StampKind = 'AGUARDANDO' | 'EMITIDA' | 'TRANSFERIDA' | 'BARRADA' | 'RESGATADA';

const STYLES: Record<StampKind, { bg: string; border: string; text: string }> = {
  AGUARDANDO: { bg: THEME.colors.sand, border: THEME.colors.muted, text: THEME.colors.ink },
  EMITIDA: { bg: THEME.colors.emeraldBg, border: THEME.colors.emerald, text: THEME.colors.emerald },
  TRANSFERIDA: { bg: THEME.colors.sand, border: THEME.colors.charcoal, text: THEME.colors.charcoal },
  BARRADA: { bg: THEME.colors.redBg, border: THEME.colors.red, text: THEME.colors.red },
  RESGATADA: {
    bg: THEME.colors.terracottaLight,
    border: THEME.colors.terracotta,
    text: THEME.colors.terracottaDark,
  },
};

interface StampProps {
  label: StampKind;
  popAtFrame?: number;
}

export const Stamp: React.FC<StampProps> = ({ label, popAtFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = spring({
    frame: Math.max(0, frame - popAtFrame),
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const palette = STYLES[label];
  const scale = frame < popAtFrame ? 1 : 0.9 + s * 0.1;

  return (
    <span
      style={{
        display: 'inline-block',
        scale: `${scale}`,
        backgroundColor: palette.bg,
        border: `3px solid ${palette.border}`,
        color: palette.text,
        borderRadius: 12,
        padding: '8px 20px',
        fontFamily: THEME.fonts.mono,
        fontSize: 22,
        fontWeight: 700,
        letterSpacing: 1.5,
      }}
    >
      {label}
    </span>
  );
};
