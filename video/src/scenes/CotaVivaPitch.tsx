import React from 'react';
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { AUDIO_TIMELINE } from '../audioTimeline';
import { FPS, SCENE_DURATIONS, TRANSITION_FRAMES } from '../timing';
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

const secToFrame = (sec: number) => Math.round(sec * FPS);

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
      style={{ width: 76, height: 76, objectFit: 'contain', flexShrink: 0 }}
    />
    <div style={{ fontSize: 22, lineHeight: 1.32, fontWeight: 700, color: THEME.colors.ink }}>
      {text}
    </div>
  </div>
);

/**
 * Cena 1: O que e cota tokenizada (analogia do imovel dividido -> recibo digital)
 */
const WhatIsScene: React.FC<{ withAudio: boolean }> = ({ withAudio }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = AUDIO_TIMELINE.whatIs.cues;
  const f1 = secToFrame(cues[1].startSec); // ~140f: analogia fatia
  const f2 = secToFrame(cues[2].startSec); // ~325f: recibo digital em cartorio publico

  const cardPop = spring({ frame: Math.max(0, frame - f1), fps, config: { damping: 16, stiffness: 150 } });
  const receiptPop = spring({ frame: Math.max(0, frame - f2), fps, config: { damping: 16, stiffness: 150 } });

  return (
    <Scene stepLabel="1 · O que é a minha cota?">
      {withAudio && (
        <AudioTrack narrationPath={AUDIO_TIMELINE.whatIs.audioFile} durationFrames={SCENE_DURATIONS.whatIs} />
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '0.82fr 1.18fr',
          gap: 36,
          height: '100%',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <Sequence from={0} durationInFrames={f1} layout="none">
            <Callout
              eyebrow="O que é a minha cota, afinal?"
              headline="Calma: é muito mais simples do que parece."
              keyValue="Sem códigos difíceis"
              accent="terracotta"
            />
          </Sequence>

          <Sequence from={f1} durationInFrames={f2 - f1} layout="none">
            <Callout
              eyebrow="Analogia do dia a dia"
              headline="Um bem comprado em grupo, dividido em fatias iguais."
              keyValue="Cada fatia = 1 Cota"
              accent="petrol"
            />
          </Sequence>

          <Sequence from={f2} durationInFrames={SCENE_DURATIONS.whatIs - f2} layout="none">
            <Callout
              eyebrow="O que significa tokenizada"
              headline="Sua fatia vira um recibo digital em um cartório público."
              keyValue="Recibo Vivo · Conferível"
              accent="emerald"
            />
          </Sequence>

          <LinaNote
            pose="lina-ola"
            text="Você confere o que é seu na hora, sem depender da palavra de ninguém."
          />
        </div>

        <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {frame < f1 ? (
            <div style={{ width: '100%', height: '100%' }}>
              <SpotlightStage
                imageSrc="screens/01-landing-hero.png"
                withSfx={false}
                focusSteps={[
                  {
                    fromFrame: 0,
                    toFrame: f1,
                    zoom: 1.24,
                    originX: 36,
                    originY: 32,
                    box: { x: 22.5, y: 14, w: 30, h: 36 },
                    badge: 'Em 5 segundos',
                    label: 'O que é a minha cota?',
                  },
                ]}
              />
            </div>
          ) : (
            <div
              style={{
                width: '100%',
                backgroundColor: THEME.colors.surface,
                border: `2px solid ${THEME.colors.border}`,
                borderRadius: 24,
                padding: 36,
                boxShadow: '0 20px 50px rgba(36, 31, 27, 0.12)',
                display: 'flex',
                flexDirection: 'column',
                gap: 28,
              }}
            >
              {/* Parte 1: 4 fatias iguais */}
              <div style={{ opacity: cardPop, transform: `translateY(${(1 - cardPop) * 18}px)` }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: THEME.colors.terracotta, textTransform: 'uppercase', letterSpacing: 1 }}>
                  Exemplo · Imóvel dividido entre 4 pessoas
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginTop: 14 }}>
                  {['Sua cota (25%)', 'Pessoa 2 (25%)', 'Pessoa 3 (25%)', 'Pessoa 4 (25%)'].map((label, idx) => (
                    <div
                      key={label}
                      style={{
                        borderRadius: 16,
                        padding: '22px 14px',
                        textAlign: 'center',
                        fontSize: 22,
                        fontWeight: 800,
                        backgroundColor: idx === 0 ? THEME.colors.emeraldBg : THEME.colors.sand,
                        border: idx === 0 ? `3px solid ${THEME.colors.emerald}` : `2px solid ${THEME.colors.border}`,
                        color: idx === 0 ? THEME.colors.emerald : THEME.colors.ink,
                      }}
                    >
                      {label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Parte 2: transformacao em Recibo Vivo */}
              {frame >= f2 && (
                <div
                  style={{
                    opacity: receiptPop,
                    transform: `scale(${0.94 + receiptPop * 0.06})`,
                    backgroundColor: THEME.colors.charcoal,
                    color: THEME.colors.buttonText,
                    borderRadius: 20,
                    padding: '26px 30px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 20,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 18, color: '#D4B996', fontWeight: 700, textTransform: 'uppercase' }}>
                      Cota Tokenizada = Recibo Digital Numerado
                    </div>
                    <div style={{ fontSize: 30, fontWeight: 800, marginTop: 6 }}>
                      Recibo Vivo #0001 · Cartório Público
                    </div>
                    <div style={{ fontSize: 20, color: '#D7D1C5', marginTop: 4 }}>
                      Qualquer movimentação adiciona uma nova linha permanente.
                    </div>
                  </div>
                  <div
                    style={{
                      backgroundColor: THEME.colors.emeraldBg,
                      color: THEME.colors.emerald,
                      border: `3px solid ${THEME.colors.emerald}`,
                      borderRadius: 14,
                      padding: '10px 20px',
                      fontFamily: THEME.fonts.mono,
                      fontSize: 24,
                      fontWeight: 800,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    CONFERÍVEL
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Scene>
  );
};

/**
 * Cena 2: O que voce ganha (1 cartao por vez acompanhando a fala)
 */
const BenefitsScene: React.FC<{ withAudio: boolean }> = ({ withAudio }) => {
  const frame = useCurrentFrame();
  const cues = AUDIO_TIMELINE.benefits.cues;
  const fCard1 = secToFrame(cues[1].startSec);
  const fCard2 = secToFrame(cues[2].startSec);

  const cards = [
    {
      num: '1',
      title: 'Você mesmo confere o que tem',
      desc: 'Não depende só da palavra de um app: saldo e histórico ficam abertos para consulta.',
      accent: THEME.colors.emerald,
      bg: THEME.colors.emeraldBg,
      fromFrame: fCard1,
    },
    {
      num: '2',
      title: 'Regras automáticas protegem antes',
      desc: 'Se quem for receber tiver pendência de cadastro, o sistema barra antes de mover valor.',
      accent: THEME.colors.charcoal,
      bg: THEME.colors.sand,
      fromFrame: fCard1 + 35,
    },
    {
      num: '3',
      title: 'Sem promessa de lucro garantido',
      desc: 'Transparência mostra quantas cotas são suas, mas o preço sobe e cai como qualquer ativo.',
      accent: THEME.colors.amber,
      bg: THEME.colors.amberBg,
      fromFrame: fCard2,
    },
  ];

  return (
    <Scene stepLabel="2 · O que você ganha">
      {withAudio && (
        <AudioTrack narrationPath={AUDIO_TIMELINE.benefits.audioFile} durationFrames={SCENE_DURATIONS.benefits} />
      )}

      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', gap: 36 }}>
        <Callout
          eyebrow="Benefícios reais para quem nunca investiu"
          headline="E o que muda na prática para você?"
          accent="terracotta"
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
          {cards.map((c) => {
            const visible = interpolate(frame, [c.fromFrame, c.fromFrame + 16], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <div
                key={c.num}
                style={{
                  opacity: Math.max(0.18, visible),
                  transform: `translateY(${(1 - visible) * 18}px)`,
                  backgroundColor: THEME.colors.surface,
                  border: `2px solid ${visible > 0.5 ? c.accent : THEME.colors.border}`,
                  borderRadius: 22,
                  padding: 32,
                  boxShadow: '0 14px 36px rgba(36, 31, 27, 0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    backgroundColor: c.bg,
                    color: c.accent,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: THEME.fonts.mono,
                    fontSize: 24,
                    fontWeight: 800,
                  }}
                >
                  {c.num}
                </div>
                <div style={{ fontFamily: THEME.fonts.display, fontSize: 30, fontWeight: 800, color: THEME.colors.ink, lineHeight: 1.2 }}>
                  {c.title}
                </div>
                <div style={{ fontSize: 22, lineHeight: 1.4, color: THEME.colors.muted }}>
                  {c.desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Scene>
  );
};

/**
 * Cena 3: Passo 1 - Nasce
 */
const Step1MintScene: React.FC<{ withAudio: boolean }> = ({ withAudio }) => {
  const cues = AUDIO_TIMELINE.step1Mint.cues;
  const splitInput = secToFrame(cues[1].startSec); // ~120f
  const splitMinted = secToFrame(cues[2].startSec); // ~350f

  return (
    <Scene stepLabel="3 · Exemplo na prática: Nasce">
      {withAudio && (
        <AudioTrack narrationPath={AUDIO_TIMELINE.step1Mint.audioFile} durationFrames={SCENE_DURATIONS.step1Mint} />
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
          <Sequence from={0} durationInFrames={splitMinted} layout="none">
            <Callout
              eyebrow="Passo 1 · Nasce"
              headline="Marina simula R$ 5.000 e vê as taxas antes."
              keyValue="Taxas: -R$ 84,00"
              accent="petrol"
            />
            <LinaNote
              pose="lina-cofrinho"
              text="Cada US$ 10 líquidos viram 1 cota numerada no recibo."
            />
          </Sequence>
          <Sequence from={splitMinted} durationInFrames={SCENE_DURATIONS.step1Mint - splitMinted} layout="none">
            <Callout
              eyebrow="Líquido: US$ 983,20"
              headline="Nascem e ficam carimbadas no Recibo:"
              keyValue="98,320000 cotas"
              accent="emerald"
            />
            <div style={{ marginTop: 6 }}>
              <Stamp label="EMITIDA" popAtFrame={16} />
            </div>
          </Sequence>
        </div>

        <div style={{ height: '100%' }}>
          <Sequence from={0} durationInFrames={splitMinted} layout="none">
            <SpotlightStage
              imageSrc="screens/03-step1-preview.png"
              withSfx={withAudio}
              focusSteps={[
                {
                  fromFrame: 0,
                  toFrame: splitInput,
                  zoom: 1.2,
                  originX: 35,
                  originY: 44,
                  box: { x: 21, y: 38.5, w: 26.5, h: 8 },
                  badge: '① Valor fictício',
                  label: 'R$ 5.000,00 sem cadastro',
                },
                {
                  fromFrame: splitInput,
                  toFrame: splitMinted,
                  zoom: 1.28,
                  originX: 35,
                  originY: 56,
                  box: { x: 21, y: 47, w: 26.5, h: 10.5 },
                  badge: '② Transparência',
                  label: 'Taxas (-R$ 84) -> 98,32 cotas',
                  clickAt: { x: 34, y: 66.5, offsetFrames: 110 },
                },
              ]}
            />
          </Sequence>

          <Sequence from={splitMinted} durationInFrames={SCENE_DURATIONS.step1Mint - splitMinted} layout="none">
            <SpotlightStage
              imageSrc="screens/04-step2-minted-transfer.png"
              withSfx={withAudio}
              focusSteps={[
                {
                  fromFrame: 0,
                  toFrame: SCENE_DURATIONS.step1Mint - splitMinted,
                  zoom: 1.28,
                  originX: 65,
                  originY: 38,
                  box: { x: 50, y: 26, w: 29.5, h: 23 },
                  badge: '③ Recibo EMITIDA',
                  label: '98,320000 cotas gravadas',
                  stampSfxOffsetFrames: 10,
                },
              ]}
            />
          </Sequence>
        </div>
      </div>
    </Scene>
  );
};

/**
 * Cena 4: Passo 2 - Muda de mao
 */
const Step2TransferScene: React.FC<{ withAudio: boolean }> = ({ withAudio }) => {
  const cues = AUDIO_TIMELINE.step2Transfer.cues;
  const fSend = secToFrame(cues[1].startSec); // ~88f
  const fUpdated = secToFrame(cues[2].startSec); // ~231f

  return (
    <Scene stepLabel="4 · Muda de mão (Transferência)">
      {withAudio && (
        <AudioTrack narrationPath={AUDIO_TIMELINE.step2Transfer.audioFile} durationFrames={SCENE_DURATIONS.step2Transfer} />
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
            <Stamp label="TRANSFERIDA" popAtFrame={fUpdated + 8} />
          </div>
          <LinaNote
            pose="lina-apontando"
            text="Ninguém rasga o recibo antigo: o sistema apenas adiciona uma nova linha."
          />
        </div>

        <div style={{ height: '100%' }}>
          <Sequence from={0} durationInFrames={fUpdated} layout="none">
            <SpotlightStage
              imageSrc="screens/04-step2-minted-transfer.png"
              withSfx={withAudio}
              focusSteps={[
                {
                  fromFrame: 0,
                  toFrame: fSend,
                  zoom: 1.22,
                  originX: 35,
                  originY: 42,
                  box: { x: 21, y: 36, w: 27.5, h: 12 },
                  badge: '① Aprovado',
                  label: 'Lucas tem cadastro verificado',
                },
                {
                  fromFrame: fSend,
                  toFrame: fUpdated,
                  zoom: 1.26,
                  originX: 35,
                  originY: 54,
                  box: { x: 21, y: 42, w: 27.5, h: 21 },
                  badge: '② Envio de 30 cotas',
                  label: 'Transferir para Lucas',
                  clickAt: { x: 35, y: 60, offsetFrames: 65 },
                },
              ]}
            />
          </Sequence>

          <Sequence from={fUpdated} durationInFrames={SCENE_DURATIONS.step2Transfer - fUpdated} layout="none">
            <SpotlightStage
              imageSrc="screens/05-step3-ready-block.png"
              withSfx={withAudio}
              focusSteps={[
                {
                  fromFrame: 0,
                  toFrame: SCENE_DURATIONS.step2Transfer - fUpdated,
                  zoom: 1.26,
                  originX: 65,
                  originY: 50,
                  box: { x: 50, y: 26, w: 29.5, h: 49 },
                  badge: '③ Saldo atualizado',
                  label: 'Carimbo TRANSFERIDA · 68,320000',
                  stampSfxOffsetFrames: 8,
                },
              ]}
            />
          </Sequence>
        </div>
      </div>
    </Scene>
  );
};

/**
 * Cena 5: Regra que barra (Carlos)
 */
const Step3BlockedScene: React.FC<{ withAudio: boolean }> = ({ withAudio }) => {
  const cues = AUDIO_TIMELINE.step3Blocked.cues;
  const fBlocked = secToFrame(cues[1].startSec); // ~156f

  return (
    <Scene stepLabel="5 · Segurança: Regra que barra">
      {withAudio && (
        <AudioTrack narrationPath={AUDIO_TIMELINE.step3Blocked.audioFile} durationFrames={SCENE_DURATIONS.step3Blocked} />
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
            eyebrow="Proteção no contrato"
            headline="Carlos tem cadastro pendente. A regra barra antes."
            keyValue="0 cotas movidas"
            accent="red"
          />
          <div>
            <Stamp label="BARRADA" popAtFrame={fBlocked + 6} />
          </div>
          <LinaNote
            pose="lina-alerta"
            text="Explica o motivo na tela em português simples, protegendo quem envia."
          />
        </div>

        <div style={{ height: '100%' }}>
          <Sequence from={0} durationInFrames={fBlocked} layout="none">
            <SpotlightStage
              imageSrc="screens/05-step3-ready-block.png"
              withSfx={withAudio}
              focusSteps={[
                {
                  fromFrame: 0,
                  toFrame: fBlocked,
                  zoom: 1.26,
                  originX: 35,
                  originY: 50,
                  box: { x: 21, y: 41, w: 27.5, h: 17 },
                  badge: '① Teste de bloqueio',
                  label: 'Carlos sem cadastro -> Testar',
                  clickAt: { x: 35, y: 55, offsetFrames: 95 },
                },
              ]}
            />
          </Sequence>

          <Sequence from={fBlocked} durationInFrames={SCENE_DURATIONS.step3Blocked - fBlocked} layout="none">
            <SpotlightStage
              imageSrc="screens/06-step3-blocked.png"
              withSfx={withAudio}
              focusSteps={[
                {
                  fromFrame: 0,
                  toFrame: SCENE_DURATIONS.step3Blocked - fBlocked,
                  zoom: 1.26,
                  originX: 48,
                  originY: 42,
                  box: { x: 21, y: 39.5, w: 27.5, h: 10 },
                  badge: '② Explicação clara',
                  label: 'Barrada sem mover saldo (68,32 intacto)',
                  stampSfxOffsetFrames: 6,
                },
              ]}
            />
          </Sequence>
        </div>
      </div>
    </Scene>
  );
};

/**
 * Cena 6: Passo 3 - Resgate
 */
const Step4RedeemScene: React.FC<{ withAudio: boolean }> = ({ withAudio }) => {
  const cues = AUDIO_TIMELINE.step4Redeem.cues;
  const fDown = secToFrame(cues[2].startSec); // ~213f

  return (
    <Scene stepLabel="6 · É resgatada (Volta em reais)">
      {withAudio && (
        <AudioTrack narrationPath={AUDIO_TIMELINE.step4Redeem.audioFile} durationFrames={SCENE_DURATIONS.step4Redeem} />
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
            eyebrow="Passo 3 · Oscilação e Resgate"
            headline="Se a cota cair a US$ 9,20, o líquido volta em reais."
            keyValue="68,32 → R$ 3.127,70"
            accent="terracotta"
          />
          <div>
            <Stamp label="RESGATADA" popAtFrame={fDown + 20} />
          </div>
          <LinaNote
            pose="lina-comemorando"
            text="Histórico 100% fechado no Livro Público — e sem promessa de retorno."
          />
        </div>

        <div style={{ height: '100%' }}>
          <SpotlightStage
            imageSrc="screens/07-step4-redeemed.png"
            withSfx={withAudio}
            focusSteps={[
              {
                fromFrame: 0,
                toFrame: fDown,
                zoom: 1.24,
                originX: 35,
                originY: 46,
                box: { x: 21, y: 38.5, w: 27.5, h: 18.5 },
                badge: '① Preço do dia',
                label: 'Pode subir ou cair (US$ 9,20 -> R$ 3.127,70)',
                clickAt: { x: 43, y: 42, offsetFrames: 110 },
              },
              {
                fromFrame: fDown,
                toFrame: SCENE_DURATIONS.step4Redeem,
                zoom: 1.26,
                originX: 65,
                originY: 38,
                box: { x: 50, y: 26, w: 29.5, h: 23 },
                badge: '② Encerrada',
                label: 'Carimbo RESGATADA · 0,000000',
                stampSfxOffsetFrames: 20,
              },
            ]}
          />
        </div>
      </div>
    </Scene>
  );
};

/**
 * Cena 7: Verifique sua cota (Sepolia ao vivo + erro RPC != saldo zero)
 */
const VerifySepoliaScene: React.FC<{ withAudio: boolean }> = ({ withAudio }) => {
  const cues = AUDIO_TIMELINE.verifySepolia.cues;
  const fPreset = secToFrame(cues[1].startSec); // ~145f
  const fError = secToFrame(cues[2].startSec) + 75; // mostra timeline primeiro, depois erro RPC

  return (
    <Scene stepLabel='7 · "Verifique sua cota" (Sepolia real)'>
      {withAudio && (
        <AudioTrack narrationPath={AUDIO_TIMELINE.verifySepolia.audioFile} durationFrames={SCENE_DURATIONS.verifySepolia} />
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
          <Sequence from={0} durationInFrames={fError} layout="none">
            <Callout
              eyebrow="Sem login e sem MetaMask"
              headline="Carteiras prontas leem ao vivo a rede Sepolia."
              keyValue="1 clique + Etherscan"
              accent="emerald"
            />
          </Sequence>
          <Sequence from={fError} durationInFrames={SCENE_DURATIONS.verifySepolia - fError} layout="none">
            <Callout
              eyebrow="Tratamento de falhas"
              headline="Erro de rede nunca engana como saldo zero."
              keyValue="ERRO RPC ≠ 0,000000"
              accent="red"
            />
          </Sequence>
          <LinaNote
            pose="lina-checklist"
            text="Conferência transparente em português simples com link para a prova original."
          />
        </div>

        <div style={{ height: '100%' }}>
          <Sequence from={0} durationInFrames={fError} layout="none">
            <SpotlightStage
              imageSrc="screens/08-sepolia-live.png"
              withSfx={withAudio}
              focusSteps={[
                {
                  fromFrame: 0,
                  toFrame: fPreset,
                  zoom: 1.18,
                  originX: 48,
                  originY: 32,
                  box: { x: 20.5, y: 25, w: 58, h: 11 },
                  badge: '① 1 clique',
                  label: '4 cenários prontos na Sepolia',
                  clickAt: { x: 28, y: 31, offsetFrames: 60 },
                },
                {
                  fromFrame: fPreset,
                  toFrame: fError,
                  zoom: 1.22,
                  originX: 62,
                  originY: 66,
                  box: { x: 45, y: 51, w: 34, h: 37 },
                  badge: '② Português simples',
                  label: 'Eventos traduzidos + link Etherscan',
                },
              ]}
            />
          </Sequence>

          <Sequence from={fError} durationInFrames={SCENE_DURATIONS.verifySepolia - fError} layout="none">
            <SpotlightStage
              imageSrc="screens/09-rpc-error.png"
              withSfx={withAudio}
              focusSteps={[
                {
                  fromFrame: 0,
                  toFrame: SCENE_DURATIONS.verifySepolia - fError,
                  zoom: 1.16,
                  originX: 50,
                  originY: 50,
                  box: { x: 20.5, y: 44, w: 58.5, h: 19 },
                  badge: '③ Erro separado de zero',
                  label: 'Alerta claro quando RPC falha',
                },
              ]}
            />
          </Sequence>
        </div>
      </div>
    </Scene>
  );
};

/**
 * Cena 8: Fronteira da blockchain + Aviso obrigatorio + Links finais
 */
const ClosingScene: React.FC<{ withAudio: boolean }> = ({ withAudio }) => {
  const cues = AUDIO_TIMELINE.closing.cues;
  const fNotice = secToFrame(cues[1].startSec); // ~192f

  return (
    <Scene stepLabel="8 · Transparência & Acesso">
      {withAudio && (
        <AudioTrack narrationPath={AUDIO_TIMELINE.closing.audioFile} durationFrames={SCENE_DURATIONS.closing} />
      )}

      <Sequence from={0} durationInFrames={fNotice} layout="none">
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
            keyValue="Sem promessa de lucro"
            accent="petrol"
          />
          <div style={{ height: '100%' }}>
            <SpotlightStage
              imageSrc="screens/10-boundary-open.png"
              withSfx={false}
              focusSteps={[
                {
                  fromFrame: 0,
                  toFrame: fNotice,
                  zoom: 1.15,
                  originX: 50,
                  originY: 66,
                  box: { x: 20.5, y: 56, w: 58.5, h: 24 },
                  badge: 'Comprova vs. Fica fora',
                  label: 'Educação sem exagero',
                },
              ]}
            />
          </div>
        </div>
      </Sequence>

      <Sequence from={fNotice} durationInFrames={SCENE_DURATIONS.closing - fNotice} layout="none">
        <div
          style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            gap: 24,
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

          <div
            style={{
              backgroundColor: THEME.colors.amberBg,
              border: '2px solid rgba(131, 99, 35, 0.5)',
              color: '#5E4514',
              padding: '14px 30px',
              borderRadius: 14,
              fontSize: 25,
              fontWeight: 700,
            }}
          >
            Cenário fictício, apenas demonstração. Não é recomendação de investimento.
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
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.whatIs}>
          <WhatIsScene withAudio={hasNarrationAudio} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={tr} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.benefits}>
          <BenefitsScene withAudio={hasNarrationAudio} />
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

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.closing}>
          <ClosingScene withAudio={hasNarrationAudio} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Caption />
    </AbsoluteFill>
  );
};
