import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Player, PlayerRef } from '@remotion/player';
import { CotaVivaPitch } from './scenes/CotaVivaPitch';
import { FPS, HEIGHT, SCENE_STARTS, TOTAL_DURATION_FRAMES, WIDTH } from './timing';

const JUMPS = [
  { label: '0:00 Gancho', frame: SCENE_STARTS.hook },
  { label: '0:10 Problema', frame: SCENE_STARTS.problem },
  { label: '0:25 Nasce', frame: SCENE_STARTS.step1Mint },
  { label: '0:55 Transfere', frame: SCENE_STARTS.step2Transfer },
  { label: '1:17 Barra', frame: SCENE_STARTS.step3Blocked },
  { label: '1:37 Resgate', frame: SCENE_STARTS.step4Redeem },
  { label: '1:55 Sepolia', frame: SCENE_STARTS.verifySepolia },
  { label: '2:15 Ver por dentro', frame: SCENE_STARTS.insideToggle },
  { label: '2:30 Fechamento', frame: SCENE_STARTS.closing },
];

export const PreviewApp: React.FC = () => {
  const playerRef = useRef<PlayerRef>(null);
  const [showSafeArea, setShowSafeArea] = useState(true);

  return (
    <div style={{ maxWidth: 1120, margin: '24px auto', padding: '0 20px' }}>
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
          <h1 style={{ margin: 0, fontSize: 22 }}>Prévia Local — Cota Viva (Remotion Player)</h1>
          <p style={{ margin: '4px 0 0', fontSize: 14, color: '#475569' }}>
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
          border: '2px solid #CBD5E1',
          boxShadow: '0 16px 40px rgba(15, 23, 42, 0.12)',
        }}
      >
        <Player
          ref={playerRef}
          component={CotaVivaPitch}
          inputProps={{ hasNarrationAudio: false }}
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
              border: '2px dashed rgba(200, 90, 23, 0.75)',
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
              border: '1px solid #CBD5E1',
              background: '#FFFFFF',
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
