import React from 'react';
import { Audio, interpolate, staticFile } from 'remotion';
import { FPS, TOTAL_DURATION_FRAMES } from '../timing';

interface AudioTrackProps {
  hasNarrationFile?: boolean;
  narrationPath?: string;
}

/**
 * Faixa de audio pronta para receber a narracao humana (video/public/audio/narracao.mp3).
 * Inclui fade-in e fade-out suaves de 1s (30 frames) e respeita pico seguro via volume normalizado.
 */
export const AudioTrack: React.FC<AudioTrackProps> = ({
  hasNarrationFile = false,
  narrationPath = 'audio/narracao.mp3',
}) => {
  if (!hasNarrationFile) {
    return null;
  }

  return (
    <Audio
      src={staticFile(narrationPath)}
      volume={(f) => {
        const fadeIn = interpolate(f, [0, FPS], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const fadeOut = interpolate(
          f,
          [TOTAL_DURATION_FRAMES - FPS, TOTAL_DURATION_FRAMES],
          [1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
        );
        return Math.min(fadeIn, fadeOut);
      }}
    />
  );
};
