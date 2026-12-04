import { ReactNode, useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionProps {
  title: string;
  subtitle?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

/**
 * Divulgacao progressiva: esconde detalhes secundarios ou tecnicos ate a pessoa pedir para ver.
 */
export function Accordion({
  title,
  subtitle,
  defaultOpen = false,
  children,
}: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const contentId = useId();

  return (
    <div className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] shadow-sm">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition hover:bg-[#EAE6DC]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C2924] rounded-2xl"
      >
        <div className="min-w-0">
          <p className="text-sm font-bold text-[#241F1B]">{title}</p>
          {subtitle && (
            <p className="mt-0.5 text-xs text-[#5C5852]">{subtitle}</p>
          )}
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#6E5232] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          id={contentId}
          className="border-t border-[#2C2924]/10 px-5 py-4 text-sm text-[#241F1B]"
        >
          {children}
        </div>
      )}
    </div>
  );
}
