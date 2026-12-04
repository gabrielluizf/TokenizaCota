import React from 'react';
import { AbsoluteFill, Img, Sequence, staticFile } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { SCENE_DURATIONS, TRANSITION_FRAMES } from '../timing';
import { THEME } from '../theme';
import { Scene } from '../components/Scene';
import { Callout } from '../components/Callout';
import { Stamp } from '../components/Stamp';
import { ZoomPan } from '../components/ZoomPan';
import { Caption } from '../components/Caption';
import { AudioTrack } from '../components/AudioTrack';

export interface CotaVivaPitchProps {
  hasNarrationAudio?: boolean;
}

const LinaNote: React.FC<{ pose: string; text: string }> = ({ pose, text }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      backgroundColor: THEME.colors.petrolLight,
      border: `2px solid ${THEME.colors.petrol}`,
      borderRadius: 18,
      padding: '14px 20px',
    }}
  >
    <Img
      src={staticFile(`lina/${pose}.png`)}
      style={{ width: 84, height: 84, objectFit: 'contain', flexShrink: 0 }}
    />
    <div style={{ fontSize: 24, lineHeight: 1.3, fontWeight: 700, color: THEME.colors.ink }}>
      {text}
    </div>
  </div>
);

const HookScene: React.FC = () => (
  <Scene stepLabel="Abertura · Desafio 05">
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '0.95fr 1.05fr',
        gap: 44,
        height: '100%',
        alignItems: 'center',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
        <Callout
          eyebrow="O que é a minha cota, afinal?"
          headline="Você investe fora do país… mas sabe o que é a sua cota?"
          keyValue="1 Recibo Vivo · 1 Livro Público"
          accent="petrol"
        />
        <LinaNote
          pose="lina-ola"
          text="Em menos de 3 minutos, veja como ela nasce, muda de mão e volta em reais."
        />
      </div>

      <div style={{ height: '100%' }}>
        <ZoomPan
          imageSrc="screens/01-hero.png"
          startScale={1}
          endScale={1.16}
          focusXPercent={32}
          focusYPercent={45}
          durationFrames={SCENE_DURATIONS.hook}
        />
      </div>
    </div>
  </Scene>
);

const ProblemScene: React.FC = () => (
  <Scene stepLabel="O Problema · Desafio 05">
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <Sequence from={0} durationInFrames={210} layout="none">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
          <Callout
            eyebrow="O problema hoje"
            headline="Exploradores tradicionais só falam língua de programador."
            keyValue="0xddf252ad... · uint256"
            accent="red"
          />
          <div
            style={{
              backgroundColor: THEME.colors.ink,
              color: '#CBD5E1',
              borderRadius: 22,
              padding: 36,
              fontFamily: THEME.fonts.mono,
              fontSize: 26,
              lineHeight: 1.7,
            }}
          >
            Tx: 0x4e7e440642d54296eb5e...
            <br />
            From: 0x000000000000000000...
            <br />
            Value: 98320000 (decimals: 6)
            <br />
            <span style={{ color: '#FCA5A5', fontWeight: 700 }}>
              Quem nunca investiu fecha a aba.
            </span>
          </div>
        </div>
      </Sequence>

      <Sequence from={210} durationInFrames={240} layout="none">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
          <Callout
            eyebrow="A missão no Desafio 05"
            headline="Traduzir cada movimentação em português simples."
            keyValue="Nasce → Muda de mão → Resgata"
            accent="emerald"
          />
          <LinaNote
            pose="lina-explicando"
            text="Sem termos técnicos por padrão — mas com prova real conferível na Sepolia."
          />
        </div>
      </Sequence>
    </div>
  </Scene>
);

