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
import { SpotlightStage } from '../components/SpotlightStage';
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
      gap: 16,
      backgroundColor: THEME.colors.sand,
      border: `2px solid ${THEME.colors.terracotta}`,
      borderRadius: 18,
      padding: '12px 18px',
    }}
  >
    <Img
      src={staticFile(`lina/${pose}.png`)}
      style={{ width: 78, height: 78, objectFit: 'contain', flexShrink: 0 }}
    />
    <div style={{ fontSize: 22, lineHeight: 1.3, fontWeight: 700, color: THEME.colors.ink }}>
      {text}
    </div>
  </div>
);

const HookScene: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <Scene stepLabel="Abertura · Desafio 05">
    {withAudio && (
      <AudioTrack narrationPath="audio/s01.mp3" durationFrames={SCENE_DURATIONS.hook} />
    )}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '0.78fr 1.22fr',
        gap: 36,
        height: '100%',
        alignItems: 'center',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <Callout
          eyebrow="O que é a minha cota, afinal?"
          headline="Você investe fora do país… mas sabe o que é a sua cota?"
          keyValue="1 Recibo Vivo · 1 Livro Público"
          accent="terracotta"
        />
        <LinaNote
          pose="lina-ola"
          text="Veja em menos de 3 minutos como a cota nasce, muda de mão e volta em reais."
        />
      </div>

      <div style={{ height: '100%' }}>
        <SpotlightStage
          imageSrc="screens/01-hero.png"
          withSfx={withAudio}
          focusSteps={[
            {
              fromFrame: 0,
              toFrame: 170,
              zoom: 1.08,
              originX: 30,
              originY: 28,
              box: { x: 19, y: 12, w: 39, h: 36 },
              badge: 'Início',
              label: 'Proposta clara em 10 segundos',
            },
            {
              fromFrame: 170,
              toFrame: SCENE_DURATIONS.hook,
              zoom: 1.24,
              originX: 65,
              originY: 82,
              box: { x: 50, y: 71, w: 30, h: 19 },
              badge: 'Recibo Vivo',
              label: 'Seu registro numerado',
            },
          ]}
        />
      </div>
    </div>
  </Scene>
);

const ProblemScene: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <Scene stepLabel="O Problema · Desafio 05">
    {withAudio && (
      <AudioTrack narrationPath="audio/s02.mp3" durationFrames={SCENE_DURATIONS.problem} />
    )}
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <Sequence from={0} durationInFrames={165} layout="none">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
          <Callout
            eyebrow="O problema hoje"
            headline="Exploradores tradicionais só falam língua de programador."
            keyValue="0xddf252ad... · uint256"
            accent="red"
          />
          <div
            style={{
              backgroundColor: THEME.colors.charcoal,
              color: '#EAE6DC',
              borderRadius: 22,
              padding: 36,
              fontFamily: THEME.fonts.mono,
              fontSize: 25,
              lineHeight: 1.75,
            }}
          >
            Tx: 0x4e7e440642d54296eb5e...
            <br />
            From: 0x000000000000000000...
            <br />
            Value: 98320000 (decimals: 6)
            <br />
            <span style={{ color: '#F3B6AE', fontWeight: 700 }}>
              Quem nunca investiu fecha a aba.
            </span>
          </div>
        </div>
      </Sequence>

      <Sequence from={165} durationInFrames={SCENE_DURATIONS.problem - 165} layout="none">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
          <Callout
            eyebrow="A missão no Desafio 05"
            headline="Traduzir cada etapa em português simples."
            keyValue="Nasce → Muda de mão → Resgata"
            accent="emerald"
          />
          <LinaNote
            pose="lina-explicando"
            text="Sem jargão por padrão — e com conferência real na rede Sepolia."
          />
        </div>
      </Sequence>
    </div>
  </Scene>
);

