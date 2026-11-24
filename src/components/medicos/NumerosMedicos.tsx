const indicadores = [
  { valor: "+6.000", label: "médicos cadastrados" },
  { valor: "+200.000", label: "documentos clínicos gerados" },
  { valor: "18", label: "especialidades médicas atendidas" },
  { valor: "1", label: "instituição parceira oficial" },
];

export function NumerosMedicos() {
  return (
    <section className="py-[48px] md:py-[90px] bg-white border-y border-border">
      <div className="container-inner">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 md:gap-8">
          {indicadores.map((n) => (
            <div key={n.label} className="text-center">
              <div className="num">{n.valor}</div>
              <div className="mt-2.5 font-mono text-[10.5px] md:text-[11.5px] tracking-[0.12em] uppercase text-muted-foreground leading-[1.5]">
                {n.label}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-[12.5px] leading-[1.6] text-muted-foreground text-center max-w-[720px] mx-auto">
          Números informados pela direção da MindMed e conferidos com os dados
          reais da plataforma. Não publicamos indicadores demonstrativos como
          se fossem dados reais.
        </p>
      </div>
    </section>
  );
}
