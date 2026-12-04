import React from 'react';
import { Composition } from 'remotion';
import { CotaVivaPitch, CotaVivaPitchProps } from './scenes/CotaVivaPitch';
import { FPS, HEIGHT, TOTAL_DURATION_FRAMES, WIDTH } from './timing';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="CotaVivaPitch"
      component={CotaVivaPitch as unknown as React.FC<Record<string, unknown>>}
      durationInFrames={TOTAL_DURATION_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{
        hasNarrationAudio: false,
      } satisfies CotaVivaPitchProps}
      calculateMetadata={({ props }) => ({
        durationInFrames: TOTAL_DURATION_FRAMES,
        fps: FPS,
        width: WIDTH,
        height: HEIGHT,
        props,
      })}
    />
  );
};
