import { Check } from "lucide-react";

const beneficios = [
  "Apoio ao raciocínio clínico",
  "Organização de informações",
  "Consulta de referências científicas verificáveis, quando disponíveis",
  "Contextualização do atendimento",
  "Agilidade na rotina médica",
];

export function MindChatMedicos() {
  return (
    <section className="py-[56px] md:py-[120px] bg-white">
      <div className="container-inner">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <div className="eyebrow">MindChat</div>
            <h2 className="h2 mt-4 text-ink">
              Inteligência clínica ao seu lado,{" "}
              <em>sempre que precisar.</em>
            </h2>
            <p className="lede mt-5 max-w-[560px]">
              Um assistente inteligente desenvolvido para apoiar o raciocínio
              médico, organizar informações e facilitar o acesso ao conhecimento
              clínico.
            </p>

            <ul className="mt-7 space-y-2.5">
              {beneficios.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-[14.5px] leading-[1.55]">
                  <Check size={15} className="mt-0.5 shrink-0" style={{ color: "var(--primary)" }} />
                  <span style={{ color: "var(--ink-3)" }}>{b}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-[13.5px] leading-[1.6] text-muted-foreground max-w-[560px]">
              A inteligência artificial atua como ferramenta de apoio. Ela não
              substitui o julgamento, a experiência nem a autonomia do
              profissional.
            </p>
          </div>

          <div
            className="rounded-2xl p-5 md:p-7"
            style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted-foreground">
                MindChat
              </span>
              <span
                className="font-mono text-[9.5px] tracking-[0.12em] uppercase px-2 py-1 rounded"
                style={{
                  background: "var(--primary-light)",
                  color: "var(--primary)",
                  border: "1px solid var(--primary-mid)",
                }}
              >
                Dados fictícios · demonstração
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <div
                className="rounded-xl px-4 py-3 ml-8 md:ml-14"
                style={{ background: "var(--primary)", color: "#fff" }}
              >
                <p className="text-[13.5px] leading-[1.55]">
                  Paciente de 68 anos, fibrilação atrial, DRC estágio 3. Quais
                  pontos devo considerar ao revisar a anticoagulação?
                </p>
              </div>

              <div
                className="rounded-xl px-4 py-3 mr-6 md:mr-12"
                style={{ background: "#fff", border: "1px solid var(--border)" }}
              >
                <p className="text-[13.5px] leading-[1.55] text-ink-3">
                  Pontos de atenção para a sua revisão:
                </p>
                <ul className="mt-2.5 space-y-1.5 text-[13.5px] leading-[1.55] text-muted-foreground">
                  <li>· Ajuste de dose conforme a função renal (TFG estimada)</li>
                  <li>· Risco hemorrágico e uso concomitante de AINEs</li>
                  <li>· Interações com medicações em uso</li>
                  <li>· Adesão e controle da frequência cardíaca</li>
                  <li>· Referências: diretrizes verificáveis, com fonte citada</li>
                </ul>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <span
                  className="h-9 flex-1 rounded-lg px-3 py-2.5 text-[12.5px] text-muted-foreground"
                  style={{ background: "#fff", border: "1px solid var(--border)" }}
                >
                  Perguntar ao MindChat…
                </span>
                <span
                  className="h-9 w-9 rounded-lg flex items-center justify-center text-[13px]"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  ↑
                </span>
              </div>
            </div>

            <p className="mt-4 text-[12px] leading-[1.55] text-muted-foreground">
              Resposta ilustrativa. O conteúdo gerado não é conduta, diagnóstico
              ou prescrição — a decisão é sempre do médico.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