const Step1MintScene: React.FC<{ withAudio: boolean }> = ({ withAudio }) => {
  const half = Math.floor(SCENE_DURATIONS.step1Mint * 0.56);
  return (
    <Scene stepLabel="Demo · Passo 1: Nasce">
      {withAudio && (
        <AudioTrack narrationPath="audio/s03.mp3" durationFrames={SCENE_DURATIONS.step1Mint} />
      )}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '0.72fr 1.28fr',
          gap: 32,
          height: '100%',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Sequence from={0} durationInFrames={half} layout="none">
            <Callout
              eyebrow="Passo 1 · Emissão transparente"
              headline="R$ 5.000 descontam taxas antes de virar dólar."
              keyValue="Líquido: US$ 983,20"
              accent="petrol"
            />
          </Sequence>
          <Sequence from={half} durationInFrames={SCENE_DURATIONS.step1Mint - half} layout="none">
            <Callout
              eyebrow="Câmbio R$ 5,00 · US$ 10/cota"
              headline="Nascem e ficam carimbadas no Recibo:"
              keyValue="98,320000 cotas"
              accent="emerald"
            />
            <div style={{ marginTop: 6 }}>
              <Stamp label="EMITIDA" popAtFrame={18} />
            </div>
          </Sequence>
        </div>

        <div style={{ height: '100%' }}>
          <Sequence from={0} durationInFrames={half} layout="none">
            <SpotlightStage
              imageSrc="screens/02-mint-preview.png"
              withSfx={withAudio}
              focusSteps={[
                {
                  fromFrame: 0,
                  toFrame: 120,
                  zoom: 1.22,
                  originX: 33,
                  originY: 44,
                  box: { x: 21, y: 40, w: 26, h: 6.5 },
                  badge: '① Campo valor',
                  label: 'Digite R$ 5.000 ou escolha um atalho',
                },
                {
                  fromFrame: 120,
                  toFrame: 235,
                  zoom: 1.28,
                  originX: 35,
                  originY: 56,
                  box: { x: 21, y: 47, w: 27.5, h: 19 },
                  badge: '② Transparência',
                  label: 'IOF 0,38% · Spread 1% · Tarifa R$ 15',
                },
                {
                  fromFrame: 235,
                  toFrame: half,
                  zoom: 1.28,
                  originX: 35,
                  originY: 70,
                  box: { x: 21.5, y: 66.8, w: 27, h: 5 },
                  badge: '③ Clique aqui',
                  label: 'Emitir Recibo Vivo para Marina',
                  clickAt: { x: 35, y: 69.3, offsetFrames: 36 },
                },
              ]}
            />
          </Sequence>

          <Sequence from={half} durationInFrames={SCENE_DURATIONS.step1Mint - half} layout="none">
            <SpotlightStage
              imageSrc="screens/03-minted-and-transfer.png"
              withSfx={withAudio}
              focusSteps={[
                {
                  fromFrame: 0,
                  toFrame: 130,
                  zoom: 1.28,
                  originX: 66,
                  originY: 38,
                  box: { x: 49.8, y: 27.2, w: 29.5, h: 22 },
                  badge: '④ Carimbo EMITIDA',
                  label: '98,320000 cotas no Recibo Vivo',
                  stampSfxOffsetFrames: 12,
                },
                {
                  fromFrame: 130,
                  toFrame: SCENE_DURATIONS.step1Mint - half,
                  zoom: 1.28,
                  originX: 66,
                  originY: 60,
                  box: { x: 49.8, y: 52.2, w: 29.5, h: 18 },
                  badge: '⑤ Livro Público',
                  label: '1ª linha gravada em português simples',
                },
              ]}
            />
          </Sequence>
        </div>
      </div>
    </Scene>
  );
};

const Step2TransferScene: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <Scene stepLabel="Demo · Passo 2: Muda de mão">
    {withAudio && (
      <AudioTrack narrationPath="audio/s04.mp3" durationFrames={SCENE_DURATIONS.step2Transfer} />
    )}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '0.72fr 1.28fr',
        gap: 32,
        height: '100%',
        alignItems: 'center',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Callout
          eyebrow="Passo 2 · Destinatário aprovado"
          headline="Marina envia 30 cotas para Lucas."
          keyValue="68,32 · 30,00 cotas"
          accent="petrol"
        />
        <div>
          <Stamp label="TRANSFERIDA" popAtFrame={140} />
        </div>
        <LinaNote
          pose="lina-explicando"
          text="O Livro Público apenas adiciona uma nova linha com o novo dono."
        />
      </div>

      <div style={{ height: '100%' }}>
        <SpotlightStage
          imageSrc="screens/04-transferred-and-block.png"
          withSfx={withAudio}
          focusSteps={[
            {
              fromFrame: 0,
              toFrame: 165,
              zoom: 1.28,
              originX: 35,
              originY: 56,
              box: { x: 21, y: 45, w: 28, h: 18 },
              badge: '① Transferir',
              label: '30 cotas para Lucas (verificado)',
              clickAt: { x: 30, y: 76, offsetFrames: 90 },
            },
            {
              fromFrame: 165,
              toFrame: SCENE_DURATIONS.step2Transfer,
              zoom: 1.28,
              originX: 66,
              originY: 42,
              box: { x: 49.8, y: 27.2, w: 29.5, h: 22 },
              badge: '② Saldo recalculado',
              label: 'Carimbo TRANSFERIDA · 68,320000',
              stampSfxOffsetFrames: 8,
            },
          ]}
        />
      </div>
    </div>
  </Scene>
);

