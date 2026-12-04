import type { Caption as RemotionCaption } from '@remotion/captions';
import { AUDIO_TIMELINE } from './audioTimeline';
import { FPS, SCENE_STARTS } from './timing';

type SceneKey = keyof typeof SCENE_STARTS;

const buildSceneCaptions = (key: SceneKey): RemotionCaption[] => {
  const offsetMs = Math.round((SCENE_STARTS[key] / FPS) * 1000);
  const cues = AUDIO_TIMELINE[key].cues;

  return cues.map((cue, idx) => {
    const startMs = offsetMs + Math.round(cue.startSec * 1000);
    // Estende suavemente ate 80ms antes da proxima frase (ou +250ms na ultima) para leitura sem piscar
    const nextCue = cues[idx + 1];
    const endMs = nextCue
      ? offsetMs + Math.round((nextCue.startSec - 0.08) * 1000)
      : offsetMs + Math.round((cue.endSec + 0.2) * 1000);

    return {
      text: cue.text,
      startMs,
      endMs: Math.max(startMs + 400, endMs),
      timestampMs: startMs,
      confidence: 1,
    };
  });
};

export const SUBTITLE_CAPTIONS: RemotionCaption[] = [
  ...buildSceneCaptions('whatIs'),
  ...buildSceneCaptions('benefits'),
  ...buildSceneCaptions('step1Mint'),
  ...buildSceneCaptions('step2Transfer'),
  ...buildSceneCaptions('step3Blocked'),
  ...buildSceneCaptions('step4Redeem'),
  ...buildSceneCaptions('verifySepolia'),
  ...buildSceneCaptions('closing'),
];
