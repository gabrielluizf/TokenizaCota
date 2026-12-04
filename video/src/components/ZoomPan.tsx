import React from 'react';
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { THEME } from '../theme';

interface ZoomPanProps {
  imageSrc: string;
  startScale?: number;
  endScale?: number;
  focusXPercent?: number; // 0..100
  focusYPercent?: number; // 0..100
  durationFrames: number;
  clickPoint?: { xPercent: number; yPercent: number; atFrame: number };
}

export const ZoomPan: React.FC<ZoomPanProps> = ({
  imageSrc,
  startScale = 1,
  endScale = 1.24,
  focusXPercent = 50,
  focusYPercent = 50,
  durationFrames,
  clickPoint,
}) => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, durationFrames], [startScale, endScale], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  const pulseProgress = clickPoint
    ? interpolate(frame, [clickPoint.atFrame, clickPoint.atFrame + 22], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  const showClickRing =
    clickPoint && frame >= clickPoint.atFrame && frame <= clickPoint.atFrame + 24;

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
        boxShadow: '0 20px 50px rgba(15, 23, 42, 0.14)',
      }}
    >
      <Img
        src={staticFile(imageSrc)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transformOrigin: `${focusXPercent}% ${focusYPercent}%`,
          scale: `${scale}`,
          display: 'block',
        }}
      />

      {showClickRing && clickPoint && (
        <div
          style={{
            position: 'absolute',
            left: `${clickPoint.xPercent}%`,
            top: `${clickPoint.yPercent}%`,
            width: 58,
            height: 58,
            marginLeft: -29,
            marginTop: -29,
            borderRadius: 999,
            border: `4px solid ${THEME.colors.terracotta}`,
            backgroundColor: 'rgba(200, 90, 23, 0.22)',
            scale: `${0.6 + pulseProgress * 0.9}`,
            opacity: 1 - pulseProgress,
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
};