const Step3BlockedScene: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <Scene stepLabel="Demo · Passo 3: Regra que barra">
    {withAudio && (
      <AudioTrack narrationPath="audio/s05.mp3" durationFrames={SCENE_DURATIONS.step3Blocked} />
    )}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '0.72fr 1.28fr',
        gap: 32,
        height: '100%',
        alignItems: 'center',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Callout
          eyebrow="Passo 3 · Segurança no contrato"
          headline="Carlos tem cadastro pendente. A regra barra."
          keyValue="Saldo intacto: 68,320000"
          accent="red"
        />
        <div>
          <Stamp label="BARRADA" popAtFrame={110} />
        </div>
        <LinaNote
          pose="lina-alerta"
          text="A tela explica em português simples antes de mover qualquer saldo."
        />
      </div>

      <div style={{ height: '100%' }}>
        <SpotlightStage
          imageSrc="screens/05-blocked.png"
          withSfx={withAudio}
          focusSteps={[
            {
              fromFrame: 0,
              toFrame: 165,
              zoom: 1.25,
              originX: 35,
              originY: 60,
              box: { x: 21, y: 42.5, w: 27.5, h: 36.5 },
              badge: '① Bloqueio',
              label: 'Carlos pendente -> Testar regra',
              clickAt: { x: 30, y: 76, offsetFrames: 75 },
            },
            {
              fromFrame: 165,
              toFrame: SCENE_DURATIONS.step3Blocked,
              zoom: 1.28,
              originX: 66,
              originY: 38,
              box: { x: 49.8, y: 27.2, w: 29.5, h: 22 },
              badge: '② Recibo intacto',
              label: 'Carimbo BARRADA · 0 cotas movidas',
              stampSfxOffsetFrames: 8,
            },
          ]}
        />
      </div>
    </div>
  </Scene>
);

const Step4RedeemScene: React.FC<{ withAudio: boolean }> = ({ withAudio }) => (
  <Scene stepLabel="Demo · Passo 4: É resgatada">
    {withAudio && (
      <AudioTrack narrationPath="audio/s06.mp3" durationFrames={SCENE_DURATIONS.step4Redeem} />
    )}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '0.72fr 1.28fr',
        gap: 32,
        height: '100%',
        alignItems: 'center',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Callout
          eyebrow="Passo 4 · Oráculo + Resgate"
          headline="Se a cota cair a US$ 9,20, o líquido volta em reais."
          keyValue="68,32 → R$ 3.127,70"
          accent="terracotta"
        />
        <div>
          <Stamp label="RESGATADA" popAtFrame={170} />
        </div>
        <LinaNote
          pose="lina-comemorando"
          text="Tokenizar traz transparência, mas a cota sobe e cai conforme o ativo."
        />
      </div>

      <div style={{ height: '100%' }}>
        <SpotlightStage
          imageSrc="screens/07-redeemed.png"
          withSfx={withAudio}
          focusSteps={[
            {
              fromFrame: 0,
              toFrame: 195,
              zoom: 1.26,
              originX: 35,
              originY: 50,
              box: { x: 21, y: 40, w: 27.5, h: 24 },
              badge: '① Oráculo fictício',
              label: 'Caiu para US$ 9,20 -> R$ 3.127,70',
              clickAt: { x: 43, y: 43.5, offsetFrames: 50 },
            },
            {
              fromFrame: 195,
              toFrame: SCENE_DURATIONS.step4Redeem,
              zoom: 1.28,
              originX: 66,
              originY: 38,
              box: { x: 49.8, y: 27.2, w: 29.5, h: 22 },
              badge: '② Encerrado',
              label: 'Carimbo RESGATADA · 0,000000',
              stampSfxOffsetFrames: 8,
            },
          ]}
        />
      </div>
    </div>
  </Scene>
);

