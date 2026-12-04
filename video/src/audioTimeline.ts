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
    "durationSec": 19.513,
    "cues": [
      {
        "text": "Você já ouviu falar em cota tokenizada e achou complicado?",
        "startSec": 0.35,
        "endSec": 4.396,
        "wpm": 148
      },
      {
        "text": "Pense em um imóvel comprado por várias pessoas: cada pedaço igual é uma cota.",
        "startSec": 5.146,
        "endSec": 10.884,
        "wpm": 157
      },
      {
        "text": "Cota tokenizada é essa fatia registrada como um recibo digital em um cartório público na internet.",
        "startSec": 11.463,
        "endSec": 18.985,
        "wpm": 144
      }
    ]
  },
  "benefits": {
    "audioFile": "audio/s02.mp3",
    "durationSec": 14.237,
    "cues": [
      {
        "text": "E o que você ganha com isso?",
        "startSec": 0.35,
        "endSec": 2.097,
        "wpm": 240
      },
      {
        "text": "1. Você mesmo confere o que tem, sem depender de ninguém.",
        "startSec": 2.847,
        "endSec": 6.862,
        "wpm": 164
      },
      {
        "text": "2. Regras protegem antes de qualquer erro, sem prometer lucro garantido.",
        "startSec": 7.442,
        "endSec": 13.697,
        "wpm": 115
      }
    ]
  },
  "step1Mint": {
    "audioFile": "audio/s03.mp3",
    "durationSec": 18.704,
    "cues": [
      {
        "text": "Veja o exemplo da Marina em 3 passos simples.",
        "startSec": 0.35,
        "endSec": 3.773,
        "wpm": 175
      },
      {
        "text": "Passo 1 · Nasce: Marina simula R$ 5.000,00 e vê as taxas antes de confirmar.",
        "startSec": 4.353,
        "endSec": 11.87,
        "wpm": 152
      },
      {
        "text": "O líquido vira US$ 983,20 e gera 98,32 cotas carimbadas como EMITIDA.",
        "startSec": 12.45,
        "endSec": 18.16,
        "wpm": 179
      }
    ]
  },
  "step2Transfer": {
    "audioFile": "audio/s04.mp3",
    "durationSec": 15.308,
    "cues": [
      {
        "text": "Passo 2 · Muda de mão.",
        "startSec": 0.35,
        "endSec": 2.765,
        "wpm": 199
      },
      {
        "text": "Marina envia 30 cotas para Lucas, que já tem cadastro aprovado.",
        "startSec": 3.345,
        "endSec": 7.733,
        "wpm": 164
      },
      {
        "text": "O Livro Público grava uma nova linha e atualiza os dois saldos na hora.",
        "startSec": 8.313,
        "endSec": 14.774,
        "wpm": 149
      }
    ]
  },
  "step3Blocked": {
    "audioFile": "audio/s05.mp3",
    "durationSec": 14.681,
    "cues": [
      {
        "text": "E se tentarem enviar para Carlos, com cadastro pendente?",
        "startSec": 0.35,
        "endSec": 4.938,
        "wpm": 183
      },
      {
        "text": "A regra do contrato barra antes de mover qualquer valor.",
        "startSec": 5.688,
        "endSec": 10.338,
        "wpm": 168
      },
      {
        "text": "E explica o motivo na tela em português simples.",
        "startSec": 10.918,
        "endSec": 14.146,
        "wpm": 167
      }
    ]
  },
  "step4Redeem": {
    "audioFile": "audio/s06.mp3",
    "durationSec": 17.972,
    "cues": [
      {
        "text": "Passo 3 · É resgatada.",
        "startSec": 0.35,
        "endSec": 2.874,
        "wpm": 166
      },
      {
        "text": "O valor do dia pode subir ou cair conforme os ativos.",
        "startSec": 3.454,
        "endSec": 7.15,
        "wpm": 179
      },
      {
        "text": "A US$ 9,20, Marina devolve 68,32 cotas e recebe R$ 3.127,70 líquidos.",
        "startSec": 7.731,
        "endSec": 17.442,
        "wpm": 161
      }
    ]
  },
  "verifySepolia": {
    "audioFile": "audio/s07.mp3",
    "durationSec": 19.174,
    "cues": [
      {
        "text": "Na aba \"Verifique sua cota\", tudo funciona fora da simulação.",
        "startSec": 0.35,
        "endSec": 4.65,
        "wpm": 153
      },
      {
        "text": "Com 1 clique e sem login, ela lê ao vivo um contrato na rede Sepolia.",
        "startSec": 5.23,
        "endSec": 10.748,
        "wpm": 185
      },
      {
        "text": "Traduz eventos, traz o link no Etherscan e separa erro de rede de saldo zero.",
        "startSec": 11.328,
        "endSec": 18.634,
        "wpm": 156
      }
    ]
  },
  "closing": {
    "audioFile": "audio/s08.mp3",
    "durationSec": 16.013,
    "cues": [
      {
        "text": "O registro comprova posse e histórico, mas não garante lucro nem audita lastro.",
        "startSec": 0.35,
        "endSec": 6.15,
        "wpm": 155
      },
      {
        "text": "Cenário fictício · Não é recomendação de investimento.",
        "startSec": 6.77,
        "endSec": 11.07,
        "wpm": 140
      },
      {
        "text": "Teste agora em https://cota-viva.vercel.app",
        "startSec": 11.69,
        "endSec": 15.522,
        "wpm": 157
      }
    ]
  }
} as const;
