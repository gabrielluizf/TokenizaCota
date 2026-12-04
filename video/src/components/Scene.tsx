import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { THEME } from '../theme';
import { TOTAL_DURATION_FRAMES } from '../timing';

interface SceneProps {
  stepLabel: string;
  children: React.ReactNode;
}

const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = Math.min(100, (frame / TOTAL_DURATION_FRAMES) * 100);
  return (
    <div style={{ height: 5, width: '100%', backgroundColor: THEME.colors.sand }}>
      <div style={{ height: '100%', width: `${pct}%`, backgroundColor: THEME.colors.terracotta }} />
    </div>
  );
};

export const Scene: React.FC<SceneProps> = ({ stepLabel, children }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.colors.paper,
        color: THEME.colors.ink,
        fontFamily: THEME.fonts.sans,
      }}
    >
      <div
        style={{
          height: 82,
          padding: `0 ${THEME.safeZone.marginX}px`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: THEME.colors.surface,
          borderBottom: `1px solid ${THEME.colors.border}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 11,
              backgroundColor: THEME.colors.charcoal,
              color: THEME.colors.buttonText,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: THEME.fonts.display,
              fontWeight: 800,
              fontSize: 20,
            }}
          >
            CV
          </div>
          <div style={{ fontFamily: THEME.fonts.display, fontSize: 24, fontWeight: 800 }}>
            Cota Viva
          </div>
        </div>

        <div
          style={{
            backgroundColor: THEME.colors.sand,
            color: THEME.colors.charcoal,
            border: `1px solid ${THEME.colors.border}`,
            padding: '8px 22px',
            borderRadius: 999,
            fontSize: 20,
            fontWeight: 700,
          }}
        >
          {stepLabel}
        </div>

        <div
          style={{
            backgroundColor: THEME.colors.amberBg,
            border: '1px solid rgba(131, 99, 35, 0.45)',
            color: '#5E4514',
            padding: '6px 16px',
            borderRadius: 999,
            fontSize: 15,
            fontWeight: 700,
          }}
        >
          Cenário fictício · Não é recomendação de investimento
        </div>
      </div>

      <ProgressBar />

      <div
        style={{
          padding: `26px ${THEME.safeZone.marginX}px 212px`,
          height: 'calc(100% - 87px)',
          boxSizing: 'border-box',
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
