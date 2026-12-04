import { AUDIO_TIMELINE } from './audioTimeline';

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TRANSITION_FRAMES = 10;
export const MAX_DURATION_FRAMES = 4950; // 2m45s (165s)

const secToFrames = (sec: number, padFrames = 18) => Math.ceil(sec * FPS) + padFrames;

export const SCENE_DURATIONS = {
  whatIs: secToFrames(AUDIO_TIMELINE.whatIs.durationSec, 18),
  benefits: secToFrames(AUDIO_TIMELINE.benefits.durationSec, 18),
  step1Mint: secToFrames(AUDIO_TIMELINE.step1Mint.durationSec, 18),
  step2Transfer: secToFrames(AUDIO_TIMELINE.step2Transfer.durationSec, 18),
  step3Blocked: secToFrames(AUDIO_TIMELINE.step3Blocked.durationSec, 18),
  step4Redeem: secToFrames(AUDIO_TIMELINE.step4Redeem.durationSec, 18),
  verifySepolia: secToFrames(AUDIO_TIMELINE.verifySepolia.durationSec, 18),
  closing: secToFrames(AUDIO_TIMELINE.closing.durationSec, 55), // +1.8s extra apos fala final para card final legivel
} as const;

const RAW_SUM =
  SCENE_DURATIONS.whatIs +
  SCENE_DURATIONS.benefits +
  SCENE_DURATIONS.step1Mint +
  SCENE_DURATIONS.step2Transfer +
  SCENE_DURATIONS.step3Blocked +
  SCENE_DURATIONS.step4Redeem +
  SCENE_DURATIONS.verifySepolia +
  SCENE_DURATIONS.closing;

const TRANSITION_COUNT = 7;

export const TOTAL_DURATION_FRAMES = RAW_SUM - TRANSITION_COUNT * TRANSITION_FRAMES;

if (TOTAL_DURATION_FRAMES > MAX_DURATION_FRAMES) {
  throw new Error(
    `Duração total (${TOTAL_DURATION_FRAMES} frames) excede o teto de 2m45s (${MAX_DURATION_FRAMES} frames).`,
  );
}

const s1 = 0;
const s2 = s1 + SCENE_DURATIONS.whatIs - TRANSITION_FRAMES;
const s3 = s2 + SCENE_DURATIONS.benefits - TRANSITION_FRAMES;
const s4 = s3 + SCENE_DURATIONS.step1Mint - TRANSITION_FRAMES;
const s5 = s4 + SCENE_DURATIONS.step2Transfer - TRANSITION_FRAMES;
const s6 = s5 + SCENE_DURATIONS.step3Blocked - TRANSITION_FRAMES;
const s7 = s6 + SCENE_DURATIONS.step4Redeem - TRANSITION_FRAMES;
const s8 = s7 + SCENE_DURATIONS.verifySepolia - TRANSITION_FRAMES;

export const SCENE_STARTS = {
  whatIs: s1,
  benefits: s2,
  step1Mint: s3,
  step2Transfer: s4,
  step3Blocked: s5,
  step4Redeem: s6,
  verifySepolia: s7,
  closing: s8,
} as const;
