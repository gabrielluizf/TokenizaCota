import { ArrowRight, CheckCircle2, FileCheck2, PieChart, ShieldAlert, ShieldCheck } from 'lucide-react';
import { ActiveTab } from './Header';
import { TermTooltip } from './TermTooltip';
import { Accordion } from './Accordion';
import { BlockchainBoundaryCard } from './BlockchainBoundaryCard';
import { LinaTip } from './LinaTip';

interface HeroProps {
  onSelectTab: (tab: ActiveTab) => void;
}

export function Hero({ onSelectTab }: HeroProps) {
  return (
    <div className="bg-[#F4F2ED]">
      {/* Acima da dobra: 1 mensagem principal + definicao em 2 frases + 1 CTA */}
      <section className="border-b border-[#2C2924]/15 bg-gradient-to-b from-[#FAF8F3] to-[#F4F2ED] py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#836323]/40 bg-[#F7F1E1] px-3 py-1 text-xs font-semibold text-[#5E4514]">
            <ShieldAlert className="h-3.5 w-3.5 text-[#836323]" aria-hidden="true" />
            <span>Cenário fictício, apenas demonstração · Não é recomendação de investimento</span>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#6E5232]">
                O que é a minha cota, afinal?
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
                Sua cota é a sua fatia do investimento — com um{' '}
                <span className="text-[#8A6943]">recibo digital</span> que você mesmo confere.
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3B3630] sm:text-lg">
                <TermTooltip termKey="cota">Cota</TermTooltip> é a sua fatia de um investimento
                dividido entre várias pessoas — como um pedaço igual de um imóvel comprado em grupo.{' '}
                <TermTooltip termKey="cota-tokenizada">Cota tokenizada</TermTooltip> é essa mesma
                fatia registrada como um recibo digital numerado em um{' '}
                <TermTooltip termKey="blockchain">cartório público na internet</TermTooltip>, onde
                você confere o que é seu sem depender de ninguém.
              </p>

              <div className="mt-5">
            <LinaTip
              pose="pensando"
              title="Lina e Glina explicam"
              message="Na dúvida se o preço só sobe? Não! Por isso mostramos a Marina até quando a cota cai."
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectTab('journey')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2C2924] px-6 py-3.5 text-sm font-bold text-[#F2EFE7] shadow-sm transition hover:bg-[#1D1A17] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C2924] focus-visible:ring-offset-2 sm:text-base"
                >
                  <span>Simular na prática com a Marina</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Analogia visual simples + apresentacao oficial da Lina */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-6 shadow-sm">
                <div className="mb-4 flex items-center gap-3 rounded-xl border border-[#8A6943]/25 bg-[#F4F2ED] p-3">
                  <img
                    src="/lina/lina-ola.png"
                    alt="Lina acenando com sua caixinha de massinha de modelar"
                    width={60}
                    height={60}
                    className="h-[60px] w-[60px] shrink-0 object-contain"
                  />
                  <p className="text-xs leading-snug text-[#3B3630]">
                    <strong className="block font-display text-xs font-extrabold text-[#6E5232]">
                      Oi! Eu sou a Lina
                    </strong>
                    Com a Glina na minha caixinha de massinha, te mostro sua cota sem jargão.
                  </p>
                </div>

                <p className="text-xs font-bold uppercase tracking-wider text-muted">
                  Em 3 ideias simples
                </p>
                <ol className="mt-4 space-y-4 text-sm text-[#241F1B]">
                  <li className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EAE6DC] text-[#2C2924]">
                      <PieChart className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <strong className="block text-ink">1. O todo é dividido em fatias</strong>
                      <span className="text-xs text-[#5C5852]">
                        Cada pessoa fica com a quantidade exata que pagou.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EAE6DC] text-[#6E5232]">
                      <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <strong className="block text-ink">2. Sua fatia ganha um Recibo Vivo</strong>
                      <span className="text-xs text-[#5C5852]">
                        Numerado e carimbado a cada emissão, envio ou resgate.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EBF3EE] text-[#264634]">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <strong className="block text-ink">3. Você mesmo confere o histórico</strong>
                      <span className="text-xs text-[#5C5852]">
                        Sem códigos confusos — com link para a prova original.
                      </span>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bloco 2: O que voce ganha */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-widest text-[#6E5232]">
          Por que isso importa para quem nunca investiu
        </p>
        <h2 className="mt-1 font-display text-2xl font-extrabold text-ink sm:text-3xl">
          O que você ganha com a cota registrada assim
        </h2>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <article className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-5 shadow-sm">
            <CheckCircle2 className="h-5 w-5 text-[#355E47]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-extrabold text-ink">
              Você confere sozinho
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#47423B]">
              Não precisa acreditar só na palavra de um aplicativo: a sua fatia e o histórico ficam abertos para consulta.
            </p>
          </article>

          <article className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-5 shadow-sm">
            <ShieldCheck className="h-5 w-5 text-[#2C2924]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-extrabold text-ink">
              Regras protegem antes do erro
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#47423B]">
              Se alguém sem cadastro aprovado tentar receber suas cotas, o sistema bloqueia antes de mover qualquer valor.
            </p>
          </article>

          <article className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-5 shadow-sm">
            <ShieldAlert className="h-5 w-5 text-[#836323]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-extrabold text-ink">
              Transparência sem promessa falsa
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#47423B]">
              O recibo prova quantas cotas você tem e quem enviou, mas o preço pode subir ou cair como qualquer ativo.
            </p>
          </article>
        </div>
      </section>

      {/* Bloco 3: Como funciona em 3 passos */}
      <section className="border-y border-[#2C2924]/10 bg-[#FAF8F3] py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-[#6E5232]">
            Ciclo completo
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-ink sm:text-3xl">
            Como funciona em 3 passos
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-[#2C2924]/15 bg-[#F4F2ED] p-5">
              <span className="inline-block rounded-full bg-[#EBF3EE] px-2.5 py-0.5 font-mono text-xs font-bold text-[#264634]">
                Passo 1 · Nasce
              </span>
              <h3 className="mt-3 font-display text-lg font-extrabold text-ink">
                Você envia reais e nasce o recibo
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#47423B]">
                As taxas e o câmbio aparecem antes, o líquido vira cotas e a primeira linha é gravada no Livro Público.
              </p>
            </div>

            <div className="rounded-2xl border border-[#2C2924]/15 bg-[#F4F2ED] p-5">
              <span className="inline-block rounded-full bg-[#EAE6DC] px-2.5 py-0.5 font-mono text-xs font-bold text-[#2C2924]">
                Passo 2 · Muda de mão
              </span>
              <h3 className="mt-3 font-display text-lg font-extrabold text-ink">
                Passa para quem está aprovado
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#47423B]">
                O sistema checa as regras antes de transferir. Se o destino tiver pendência, a operação é barrada na hora.
              </p>
            </div>

            <div className="rounded-2xl border border-[#2C2924]/15 bg-[#F4F2ED] p-5">
              <span className="inline-block rounded-full bg-[#F3ECE2] px-2.5 py-0.5 font-mono text-xs font-bold text-[#6E5232]">
                Passo 3 · É resgatada
              </span>
              <h3 className="mt-3 font-display text-lg font-extrabold text-ink">
                Você devolve e recebe em reais
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#47423B]">
                As cotas são encerradas pelo preço do dia, descontada a taxa de saída, e o valor volta para você.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bloco 4: Exemplo concreto com valores ficticios + 1 CTA */}
      <section className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-6 shadow-sm sm:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#6E5232]">
            Exemplo concreto (valores fictícios)
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-ink">
            A história da Marina em números reais de entender
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#47423B]">
            Para sair da teoria, veja o que acontece passo a passo quando Marina faz sua primeira simulação:
          </p>

          <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[#2C2924]/10 bg-[#F4F2ED] p-4">
              <dt className="text-xs font-bold uppercase tracking-wider text-[#264634]">1. Nasce</dt>
              <dd className="mt-1.5 text-sm text-[#241F1B]">
                <strong>R$ 5.000,00</strong> descontam R$ 84,00 de taxas fictícias, viram US$ 983,20 e criam{' '}
                <strong className="font-mono">98,32 cotas</strong>.
              </dd>
            </div>

            <div className="rounded-xl border border-[#2C2924]/10 bg-[#F4F2ED] p-4">
              <dt className="text-xs font-bold uppercase tracking-wider text-[#2C2924]">2. Muda de mão</dt>
              <dd className="mt-1.5 text-sm text-[#241F1B]">
                Marina envia <strong className="font-mono">30 cotas</strong> para Lucas (aprovado) e fica com{' '}
                <strong className="font-mono">68,32 cotas</strong>.
              </dd>
            </div>

            <div className="rounded-xl border border-[#2C2924]/10 bg-[#F4F2ED] p-4">
              <dt className="text-xs font-bold uppercase tracking-wider text-[#7A2922]">3. Regra barra</dt>
              <dd className="mt-1.5 text-sm text-[#241F1B]">
                Tentativa para Carlos (sem cadastro) é <strong>barrada</strong>. Nenhuma cota sai do recibo.
              </dd>
            </div>

            <div className="rounded-xl border border-[#2C2924]/10 bg-[#F4F2ED] p-4">
              <dt className="text-xs font-bold uppercase tracking-wider text-[#6E5232]">4. Resgate</dt>
              <dd className="mt-1.5 text-sm text-[#241F1B]">
                Mesmo se a cota cair para US$ 9,20, ela resgata e recebe{' '}
                <strong className="font-mono">R$ 3.127,70</strong> líquidos.
              </dd>
            </div>
          </dl>

          <div className="mt-5">
            <LinaTip
              pose="pensando"
              title="Lina e Glina explicam"
              message="Na dúvida se o preço só sobe? Não! Por isso mostramos a Marina até quando a cota cai."
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onSelectTab('journey')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2C2924] px-6 py-3.5 text-sm font-bold text-[#F2EFE7] shadow-sm transition hover:bg-[#1D1A17] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C2924]"
            >
              <span>Testar esse exemplo passo a passo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('verify')}
              className="text-sm font-bold text-[#6E5232] underline decoration-[#8A6943] underline-offset-4 hover:text-[#241F1B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C2924]"
            >
              Ou ir direto para “Verifique sua cota” na rede de teste →
            </button>
          </div>
        </div>

        {/* Divulgacao progressiva: fronteira tecnica fechada por padrao */}
        <Accordion
          title="Saiba mais: o que o registro público comprova (e o que NÃO comprova)"
          subtitle="Clique para abrir o resumo transparente de limites da tecnologia"
        >
          <div className="space-y-4">
            <BlockchainBoundaryCard embedded />
            <LinaTip
              pose="explicando"
              title="Lina lembra"
              message="Quando uma regra depende de documento fora da rede, eu sempre aviso para conferir no regulamento oficial."
            />
          </div>
        </Accordion>
      </section>
    </div>
  );
}
