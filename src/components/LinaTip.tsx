export type LinaPose =
  | 'ola'
  | 'avatar'
  | 'cofrinho'
  | 'pensando'
  | 'alerta'
  | 'comemorando'
  | 'apontando'
  | 'checklist'
  | 'confiante'
  | 'explicando';

interface LinaTipProps {
  pose: LinaPose;
  title: string;
  message: string;
}

const POSE_MAP: Record<LinaPose, { src: string; alt: string }> = {
  ola: { src: '/lina/lina-ola.png', alt: 'Lina acenando com bom humor e sua caixinha de massinha' },
  avatar: { src: '/lina/lina-avatar.png', alt: 'Lina sorrindo de óculos laranja e macacão azul-petróleo' },
  cofrinho: { src: '/lina/lina-cofrinho.png', alt: 'Lina segurando um cofrinho rosa para ensinar sobre dinheiro' },
  pensando: { src: '/lina/lina-pensando.png', alt: 'Lina pensando com a mão no queixo' },
  alerta: { src: '/lina/lina-alerta.png', alt: 'Lina em expressão de atenção educativa' },
  comemorando: { src: '/lina/lina-comemorando.png', alt: 'Lina pulando e comemorando a conclusão da etapa' },
  apontando: { src: '/lina/lina-apontando.png', alt: 'Lina apontando para destacar um detalhe importante' },
  checklist: { src: '/lina/lina-checklist.png', alt: 'Lina conferindo uma prancheta com itens verificados' },
  confiante: { src: '/lina/lina-confiante.png', alt: 'Lina com braços cruzados e sua caixinha de massinha de modelar' },
  explicando: { src: '/lina/lina-explicando.png', alt: 'Lina de braços abertos explicando de forma simples' },
};

/**
 * Mascote oficial Lina (kit Hacklab Glina).
 * Regras oficiais: mantém proporções e cores originais; explica e ensina com leveza;
 * NUNCA recomenda investimento nem inventa regra.
 */
export function LinaTip({ pose, title, message }: LinaTipProps) {
  const asset = POSE_MAP[pose];

  return (
    <aside
      aria-label={`Explicação da Lina: ${title}`}
      className="flex items-center gap-3.5 rounded-2xl border border-[#A0805A]/35 bg-[#EAE6DC]/75 p-3.5"
    >
      <img
        src={asset.src}
        alt={asset.alt}
        width={68}
        height={68}
        loading="lazy"
        className="h-[68px] w-[68px] shrink-0 object-contain"
      />
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-[#6E5232]">{title}</p>
        <p className="mt-0.5 text-sm leading-snug text-ink">{message}</p>
      </div>
    </aside>
  );
}
