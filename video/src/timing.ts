import { AUDIO_DURATIONS_SEC } from './audioDurations';

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TRANSITION_FRAMES = 10;
export const MAX_DURATION_FRAMES = 4950; // 2m45s (165s)

const secToFrames = (sec: number, padFrames = 24) => Math.ceil(sec * FPS) + padFrames;

export const SCENE_DURATIONS = {
  hook: secToFrames(AUDIO_DURATIONS_SEC.hook, 24),
  problem: secToFrames(AUDIO_DURATIONS_SEC.problem, 24),
  step1Mint: secToFrames(AUDIO_DURATIONS_SEC.step1Mint, 24),
  step2Transfer: secToFrames(AUDIO_DURATIONS_SEC.step2Transfer, 24),
  step3Blocked: secToFrames(AUDIO_DURATIONS_SEC.step3Blocked, 24),
  step4Redeem: secToFrames(AUDIO_DURATIONS_SEC.step4Redeem, 24),
  verifySepolia: secToFrames(AUDIO_DURATIONS_SEC.verifySepolia, 24),
  insideToggle: secToFrames(AUDIO_DURATIONS_SEC.insideToggle, 24),
  closing: secToFrames(AUDIO_DURATIONS_SEC.closing, 60), // +2s extra para tela final legivel >= 4s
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

export const TOTAL_DURATION_FRAMES = RAW_SUM - TRANSITION_COUNT * TRANSITION_FRAMES;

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