const VerifySepoliaScene: React.FC<{ withAudio: boolean }> = ({ withAudio }) => {
  const split = Math.floor(SCENE_DURATIONS.verifySepolia * 0.56);
  return (
    <Scene stepLabel='Anexo I · "Verifique sua cota" (Sepolia)'>
      {withAudio && (
        <AudioTrack narrationPath="audio/s07.mp3" durationFrames={SCENE_DURATIONS.verifySepolia} />
      )}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '0.72fr 1.28fr',
          gap: 32,
          height: '100%',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Sequence from={0} durationInFrames={split} layout="none">
            <Callout
              eyebrow="Sepolia ao vivo · Sem MetaMask"
              headline="Carteiras prontas de 1 clique + link no Etherscan."
              keyValue="4 RPCs · 0x1c7D...7238"
              accent="emerald"
            />
          </Sequence>
          <Sequence from={split} durationInFrames={SCENE_DURATIONS.verifySepolia - split} layout="none">
            <Callout
              eyebrow="Tratamento de falhas"
              headline="Erro de consulta nunca engana como saldo zero."
              keyValue="ERRO RPC ≠ 0,000000"
              accent="red"
            />
          </Sequence>
        </div>

        <div style={{ height: '100%' }}>
          <Sequence from={0} durationInFrames={split} layout="none">
            <SpotlightStage
              imageSrc="screens/08-sepolia-live.png"
              withSfx={withAudio}
              focusSteps={[
                {
                  fromFrame: 0,
                  toFrame: 95,
                  zoom: 1.18,
                  originX: 48,
                  originY: 34,
                  box: { x: 21, y: 30, w: 57, h: 10 },
                  badge: '① 1 clique (sem login)',
                  label: 'Carteira ativa real na Sepolia',
                  clickAt: { x: 28, y: 35, offsetFrames: 30 },
                },
                {
                  fromFrame: 95,
                  toFrame: split,
                  zoom: 1.24,
                  originX: 65,
                  originY: 64,
                  box: { x: 46, y: 50, w: 33, h: 36 },
                  badge: '② Linha do tempo + Etherscan',
                  label: 'Eventos traduzidos + link original',
                },
              ]}
            />
          </Sequence>

          <Sequence from={split} durationInFrames={SCENE_DURATIONS.verifySepolia - split} layout="none">
            <SpotlightStage
              imageSrc="screens/09-rpc-error.png"
              withSfx={withAudio}
              focusSteps={[
                {
                  fromFrame: 0,
                  toFrame: SCENE_DURATIONS.verifySepolia - split,
                  zoom: 1.16,
                  originX: 50,
                  originY: 42,
                  box: { x: 20, y: 31, w: 59, h: 22 },
                  badge: '③ Erro separado de zero',
                  label: 'Tentar novamente ou abrir snapshot',
                  clickAt: { x: 70, y: 18, offsetFrames: 18 },
                },
              ]}
            />
          </Sequence>
        </div>
      </div>
    </Scene>
  );
};

const InsideToggleScene: React.FC<{ withAudio: boolean }> = ({ withAudio }) => {
  const half = Math.floor(SCENE_DURATIONS.insideToggle * 0.55);
  return (
    <Scene stepLabel='Modo "Ver por dentro"'>
      {withAudio && (
        <AudioTrack narrationPath="audio/s08.mp3" durationFrames={SCENE_DURATIONS.insideToggle} />
      )}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '0.72fr 1.28fr',
          gap: 32,
          height: '100%',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Sequence from={0} durationInFrames={half} layout="none">
            <Callout
              eyebrow="Zero jargão por padrão"
              headline="Ligue “Ver por dentro” para ver os bastidores."
              keyValue="decimals=6 · TransferBlocked"
              accent="terracotta"
            />
          </Sequence>
          <Sequence from={half} durationInFrames={SCENE_DURATIONS.insideToggle - half} layout="none">
            <Callout
              eyebrow="Simples para leigos"
              headline="Cada termo técnico vem em 1 frase."
              keyValue="Ligado ⇄ Desligado"
              accent="petrol"
            />
          </Sequence>
        </div>

        <div style={{ height: '100%' }}>
          <Sequence from={0} durationInFrames={half} layout="none">
            <SpotlightStage
              imageSrc="screens/06-inside-on.png"
              withSfx={withAudio}
              focusSteps={[
                {
                  fromFrame: 0,
                  toFrame: 70,
                  zoom: 1.32,
                  originX: 73,
                  originY: 4,
                  box: { x: 66.5, y: 0.6, w: 12.5, h: 4.5 },
                  badge: '① Switch no topo',
                  label: 'Liga os detalhes técnicos',
                  clickAt: { x: 72.5, y: 3, offsetFrames: 24 },
                },
                {
                  fromFrame: 70,
                  toFrame: half,
                  zoom: 1.28,
                  originX: 65,
                  originY: 54,
                  box: { x: 49.8, y: 46.5, w: 29.5, h: 17 },
                  badge: '② Tradução técnica',
                  label: 'Unidades mínimas e evento real',
                },
              ]}
            />
          </Sequence>

          <Sequence from={half} durationInFrames={SCENE_DURATIONS.insideToggle - half} layout="none">
            <SpotlightStage
              imageSrc="screens/05-blocked.png"
              withSfx={withAudio}
              focusSteps={[
                {
                  fromFrame: 0,
                  toFrame: SCENE_DURATIONS.insideToggle - half,
                  zoom: 1.15,
                  originX: 72,
                  originY: 8,
                  box: { x: 66, y: 0.6, w: 13.5, h: 4.5 },
                  badge: '③ Desligado de volta',
                  label: 'Volta à visão 100% sem jargão',
                  clickAt: { x: 72.5, y: 3, offsetFrames: 24 },
                },
              ]}
            />
          </Sequence>
        </div>
      </div>
    </Scene>
  );
};

