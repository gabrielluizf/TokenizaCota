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

export const SUBTITLE_CAPTIONS: RemotionCaption[] = [
  cue(
    SCENE_STARTS.hook,
    SCENE_STARTS.hook + SCENE_DURATIONS.hook - 10,
    'Você já pensou em investir fora do país, mas travou quando ouviu "cota tokenizada"?',
  ),
  cue(
    SCENE_STARTS.problem,
    SCENE_STARTS.problem + 210,
    'Exploradores tradicionais mostram códigos técnicos que assustam quem está começando.',
  ),
  cue(
    SCENE_STARTS.problem + 210,
    SCENE_STARTS.step1Mint,
    'No Desafio 05, traduzimos em português simples como a cota nasce, muda de mão e é resgatada.',
  ),
  cue(
    SCENE_STARTS.step1Mint,
    SCENE_STARTS.step1Mint + 300,
    'Na Jornada da Marina, R$ 5.000 mostram IOF (0,38%), spread (1%) e tarifa (R$ 15) antes de confirmar.',
  ),
  cue(
    SCENE_STARTS.step1Mint + 300,
    SCENE_STARTS.step1Mint + 600,
    'Ao câmbio de R$ 5,00, os R$ 4.916 líquidos viram US$ 983,20 — ou 98,320000 cotas a US$ 10.',
  ),
  cue(
    SCENE_STARTS.step1Mint + 600,
    SCENE_STARTS.step2Transfer,
    'Ao clicar em Emitir, o Recibo Vivo recebe o carimbo EMITIDA e grava a 1ª linha no Livro Público.',
  ),
  cue(
    SCENE_STARTS.step2Transfer,
    SCENE_STARTS.step2Transfer + 320,
    'Marina transfere 30,000000 cotas para Lucas, que já tem cadastro verificado.',
  ),
  cue(
    SCENE_STARTS.step2Transfer + 320,
    SCENE_STARTS.step3Blocked,
    'Saldos recalculam na hora (68,320000 e 30,000000) e o Livro Público ganha o carimbo TRANSFERIDA.',
  ),
  cue(
    SCENE_STARTS.step3Blocked,
    SCENE_STARTS.step3Blocked + 300,
    'Se tentarem enviar para Carlos, com cadastro pendente, a regra do próprio contrato barra.',
  ),
  cue(
    SCENE_STARTS.step3Blocked + 300,
    SCENE_STARTS.step4Redeem,
    'O Recibo recua intacto e explica o motivo em português simples — sem mover saldo.',
  ),
  cue(
    SCENE_STARTS.step4Redeem,
    SCENE_STARTS.step4Redeem + 270,
    'No resgate, o Oráculo fictício mostra que a cota pode subir ou cair — tokenizar não garante lucro.',
  ),
  cue(
    SCENE_STARTS.step4Redeem + 270,
    SCENE_STARTS.verifySepolia,
    'Com a cota a US$ 9,20, Marina devolve as cotas e recebe R$ 3.127,70 líquidos na simulação.',
  ),
  cue(
    SCENE_STARTS.verifySepolia,
    SCENE_STARTS.verifySepolia + 310,
    'Em "Verifique sua cota", carteiras de 1 clique leem ao vivo a Ethereum Sepolia com link no Etherscan.',
  ),
  cue(
    SCENE_STARTS.verifySepolia + 310,
    SCENE_STARTS.insideToggle,
    'E erro de consulta RPC aparece separado de saldo zero, com opção de tentar de novo ou ver snapshot.',
  ),
  cue(
    SCENE_STARTS.insideToggle,
    SCENE_STARTS.insideToggle + 225,
    'Por padrão, zero jargão. Quem quiser ver os bastidores liga o botão "Ver por dentro".',
  ),
  cue(
    SCENE_STARTS.insideToggle + 225,
    SCENE_STARTS.closing,
    'Cada termo técnico ganha 1 frase simples — e pode ser desligado a qualquer momento.',
  ),
  cue(
    SCENE_STARTS.closing,
    SCENE_STARTS.closing + 155,
    'Veja o que o registro comprova (saldo e histórico) e o que fica fora (lastro e pagamento).',
  ),
  cue(
    SCENE_STARTS.closing + 155,
    SCENE_STARTS.closing + SCENE_DURATIONS.closing,
    'Cenário fictício, não é recomendação de investimento. Teste agora em cota-viva.vercel.app.',
  ),
];
