export type LinaPose = 'ola' | 'explicando' | 'alerta' | 'comemorando';

interface LinaTipProps {
  pose: LinaPose;
  title: string;
  message: string;
}

const POSE_MAP: Record<LinaPose, { src: string; alt: string }> = {
  ola: { src: '/lina/lina-ola.png', alt: 'Lina acenando para dar boas-vindas' },
  explicando: { src: '/lina/lina-explicando.png', alt: 'Lina explicando como a cota funciona' },
  alerta: { src: '/lina/lina-alerta.png', alt: 'Lina em sinal de alerta educativo' },
  comemorando: { src: '/lina/lina-comemorando.png', alt: 'Lina comemorando a conclusão da etapa' },
};

/**
 * Mascote oficial Lina (kit Hacklab Glina).
 * Regras oficiais: explica e ensina em linguagem simples; NUNCA recomenda investimento nem inventa regra.
 */
export function LinaTip({ pose, title, message }: LinaTipProps) {
  const asset = POSE_MAP[pose];

  return (
    <aside
      aria-label="Explicação da Lina"
      className="flex items-center gap-3.5 rounded-2xl border border-[#A0805A]/35 bg-[#EAE6DC]/70 p-3.5"
    >
      <img
        src={asset.src}
        alt={asset.alt}
        width={64}
        height={64}
        loading="lazy"
        className="h-16 w-16 shrink-0 object-contain"
      />
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-[#6E5232]">{title}</p>
        <p className="mt-0.5 text-sm leading-snug text-ink">{message}</p>
      </div>
    </aside>
  );
}
