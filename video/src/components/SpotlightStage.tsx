import React from 'react';
import { Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../theme';

export interface FocusStep {
  fromFrame: number;
  toFrame: number;
  zoom: number;
  originX: number; // %
  originY: number; // %
  box: { x: number; y: number; w: number; h: number }; // % na imagem 1920x1080
  badge: string;
  label: string;
  clickAt?: { x: number; y: number; offsetFrames: number };
  stampSfxOffsetFrames?: number;
}

interface SpotlightStageProps {
  imageSrc: string;
  focusSteps: readonly FocusStep[];
  withSfx?: boolean;
}

/**
 * Palco visual com zoom/pan guiado, mascara spotlight escurecendo o entorno
 * e etiqueta numerada apontando exatamente o campo ou botao em uso.
 */
export const SpotlightStage: React.FC<SpotlightStageProps> = ({
  imageSrc,
  focusSteps,
  withSfx = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeIdx = Math.max(
    0,
    focusSteps.findIndex((s) => frame >= s.fromFrame && frame < s.toFrame),
  );
  const current = focusSteps[activeIdx] ?? focusSteps[focusSteps.length - 1];
  const prev = activeIdx > 0 ? focusSteps[activeIdx - 1] : current;

  const localFrame = Math.max(0, frame - current.fromFrame);
  const morph = interpolate(localFrame, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const zoom = prev.zoom + (current.zoom - prev.zoom) * morph;
  const originX = prev.originX + (current.originX - prev.originX) * morph;
  const originY = prev.originY + (current.originY - prev.originY) * morph;

  const boxX = prev.box.x + (current.box.x - prev.box.x) * morph;
  const boxY = prev.box.y + (current.box.y - prev.box.y) * morph;
  const boxW = prev.box.w + (current.box.w - prev.box.w) * morph;
  const boxH = prev.box.h + (current.box.h - prev.box.h) * morph;

  const labelPop = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  // Converte a caixa para coordenadas da tela apos o zoom para nunca sobrepor o campo destacado
  const sx = (val: number, origin: number) => origin + (val - origin) * zoom;
  const screenBoxX = sx(boxX, originX);
  const screenBoxY = sx(boxY, originY);
  const screenBoxH = boxH * zoom;

  const placeBelow = screenBoxY < 14;
  const labelTop = placeBelow
    ? Math.min(86, screenBoxY + screenBoxH + 1.8)
    : Math.max(2, screenBoxY - 8.2);
  const labelLeft = Math.min(44, Math.max(2, screenBoxX));

  const clickOffset = current.clickAt ? localFrame - current.clickAt.offsetFrames : -1;
  const showClick = Boolean(current.clickAt && clickOffset >= 0 && clickOffset <= 24);
  const clickProgress = showClick ? Math.min(1, clickOffset / 24) : 0;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        borderRadius: 20,
        overflow: 'hidden',
        border: `2px solid ${THEME.colors.border}`,
        backgroundColor: THEME.colors.surface,
        boxShadow: '0 20px 50px rgba(36, 31, 27, 0.14)',
      }}
    >
      {/* Container com ZoomPan sincronizado com a mascara e a borda spotlight */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformOrigin: `${originX}% ${originY}%`,
          scale: `${zoom}`,
        }}
      >
        <Img
          src={staticFile(imageSrc)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'fill',
            display: 'block',
          }}
        />

        {/* Mascara escura fora do campo em foco */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
        >
          <defs>
            <mask id={`spot-${imageSrc.replace(/[^a-z0-9]/gi, '')}`}>
              <rect x="0" y="0" width="100" height="100" fill="white" />
              <rect x={boxX} y={boxY} width={boxW} height={boxH} rx="1.6" fill="black" />
            </mask>
          </defs>
          <rect
            x="0"
            y="0"
            width="100"
            height="100"
            fill="rgba(36, 31, 27, 0.42)"
            mask={`url(#spot-${imageSrc.replace(/[^a-z0-9]/gi, '')})`}
          />
          <rect
            x={boxX}
            y={boxY}
            width={boxW}
            height={boxH}
            rx="1.6"
            fill="none"
            stroke={THEME.colors.terracotta}
            strokeWidth="0.65"
          />
        </svg>

        {/* Cursor / pulso animado no clique */}
        {showClick && current.clickAt && (
          <div
            style={{
              position: 'absolute',
              left: `${current.clickAt.x}%`,
              top: `${current.clickAt.y}%`,
              width: 48,
              height: 48,
              marginLeft: -24,
              marginTop: -24,
              borderRadius: 999,
              border: `4px solid ${THEME.colors.terracotta}`,
              backgroundColor: 'rgba(160, 128, 90, 0.30)',
              scale: `${0.55 + clickProgress * 0.95}`,
              opacity: 1 - clickProgress,
              pointerEvents: 'none',
            }}
          />
        )}
      </div>

      {/* Etiqueta indicativa fora do zoom para manter nitidez absoluta */}
      <div
        style={{
          position: 'absolute',
          left: `${labelLeft}%`,
          top: `${labelTop}%`,
          scale: `${0.9 + labelPop * 0.1}`,
          opacity: labelPop,
          backgroundColor: THEME.colors.charcoal,
          color: THEME.colors.buttonText,
          border: `2px solid ${THEME.colors.terracotta}`,
          borderRadius: 12,
          padding: '8px 16px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          boxShadow: '0 10px 25px rgba(36, 31, 27, 0.25)',
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            backgroundColor: THEME.colors.terracotta,
            color: THEME.colors.white,
            borderRadius: 999,
            padding: '2px 10px',
            fontFamily: THEME.fonts.mono,
            fontSize: 18,
            fontWeight: 700,
            whiteSpace: 'nowrap',
          }}
        >
          {current.badge}
        </span>
        <span style={{ fontSize: 20, fontWeight: 700, whiteSpace: 'nowrap' }}>{current.label}</span>
      </div>

      {/* Efeitos sonoros sutis sincronizados nos cliques e carimbos */}
      {withSfx &&
        focusSteps.map((step, i) => (
          <React.Fragment key={`${step.badge}-${i}`}>
            {step.clickAt && (
              <Sequence from={step.fromFrame + step.clickAt.offsetFrames} durationInFrames={15}>
                <Audio src={staticFile('audio/sfx-click.wav')} volume={0.28} />
              </Sequence>
            )}
            {typeof step.stampSfxOffsetFrames === 'number' && (
              <Sequence from={step.fromFrame + step.stampSfxOffsetFrames} durationInFrames={20}>
                <Audio src={staticFile('audio/sfx-stamp.wav')} volume={0.28} />
              </Sequence>
            )}
          </React.Fragment>
        ))}
    </div>
  );
};
