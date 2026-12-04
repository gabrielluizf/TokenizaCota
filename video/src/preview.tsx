import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Player, PlayerRef } from '@remotion/player';
import { CotaVivaPitch } from './scenes/CotaVivaPitch';
import { FPS, HEIGHT, SCENE_STARTS, TOTAL_DURATION_FRAMES, WIDTH } from './timing';

const formatTs = (frame: number) => {
  const sec = Math.floor(frame / FPS);
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
};

const JUMPS = [
  { label: `${formatTs(SCENE_STARTS.whatIs)} O que é`, frame: SCENE_STARTS.whatIs },
  { label: `${formatTs(SCENE_STARTS.benefits)} O que você ganha`, frame: SCENE_STARTS.benefits },
  { label: `${formatTs(SCENE_STARTS.step1Mint)} 1. Nasce`, frame: SCENE_STARTS.step1Mint },
  { label: `${formatTs(SCENE_STARTS.step2Transfer)} 2. Muda de mão`, frame: SCENE_STARTS.step2Transfer },
  { label: `${formatTs(SCENE_STARTS.step3Blocked)} 3. Regra barra`, frame: SCENE_STARTS.step3Blocked },
  { label: `${formatTs(SCENE_STARTS.step4Redeem)} 4. Resgate`, frame: SCENE_STARTS.step4Redeem },
  { label: `${formatTs(SCENE_STARTS.verifySepolia)} Verifique (Sepolia)`, frame: SCENE_STARTS.verifySepolia },
  { label: `${formatTs(SCENE_STARTS.closing)} Fechamento`, frame: SCENE_STARTS.closing },
];

export const PreviewApp: React.FC = () => {
  const playerRef = useRef<PlayerRef>(null);
  const [showSafeArea, setShowSafeArea] = useState(true);

  return (
    <div style={{ maxWidth: 1120, margin: '24px auto', padding: '0 20px', fontFamily: 'Inter, sans-serif' }}>
      <header
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          marginBottom: 16,
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: 22, color: '#241F1B' }}>
            Prévia Local — Cota Viva (Remotion Player)
          </h1>
          <p style={{ margin: '4px 0 0', fontSize: 14, color: '#5C5852' }}>
            Uso local antes do render final · Duração total: {(TOTAL_DURATION_FRAMES / FPS).toFixed(1)}s (máx. 165s)
          </p>
        </div>

        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 600 }}>
          <input
            type="checkbox"
            checked={showSafeArea}
            onChange={(e) => setShowSafeArea(e.target.checked)}
          />
          Mostrar guias de área segura (5% / 10% inferior)
        </label>
      </header>

      <div
        style={{
          position: 'relative',
          borderRadius: 16,
          overflow: 'hidden',
          border: '2px solid #2C2924',
          boxShadow: '0 16px 40px rgba(36, 31, 27, 0.14)',
        }}
      >
        <Player
          ref={playerRef}
          component={CotaVivaPitch}
          inputProps={{ hasNarrationAudio: true }}
          durationInFrames={TOTAL_DURATION_FRAMES}
          compositionWidth={WIDTH}
          compositionHeight={HEIGHT}
          fps={FPS}
          controls
          style={{ width: '100%', aspectRatio: '16 / 9' }}
        />

        {showSafeArea && (
          <div
            style={{
              position: 'absolute',
              top: '5%',
              left: '5%',
              right: '5%',
              bottom: '10%',
              pointerEvents: 'none',
              border: '2px dashed rgba(138, 105, 67, 0.75)',
              boxSizing: 'border-box',
            }}
          />
        )}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
        {JUMPS.map((j) => (
          <button
            key={j.label}
            type="button"
            onClick={() => playerRef.current?.seekTo(j.frame)}
            style={{
              padding: '8px 14px',
              borderRadius: 10,
              border: '1px solid #C8C1B4',
              background: '#FAF8F3',
              color: '#241F1B',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {j.label}
          </button>
        ))}
      </div>
    </div>
  );
};

createRoot(document.getElementById('preview-root')!).render(<PreviewApp />);
