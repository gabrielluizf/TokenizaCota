import React from 'react';
import { Audio, interpolate, staticFile } from 'remotion';

interface AudioTrackProps {
  narrationPath: string;
  durationFrames: number;
  volumeScale?: number;
}

/**
 * Faixa de audio por cena com fade-in e fade-out suaves de 8 frames nas pontas
 * para garantir crossfade limpo sem cortes secos.
 */
export const AudioTrack: React.FC<AudioTrackProps> = ({
  narrationPath,
  durationFrames,
  volumeScale = 1,
}) => {
  return (
    <Audio
      src={staticFile(narrationPath)}
      volume={(f) => {
        const fadeIn = interpolate(f, [0, 8], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const fadeOut = interpolate(f, [Math.max(10, durationFrames - 8), durationFrames], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return Math.min(fadeIn, fadeOut) * volumeScale;
      }}
    />
  );
};