const ClosingScene: React.FC<{ withAudio: boolean }> = ({ withAudio }) => {
  const split = 175; // ~5.8s fronteira, depois ~7.7s card final (> 4s!)
  return (
    <Scene stepLabel="Fronteira da Blockchain & Links">
      {withAudio && (
        <AudioTrack narrationPath="audio/s09.mp3" durationFrames={SCENE_DURATIONS.closing} />
      )}

      <Sequence from={0} durationInFrames={split} layout="none">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '0.72fr 1.28fr',
            gap: 32,
            height: '100%',
            alignItems: 'center',
          }}
        >
          <Callout
            eyebrow="Transparência real"
            headline="Prova posse e histórico; lastro fica fora."
            keyValue="Sem promessa de retorno"
            accent="petrol"
          />
          <div style={{ height: '100%' }}>
            <SpotlightStage
              imageSrc="screens/10-boundary.png"
              withSfx={false}
              focusSteps={[
                {
                  fromFrame: 0,
                  toFrame: split,
                  zoom: 1.16,
                  originX: 50,
                  originY: 75,
                  box: { x: 20, y: 63, w: 59, h: 25 },
                  badge: 'Comprova vs. Fica fora',
                  label: 'Educação sem exagero',
                },
              ]}
            />
          </div>
        </div>
      </Sequence>

      <Sequence from={split} durationInFrames={SCENE_DURATIONS.closing - split} layout="none">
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
            Cota Viva · <span style={{ color: THEME.colors.terracotta }}>Hacklab Glina 2026</span>
          </div>

          <div style={{ display: 'flex', gap: 24 }}>
            <div
              style={{
                backgroundColor: THEME.colors.charcoal,
                color: THEME.colors.buttonText,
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
                border: `3px solid ${THEME.colors.charcoal}`,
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
              border: '2px solid rgba(131, 99, 35, 0.5)',
              color: '#5E4514',
              padding: '12px 28px',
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
};

export const CotaVivaPitch: React.FC<CotaVivaPitchProps> = ({ hasNarrationAudio = true }) => {
  const tr = linearTiming({ durationInFrames: TRANSITION_FRAMES });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.colors.paper }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.hook}>
          <HookScene withAudio={hasNarrationAudio} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.problem}>
          <ProblemScene withAudio={hasNarrationAudio} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: 'from-right' })} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.step1Mint}>
          <Step1MintScene withAudio={hasNarrationAudio} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.step2Transfer}>
          <Step2TransferScene withAudio={hasNarrationAudio} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.step3Blocked}>
          <Step3BlockedScene withAudio={hasNarrationAudio} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.step4Redeem}>
          <Step4RedeemScene withAudio={hasNarrationAudio} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: 'from-right' })} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.verifySepolia}>
          <VerifySepoliaScene withAudio={hasNarrationAudio} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.insideToggle}>
          <InsideToggleScene withAudio={hasNarrationAudio} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.closing}>
          <ClosingScene withAudio={hasNarrationAudio} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Caption />
    </AbsoluteFill>
  );
};
