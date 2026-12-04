export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TRANSITION_FRAMES = 10;
export const MAX_DURATION_FRAMES = 4950; // 2m45s (165s)

export const SCENE_DURATIONS = {
  hook: 300, // 0:00 - 0:10
  problem: 450, // 0:10 - 0:25
  step1Mint: 900, // 0:25 - 0:55
  step2Transfer: 660, // 0:55 - 1:17
  step3Blocked: 600, // 1:17 - 1:37
  step4Redeem: 540, // 1:37 - 1:55
  verifySepolia: 600, // 1:55 - 2:15
  insideToggle: 450, // 2:15 - 2:30
  closing: 360, // 2:30 - 2:42
} as const;

const RAW_SUM =
  SCENE_DURATIONS.hook +
  SCENE_DURATIONS.problem +
  SCENE_DURATIONS.step1Mint +
  SCENE_DURATIONS.step2Transfer +
  SCENE_DURATIONS.step3Blocked +
  SCENE_DURATIONS.step4Redeem +
  SCENE_DURATIONS.verifySepolia +
  SCENE_DURATIONS.insideToggle +
  SCENE_DURATIONS.closing;

const TRANSITION_COUNT = 8;

export const TOTAL_DURATION_FRAMES = RAW_SUM - TRANSITION_COUNT * TRANSITION_FRAMES; // 4780f = 2m39.3s

if (TOTAL_DURATION_FRAMES > MAX_DURATION_FRAMES) {
  throw new Error(
    `Duracao total (${TOTAL_DURATION_FRAMES} frames) excede o teto de 2m45s (${MAX_DURATION_FRAMES} frames).`,
  );
}

const s1 = 0;
const s2 = s1 + SCENE_DURATIONS.hook - TRANSITION_FRAMES;
const s3 = s2 + SCENE_DURATIONS.problem - TRANSITION_FRAMES;
const s4 = s3 + SCENE_DURATIONS.step1Mint - TRANSITION_FRAMES;
const s5 = s4 + SCENE_DURATIONS.step2Transfer - TRANSITION_FRAMES;
const s6 = s5 + SCENE_DURATIONS.step3Blocked - TRANSITION_FRAMES;
const s7 = s6 + SCENE_DURATIONS.step4Redeem - TRANSITION_FRAMES;
const s8 = s7 + SCENE_DURATIONS.verifySepolia - TRANSITION_FRAMES;
const s9 = s8 + SCENE_DURATIONS.insideToggle - TRANSITION_FRAMES;

export const SCENE_STARTS = {
  hook: s1,
  problem: s2,
  step1Mint: s3,
  step2Transfer: s4,
  step3Blocked: s5,
  step4Redeem: s6,
  verifySepolia: s7,
  insideToggle: s8,
  closing: s9,
} as const;
