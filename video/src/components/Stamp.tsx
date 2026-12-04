import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../theme';

export type StampKind = 'AGUARDANDO' | 'EMITIDA' | 'TRANSFERIDA' | 'BARRADA' | 'RESGATADA';

const STYLES: Record<StampKind, { bg: string; border: string; text: string }> = {
  AGUARDANDO: { bg: '#F1F5F9', border: '#64748B', text: '#334155' },
  EMITIDA: { bg: THEME.colors.emeraldBg, border: THEME.colors.emerald, text: THEME.colors.emerald },
  TRANSFERIDA: { bg: THEME.colors.petrolLight, border: THEME.colors.petrol, text: THEME.colors.petrol },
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
  // Sempre visivel (opacity: 1) para evitar bug de selo invisivel antes do carimbo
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