const Step1MintScene: React.FC = () => (
  <Scene stepLabel="Demo · Passo 1: Nasce">
    <div style={{ display: 'grid', gridTemplateColumns: '0.88fr 1.12fr', gap: 38, height: '100%', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <Sequence from={0} durationInFrames={450} layout="none">
          <Callout
            eyebrow="Passo 1 · Emissão transparente"
            headline="R$ 5.000,00 descontam taxas antes de virar dólar."
            keyValue="IOF 0,38% · Spread 1% · R$ 15"
            accent="petrol"
          />
        </Sequence>
        <Sequence from={450} durationInFrames={450} layout="none">
          <Callout
            eyebrow="Câmbio R$ 5,00 · Preço US$ 10,00"
            headline="Líquido US$ 983,20 gera exatamente:"
            keyValue="98,320000 cotas"
            accent="emerald"
          />
          <div style={{ marginTop: 8 }}>
            <Stamp label="EMITIDA" popAtFrame={25} />
          </div>
        </Sequence>
      </div>

      <div style={{ height: '100%' }}>
        <Sequence from={0} durationInFrames={450} layout="none">
          <ZoomPan
            imageSrc="screens/02-mint-preview.png"
            startScale={1.06}
            endScale={1.26}
            focusXPercent={28}
            focusYPercent={60}
            durationFrames={450}
            clickPoint={{ xPercent: 30, yPercent: 78, atFrame: 350 }}
          />
        </Sequence>
        <Sequence from={450} durationInFrames={450} layout="none">
          <ZoomPan
            imageSrc="screens/03-minted-and-transfer.png"
            startScale={1.08}
            endScale={1.28}
            focusXPercent={68}
            focusYPercent={42}
            durationFrames={450}
          />
        </Sequence>
      </div>
    </div>
  </Scene>
);

const Step2TransferScene: React.FC = () => (
  <Scene stepLabel="Demo · Passo 2: Muda de mão">
    <div style={{ display: 'grid', gridTemplateColumns: '0.88fr 1.12fr', gap: 38, height: '100%', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Callout
          eyebrow="Passo 2 · Destinatário aprovado (Lucas)"
          headline="Marina envia 30,000000 cotas e tudo recalcula ao vivo."
          keyValue="Marina 68,32 · Lucas 30,00"
          accent="petrol"
        />
        <div>
          <Stamp label="TRANSFERIDA" popAtFrame={180} />
        </div>
        <LinaNote
          pose="lina-explicando"
          text="Ninguém rasga o recibo antigo: o Livro Público registra a nova linha."
        />
      </div>

      <div style={{ height: '100%' }}>
        <ZoomPan
          imageSrc="screens/04-transferred-and-block.png"
          startScale={1.05}
          endScale={1.26}
          focusXPercent={68}
          focusYPercent={48}
          durationFrames={SCENE_DURATIONS.step2Transfer}
          clickPoint={{ xPercent: 32, yPercent: 64, atFrame: 120 }}
        />
      </div>
    </div>
  </Scene>
);

const Step3BlockedScene: React.FC = () => (
  <Scene stepLabel="Demo · Passo 3: Regra que barra">
    <div style={{ display: 'grid', gridTemplateColumns: '0.88fr 1.12fr', gap: 38, height: '100%', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Callout
          eyebrow="Passo 3 · Segurança no contrato"
          headline="Carlos tem cadastro pendente. O contrato barra na hora."
          keyValue="Saldo intacto: 68,320000"
          accent="red"
        />
        <div>
          <Stamp label="BARRADA" popAtFrame={120} />
        </div>
        <LinaNote
          pose="lina-alerta"
          text="A tela explica o porquê em português simples antes de mover qualquer cota."
        />
      </div>

      <div style={{ height: '100%' }}>
        <ZoomPan
          imageSrc="screens/05-blocked.png"
          startScale={1.04}
          endScale={1.26}
          focusXPercent={34}
          focusYPercent={58}
          durationFrames={SCENE_DURATIONS.step3Blocked}
          clickPoint={{ xPercent: 31, yPercent: 76, atFrame: 95 }}
        />
      </div>
    </div>
  </Scene>
);

const Step4RedeemScene: React.FC = () => (
  <Scene stepLabel="Demo · Passo 4: É resgatada">
    <div style={{ display: 'grid', gridTemplateColumns: '0.88fr 1.12fr', gap: 38, height: '100%', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Callout
          eyebrow="Passo 4 · Oráculo fictício + Resgate"
          headline="Se a cota cair a US$ 9,20, o líquido volta em reais."
          keyValue="68,32 cotas → R$ 3.127,70"
          accent="terracotta"
        />
        <div>
          <Stamp label="RESGATADA" popAtFrame={160} />
        </div>
        <LinaNote
          pose="lina-comemorando"
          text="Tokenizar traz conferência pública, mas o valor sobe e cai conforme o ativo."
        />
      </div>

      <div style={{ height: '100%' }}>
        <ZoomPan
          imageSrc="screens/07-redeemed.png"
          startScale={1.04}
          endScale={1.25}
          focusXPercent={52}
          focusYPercent={54}
          durationFrames={SCENE_DURATIONS.step4Redeem}
          clickPoint={{ xPercent: 36, yPercent: 48, atFrame: 120 }}
        />
      </div>
    </div>
  </Scene>
);

const VerifySepoliaScene: React.FC = () => (
  <Scene stepLabel='Anexo I · "Verifique sua cota" (Sepolia)'>
    <div style={{ display: 'grid', gridTemplateColumns: '0.88fr 1.12fr', gap: 38, height: '100%', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <Sequence from={0} durationInFrames={310} layout="none">
          <Callout
            eyebrow="Rede de teste Sepolia · Sem MetaMask"
            headline="Carteiras prontas de 1 clique e link para o Etherscan."
            keyValue="4 RPCs públicos · 0x1c7D...7238"
            accent="emerald"
          />
        </Sequence>
        <Sequence from={310} durationInFrames={290} layout="none">
          <Callout
            eyebrow="Tratamento de falhas"
            headline="Erro de consulta nunca engana como saldo zero."
            keyValue="ERRO RPC ≠ 0,000000"
            accent="red"
          />
        </Sequence>
      </div>

      <div style={{ height: '100%' }}>
        <Sequence from={0} durationInFrames={310} layout="none">
          <ZoomPan
            imageSrc="screens/08-sepolia-live.png"
            startScale={1.02}
            endScale={1.24}
            focusXPercent={54}
            focusYPercent={44}
            durationFrames={310}
            clickPoint={{ xPercent: 28, yPercent: 35, atFrame: 80 }}
          />
        </Sequence>
        <Sequence from={310} durationInFrames={290} layout="none">
          <ZoomPan
            imageSrc="screens/09-rpc-error.png"
            startScale={1.06}
            endScale={1.22}
            focusXPercent={50}
            focusYPercent={58}
            durationFrames={290}
            clickPoint={{ xPercent: 69, yPercent: 34, atFrame: 45 }}
          />
        </Sequence>
      </div>
    </div>
  </Scene>
);

const InsideToggleScene: React.FC = () => (
  <Scene stepLabel='Modo "Ver por dentro"'>
    <div style={{ display: 'grid', gridTemplateColumns: '0.88fr 1.12fr', gap: 38, height: '100%', alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <Sequence from={0} durationInFrames={225} layout="none">
          <Callout
            eyebrow="Zero jargão por padrão"
            headline="Ligue “Ver por dentro” só quando quiser ver o contrato."
            keyValue="decimals=6 · TransferBlocked"
            accent="terracotta"
          />
        </Sequence>
        <Sequence from={225} durationInFrames={225} layout="none">
          <Callout
            eyebrow="Educação sem complicar"
            headline="Cada termo técnico vem com 1 frase em português."
            keyValue="Ligado ⇄ Desligado"
            accent="petrol"
          />
        </Sequence>
      </div>

      <div style={{ height: '100%' }}>
        <Sequence from={0} durationInFrames={225} layout="none">
          <ZoomPan
            imageSrc="screens/06-inside-on.png"
            startScale={1.04}
            endScale={1.26}
            focusXPercent={68}
            focusYPercent={48}
            durationFrames={225}
            clickPoint={{ xPercent: 73, yPercent: 3, atFrame: 40 }}
          />
        </Sequence>
        <Sequence from={225} durationInFrames={225} layout="none">
          <ZoomPan
            imageSrc="screens/05-blocked.png"
            startScale={1.12}
            endScale={1.02}
            focusXPercent={70}
            focusYPercent={24}
            durationFrames={225}
            clickPoint={{ xPercent: 73, yPercent: 3, atFrame: 50 }}
          />
        </Sequence>
      </div>
    </div>
  </Scene>
);

const ClosingScene: React.FC = () => (
  <Scene stepLabel="Fronteira da Blockchain & Links">
    <Sequence from={0} durationInFrames={145} layout="none">
      <div style={{ display: 'grid', gridTemplateColumns: '0.88fr 1.12fr', gap: 38, height: '100%', alignItems: 'center' }}>
        <Callout
          eyebrow="Transparência real"
          headline="O registro prova posse e histórico; lastro fica fora."
          keyValue="Sem promessa de retorno"
          accent="petrol"
        />
        <div style={{ height: '100%' }}>
          <ZoomPan
            imageSrc="screens/10-boundary.png"
            startScale={1.04}
            endScale={1.18}
            focusXPercent={50}
            focusYPercent={52}
            durationFrames={145}
          />
        </div>
      </div>
    </Sequence>

    <Sequence from={145} durationInFrames={215} layout="none">
      <div
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: 22,
        }}
      >
        <div
          style={{
            fontFamily: THEME.fonts.display,
            fontSize: 58,
            fontWeight: 800,
            color: THEME.colors.ink,
          }}
        >
          Cota Viva · <span style={{ color: THEME.colors.petrol }}>Hacklab Glina 2026</span>
        </div>

        <div style={{ display: 'flex', gap: 24 }}>
          <div
            style={{
              backgroundColor: THEME.colors.petrol,
              color: THEME.colors.white,
              padding: '18px 34px',
              borderRadius: 16,
              fontFamily: THEME.fonts.mono,
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            https://cota-viva.vercel.app
          </div>
          <div
            style={{
              backgroundColor: THEME.colors.surface,
              color: THEME.colors.ink,
              border: `3px solid ${THEME.colors.ink}`,
              padding: '18px 34px',
              borderRadius: 16,
              fontFamily: THEME.fonts.mono,
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            github.com/gabrielluizf/TokenizaCota
          </div>
        </div>

        <div
          style={{
            backgroundColor: THEME.colors.amberBg,
            border: '2px solid #F59E0B',
            color: '#78350F',
            padding: '12px 26px',
            borderRadius: 14,
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          Cenário fictício, apenas demonstração. Não é recomendação de investimento.
        </div>
      </div>
    </Sequence>
  </Scene>
);

export const CotaVivaPitch: React.FC<CotaVivaPitchProps> = ({ hasNarrationAudio = false }) => {
  const tr = linearTiming({ durationInFrames: TRANSITION_FRAMES });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.colors.paper }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.hook}>
          <HookScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.problem}>
          <ProblemScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: 'from-right' })} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.step1Mint}>
          <Step1MintScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.step2Transfer}>
          <Step2TransferScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.step3Blocked}>
          <Step3BlockedScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.step4Redeem}>
          <Step4RedeemScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: 'from-right' })} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.verifySepolia}>
          <VerifySepoliaScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.insideToggle}>
          <InsideToggleScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.closing}>
          <ClosingScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Caption />
      <AudioTrack hasNarrationFile={hasNarrationAudio} />
    </AbsoluteFill>
  );
};
