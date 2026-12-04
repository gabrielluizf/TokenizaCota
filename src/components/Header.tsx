import { Eye, EyeOff, FileCheck2, Compass } from 'lucide-react';

export type ActiveTab = 'journey' | 'verify';

interface HeaderProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  insideMode: boolean;
  onToggleInsideMode: () => void;
}

export function Header({
  activeTab,
  onTabChange,
  insideMode,
  onToggleInsideMode,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#2C2924]/15 bg-[#F4F2ED]/95 backdrop-blur">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[#2C2924] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F2EFE7]"
      >
        Pular para o conteúdo principal
      </a>

      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2C2924] text-[#F2EFE7] shadow-sm">
            <FileCheck2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="font-display text-lg font-extrabold leading-none text-ink">
              Cota Viva
            </p>
            <p className="mt-0.5 text-xs font-medium text-muted">
              O Recibo Vivo no Livro Público · Desafio 05
            </p>
          </div>
        </div>

        <nav aria-label="Navegação principal" className="flex items-center gap-1 rounded-xl border border-[#2C2924]/15 bg-[#EAE6DC] p-1">
          <button
            type="button"
            onClick={() => onTabChange('journey')}
            aria-current={activeTab === 'journey' ? 'page' : undefined}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C2924] ${
              activeTab === 'journey'
                ? 'bg-[#2C2924] text-[#F2EFE7]'
                : 'text-[#241F1B] hover:bg-[#FAF8F3]'
            }`}
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Jornada da Marina</span>
          </button>
          <button
            type="button"
            onClick={() => onTabChange('verify')}
            aria-current={activeTab === 'verify' ? 'page' : undefined}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C2924] ${
              activeTab === 'verify'
                ? 'bg-[#2C2924] text-[#F2EFE7]'
                : 'text-[#241F1B] hover:bg-[#FAF8F3]'
            }`}
          >
            <FileCheck2 className="h-4 w-4" aria-hidden="true" />
            <span>Verifique sua cota</span>
          </button>
        </nav>

        <button
          type="button"
          role="switch"
          aria-checked={insideMode}
          onClick={onToggleInsideMode}
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C2924] ${
            insideMode
              ? 'border-[#8A6943] bg-[#8A6943] text-white shadow-sm'
              : 'border-[#2C2924]/25 bg-[#FAF8F3] text-ink hover:border-[#8A6943]'
          }`}
        >
          {insideMode ? (
            <Eye className="h-4 w-4" aria-hidden="true" />
          ) : (
            <EyeOff className="h-4 w-4 text-muted" aria-hidden="true" />
          )}
          <span>Ver por dentro: {insideMode ? 'Ligado' : 'Desligado'}</span>
        </button>
      </div>
    </header>
  );
}
