import type { Caption as RemotionCaption } from '@remotion/captions';
import { FPS, SCENE_DURATIONS, SCENE_STARTS } from './timing';

const fToMs = (frames: number) => Math.round((frames / FPS) * 1000);

const cue = (fromFrame: number, toFrame: number, text: string): RemotionCaption => ({
  text,
  startMs: fToMs(fromFrame),
  endMs: fToMs(toFrame),
  timestampMs: fToMs(fromFrame),
  confidence: 1,
});

const splitCue = (
  startFrame: number,
  durationFrames: number,
  parts: readonly string[],
): RemotionCaption[] => {
  const usable = Math.max(30, durationFrames - 14);
  const step = Math.floor(usable / parts.length);
  return parts.map((text, idx) =>
    cue(
      startFrame + idx * step,
      idx === parts.length - 1 ? startFrame + usable : startFrame + (idx + 1) * step,
      text,
    ),
  );
};

export const SUBTITLE_CAPTIONS: RemotionCaption[] = [
  ...splitCue(SCENE_STARTS.hook, SCENE_DURATIONS.hook, [
    'Você já pensou em investir fora do país, mas travou quando ouviu "cota tokenizada"?',
    'O Cota Viva mostra, em menos de 3 minutos, que ela é um Recibo Vivo no Livro Público.',
  ]),
  ...splitCue(SCENE_STARTS.problem, SCENE_DURATIONS.problem, [
    'Exploradores tradicionais mostram códigos técnicos que assustam quem está começando.',
    'Nossa missão no Desafio 05 é traduzir cada movimentação em português simples.',
  ]),
  ...splitCue(SCENE_STARTS.step1Mint, SCENE_DURATIONS.step1Mint, [
    'Veja a Jornada da Marina: ela digita R$ 5.000,00 e vê IOF, spread e tarifa antes de confirmar.',
    'Ao câmbio de R$ 5,00, os R$ 4.916,00 líquidos viram US$ 983,20.',
    'A US$ 10,00 por cota, nascem 98,320000 cotas carimbadas como EMITIDA.',
  ]),
  ...splitCue(SCENE_STARTS.step2Transfer, SCENE_DURATIONS.step2Transfer, [
    'Marina envia 30,000000 cotas para Lucas, que já tem cadastro verificado.',
    'O Livro Público adiciona uma nova linha e recalcula os dois saldos na hora.',
  ]),
  ...splitCue(SCENE_STARTS.step3Blocked, SCENE_DURATIONS.step3Blocked, [
    'E se tentarem enviar para Carlos, com cadastro pendente?',
    'A regra do contrato barra antes de mover saldo e explica em português simples.',
  ]),
  ...splitCue(SCENE_STARTS.step4Redeem, SCENE_DURATIONS.step4Redeem, [
    'No resgate, o Oráculo fictício mostra que a cota pode subir ou cair.',
    'A US$ 9,20, Marina devolve as cotas, recebe RESGATADA e R$ 3.127,70 voltam em reais.',
  ]),
  ...splitCue(SCENE_STARTS.verifySepolia, SCENE_DURATIONS.verifySepolia, [
    'Em "Verifique sua cota", botões de 1 clique leem ao vivo a Sepolia com link no Etherscan.',
    'E uma falha de rede aparece separada de saldo zero.',
  ]),
  ...splitCue(SCENE_STARTS.insideToggle, SCENE_DURATIONS.insideToggle, [
    'Por padrão, zero jargão. Quem quiser ver os bastidores liga o botão "Ver por dentro".',
    'Cada termo técnico aparece explicado em uma frase simples.',
  ]),
  ...splitCue(SCENE_STARTS.closing, SCENE_DURATIONS.closing, [
    'O registro comprova posse e histórico, mas não garante lucro nem audita lastro.',
    'Cenário fictício, não é recomendação de investimento. Teste em cota-viva.vercel.app.',
  ]),
];
