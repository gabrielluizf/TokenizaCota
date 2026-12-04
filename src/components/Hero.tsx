import { ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import { ActiveTab } from './Header';

interface HeroProps {
  onSelectTab: (tab: ActiveTab) => void;
}

export function Hero({ onSelectTab }: HeroProps) {
  return (
    <section className="border-b border-slate-200/80 bg-gradient-to-b from-white to-[#FAF8F5] py-8 sm:py-11">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900">
          <ShieldAlert className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
          <span>Cenário fictício, apenas demonstração. Não é recomendação de investimento.</span>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-petrol">
              O que é a minha cota, afinal?
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl lg:text-[2.65rem]">
              Sua cota não é um código misterioso. É um{' '}
              <span className="text-petrol">Recibo Vivo</span> no Livro Público.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
              Veja em menos de 3 minutos como uma cota <strong>nasce</strong> quando você investe,{' '}
              <strong>muda de mão</strong> quando é transferida e <strong>volta em reais</strong> no
              resgate — e confira registros reais na rede de teste Sepolia sem jargão técnico.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSelectTab('journey')}
                className="inline-flex items-center gap-2 rounded-xl bg-petrol px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-petrol-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-petrol focus-visible:ring-offset-2"
              >
                <span>Começar com a Marina</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('verify')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-ink transition hover:border-petrol hover:text-petrol focus:outline-none focus-visible:ring-2 focus-visible:ring-petrol focus-visible:ring-offset-2"
              >
                <Sparkles className="h-4 w-4 text-terracotta" aria-hidden="true" />
                <span>Abrir “Verifique sua cota” (Sepolia)</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-muted">
                Como funciona em 3 passos
              </p>
              <ol className="mt-3 space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-petrol-light font-mono text-xs font-bold text-petrol">
                    1
                  </span>
                  <span>
                    <strong className="text-ink">Nasce:</strong> você envia reais, vê câmbio e taxas na hora e recebe seu Recibo Vivo.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-petrol-light font-mono text-xs font-bold text-petrol">
                    2
                  </span>
                  <span>
                    <strong className="text-ink">Muda de mão (ou barra):</strong> o contrato checa quem pode receber antes de carimbar o Livro Público.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-terracotta-light font-mono text-xs font-bold text-terracotta">
                    3
                  </span>
                  <span>
                    <strong className="text-ink">É resgatada:</strong> o recibo é encerrado, o valor volta ao preço do dia e tudo fica conferível.
                  </span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
