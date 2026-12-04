import { ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import { ActiveTab } from './Header';

interface HeroProps {
  onSelectTab: (tab: ActiveTab) => void;
}

export function Hero({ onSelectTab }: HeroProps) {
  return (
    <section className="border-b border-[#2C2924]/15 bg-gradient-to-b from-[#FAF8F3] to-[#F4F2ED] py-8 sm:py-11">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#836323]/40 bg-[#F7F1E1] px-3 py-1 text-xs font-semibold text-[#5E4514]">
          <ShieldAlert className="h-3.5 w-3.5 text-[#836323]" aria-hidden="true" />
          <span>Cenário fictício, apenas demonstração. Não é recomendação de investimento.</span>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#8A6943]">
              O que é a minha cota, afinal?
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl lg:text-[2.65rem]">
              Sua cota não é um código misterioso. É um{' '}
              <span className="text-[#8A6943]">Recibo Vivo</span> no Livro Público.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#47423B] sm:text-lg">
              Veja em menos de 3 minutos como uma cota <strong>nasce</strong> quando você investe,{' '}
              <strong>muda de mão</strong> quando é transferida e <strong>volta em reais</strong> no
              resgate — e confira registros reais na rede de teste Sepolia sem jargão técnico.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSelectTab('journey')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#2C2924] px-5 py-3 text-sm font-bold text-[#F2EFE7] shadow-sm transition hover:bg-[#1D1A17] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C2924] focus-visible:ring-offset-2"
              >
                <span>Começar com a Marina</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('verify')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#A0805A] bg-[#FAF8F3] px-5 py-3 text-sm font-bold text-ink transition hover:bg-[#EAE6DC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C2924] focus-visible:ring-offset-2"
              >
                <Sparkles className="h-4 w-4 text-[#8A6943]" aria-hidden="true" />
                <span>Abrir “Verifique sua cota” (Sepolia)</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-muted">
                Como funciona em 3 passos
              </p>
              <ol className="mt-3 space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAE6DC] font-mono text-xs font-bold text-[#2C2924]">
                    1
                  </span>
                  <span>
                    <strong className="text-ink">Nasce:</strong> você envia reais, vê câmbio e taxas na hora e recebe seu Recibo Vivo.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAE6DC] font-mono text-xs font-bold text-[#2C2924]">
                    2
                  </span>
                  <span>
                    <strong className="text-ink">Muda de mão (ou barra):</strong> o contrato checa quem pode receber antes de carimbar o Livro Público.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F3ECE2] font-mono text-xs font-bold text-[#8A6943]">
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
