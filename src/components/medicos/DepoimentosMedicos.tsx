/**
 * Depoimentos médicos. A seção só aparece quando existirem depoimentos
 * reais e autorizados cadastrados pela administração — nunca fictícios.
 * Estrutura por item: fotografia, nome, especialidade, CRM, depoimento, vídeo.
 */
const depoimentos: {
  nome: string;
  especialidade: string;
  crm?: string;
  texto: string;
}[] = [];

export function DepoimentosMedicos() {
  if (depoimentos.length === 0) return null;

  return (
    <section className="py-[56px] md:py-[120px] bg-white border-t border-border">
      <div className="container-inner">
        <div className="max-w-[760px]">
          <div className="eyebrow">Depoimentos</div>
          <h2 className="h2 mt-4 text-ink">
            O que dizem <em>os médicos que usam.</em>
          </h2>
        </div>

        <div className="mt-8 md:mt-12 grid md:grid-cols-3 gap-4 md:gap-5">
          {depoimentos.map((d) => (
            <div key={d.nome} className="data-card">
              <p className="text-[14.5px] leading-[1.65] text-ink-3">"{d.texto}"</p>
              <div className="mt-5 text-[13.5px] font-semibold text-ink">{d.nome}</div>
              <div className="text-[12.5px] text-muted-foreground">
                {d.especialidade}
                {d.crm ? ` · CRM ${d.crm}` : ""}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
