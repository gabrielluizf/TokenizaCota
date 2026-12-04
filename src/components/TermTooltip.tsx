import { ReactNode, useEffect, useId, useRef, useState } from 'react';
import { HelpCircle, X } from 'lucide-react';
import { GLOSSARY_TERMS } from '../domain/mockData';

interface TermTooltipProps {
  termKey: keyof typeof GLOSSARY_TERMS;
  children?: ReactNode;
}

/**
 * Glossario inline discreto: explica termos tecnicos no primeiro uso em 1 frase simples.
 */
export function TermTooltip({ termKey, children }: TermTooltipProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);
  const popoverId = useId();
  const entry = GLOSSARY_TERMS[termKey];

  useEffect(() => {
    if (!open) return;

    function handleOutsideClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  if (!entry) {
    return <span>{children}</span>;
  }

  return (
    <span ref={containerRef} className="relative inline-block align-baseline">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={popoverId}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 rounded px-0.5 font-semibold text-[#6E5232] underline decoration-[#8A6943] decoration-dotted underline-offset-4 transition hover:bg-[#EAE6DC]/80 hover:text-[#241F1B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C2924]"
      >
        <span>{children ?? entry.term}</span>
        <HelpCircle className="inline h-3.5 w-3.5 shrink-0 text-[#8A6943]" aria-hidden="true" />
      </button>

      {open && (
        <span
          id={popoverId}
          role="note"
          className="absolute left-0 top-full z-50 mt-2 block w-72 max-w-[85vw] rounded-xl border border-[#2C2924]/20 bg-[#FAF8F3] p-3.5 text-left text-xs leading-relaxed text-[#241F1B] shadow-lg sm:w-80"
        >
          <span className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <img
                src="/lina/lina-avatar.png"
                alt=""
                width={24}
                height={24}
                className="h-6 w-6 shrink-0 object-contain"
              />
              <strong className="font-display text-xs font-extrabold uppercase tracking-wider text-[#6E5232]">
                Lina traduz · {entry.term}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={`Fechar explicação de ${entry.term}`}
              className="rounded p-0.5 text-[#5C5852] hover:bg-[#EAE6DC] hover:text-[#241F1B]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </span>
          <span className="mt-1.5 block text-[13px] font-normal text-[#241F1B]">
            {entry.explanation}
          </span>
        </span>
      )}
    </span>
  );
}
