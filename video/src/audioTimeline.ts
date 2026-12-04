// Gerado automaticamente por generate-audio-v2.mjs com duracoes e tempos reais medidos via ffprobe
export interface PhraseCue {
  text: string;
  startSec: number;
  endSec: number;
  wpm: number;
}

export interface SceneAudioTimeline {
  audioFile: string;
  durationSec: number;
  cues: readonly PhraseCue[];
}

export const AUDIO_TIMELINE = {
  "whatIs": {
    "audioFile": "audio/s01.mp3",
    "durationSec": 18.573,
    "cues": [
      {
        "text": "Você já ouviu falar em cota tokenizada e achou complicado?",
        "startSec": 0.14,
        "endSec": 4.186,
        "wpm": 148
      },
      {
        "text": "Pense em um imóvel comprado por várias pessoas: cada pedaço igual é uma cota.",
        "startSec": 4.666,
        "endSec": 10.403,
        "wpm": 157
      },
      {
        "text": "Cota tokenizada é essa fatia registrada como um recibo digital em um cartório público na internet.",
        "startSec": 10.823,
        "endSec": 18.345,
        "wpm": 144
      }
    ]
  },
  "benefits": {
    "audioFile": "audio/s02.mp3",
    "durationSec": 13.218,
    "cues": [
      {
        "text": "E o que você ganha com isso?",
        "startSec": 0.14,
        "endSec": 1.887,
        "wpm": 240
      },
      {
        "text": "1. Você mesmo confere o que tem, sem depender de ninguém.",
        "startSec": 2.347,
        "endSec": 6.362,
        "wpm": 164
      },
      {
        "text": "2. Regras protegem antes de qualquer erro, sem prometer lucro garantido.",
        "startSec": 6.722,
        "endSec": 12.977,
        "wpm": 115
      }
    ]
  },
  "step1Mint": {
    "audioFile": "audio/s03.mp3",
    "durationSec": 17.607,
    "cues": [
      {
        "text": "Veja o exemplo da Marina em 3 passos simples.",
        "startSec": 0.14,
        "endSec": 3.563,
        "wpm": 175
      },
      {
        "text": "Passo 1 · Nasce: Marina simula R$ 5.000,00 e vê as taxas antes de confirmar.",
        "startSec": 3.983,
        "endSec": 11.271,
        "wpm": 156
      },
      {
        "text": "O líquido vira US$ 983,20 e gera 98,32 cotas carimbadas como EMITIDA.",
        "startSec": 11.651,
        "endSec": 17.361,
        "wpm": 179
      }
    ]
  },
  "step2Transfer": {
    "audioFile": "audio/s04.mp3",
    "durationSec": 14.106,
    "cues": [
      {
        "text": "Passo 2 · Muda de mão.",
        "startSec": 0.14,
        "endSec": 2.555,
        "wpm": 199
      },
      {
        "text": "Marina envia 30 cotas para Lucas, que já tem cadastro aprovado.",
        "startSec": 2.935,
        "endSec": 7.323,
        "wpm": 164
      },
      {
        "text": "O Livro Público grava uma nova linha e atualiza os dois saldos na hora.",
        "startSec": 7.703,
        "endSec": 13.875,
        "wpm": 156
      }
    ]
  },
  "step3Blocked": {
    "audioFile": "audio/s05.mp3",
    "durationSec": 13.688,
    "cues": [
      {
        "text": "E se tentarem enviar para Carlos, com cadastro pendente?",
        "startSec": 0.14,
        "endSec": 4.728,
        "wpm": 183
      },
      {
        "text": "A regra do contrato barra antes de mover qualquer valor.",
        "startSec": 5.208,
        "endSec": 9.858,
        "wpm": 168
      },
      {
        "text": "E explica o motivo na tela em português simples.",
        "startSec": 10.218,
        "endSec": 13.447,
        "wpm": 167
      }
    ]
  },
  "step4Redeem": {
    "audioFile": "audio/s06.mp3",
    "durationSec": 17.058,
    "cues": [
      {
        "text": "Passo 3 · É resgatada.",
        "startSec": 0.14,
        "endSec": 2.664,
        "wpm": 166
      },
      {
        "text": "O valor do dia pode subir ou cair conforme os ativos.",
        "startSec": 3.044,
        "endSec": 6.741,
        "wpm": 179
      },
      {
        "text": "A US$ 9,20, Marina devolve 68,32 cotas e recebe R$ 3.127,70 líquidos.",
        "startSec": 7.101,
        "endSec": 16.811,
        "wpm": 161
      }
    ]
  },
  "verifySepolia": {
    "audioFile": "audio/s07.mp3",
    "durationSec": 18.286,
    "cues": [
      {
        "text": "Na aba \"Verifique sua cota\", tudo funciona fora da simulação.",
        "startSec": 0.14,
        "endSec": 4.44,
        "wpm": 153
      },
      {
        "text": "Com 1 clique e sem login, ela lê ao vivo um contrato na rede Sepolia.",
        "startSec": 4.84,
        "endSec": 10.358,
        "wpm": 185
      },
      {
        "text": "Traduz eventos, traz o link no Etherscan e separa erro de rede de saldo zero.",
        "startSec": 10.738,
        "endSec": 18.044,
        "wpm": 156
      }
    ]
  },
  "closing": {
    "audioFile": "audio/s08.mp3",
    "durationSec": 15.229,
    "cues": [
      {
        "text": "O registro comprova posse e histórico, mas não garante lucro nem audita lastro.",
        "startSec": 0.14,
        "endSec": 5.941,
        "wpm": 155
      },
      {
        "text": "Cenário fictício · Não é recomendação de investimento.",
        "startSec": 6.401,
        "endSec": 10.701,
        "wpm": 140
      },
      {
        "text": "Teste agora em https://cota-viva.vercel.app",
        "startSec": 11.121,
        "endSec": 14.953,
        "wpm": 157
      }
    ]
  }
} as const;
