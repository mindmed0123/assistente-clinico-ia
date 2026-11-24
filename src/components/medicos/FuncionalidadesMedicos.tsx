import { Mic, FileText, MessageSquare, Pill, LayoutGrid } from "lucide-react";

const blocos = [
  {
    icon: Mic,
    titulo: "Documentação clínica inteligente",
    itens: [
      "Gravação de consultas",
      "Transcrição médica",
      "Anamnese estruturada",
      "Evolução clínica",
      "Histórico do atendimento",
      "Modelos personalizados",
    ],
  },
  {
    icon: FileText,
    titulo: "Documentos médicos",
    itens: [
      "Laudos",
      "Relatórios",
      "Atestados",
      "Encaminhamentos",
      "Documentos personalizados",
      "Exportação em PDF",
      "Formatação para copiar e colar em outros sistemas",
    ],
  },
  {
    icon: MessageSquare,
    titulo: "MindChat",
    itens: [
      "Assistente inteligente de apoio clínico",
      "Apoio ao raciocínio médico",
      "Consulta de referências científicas, quando disponíveis",
      "Organização de informações",
      "Apoio contextual ao atendimento",
    ],
  },
  {
    icon: Pill,
    titulo: "Receituário inteligente",
    itens: [
      "Criação de prescrições",
      "Organização de posologia",
      "Edição pelo médico",
      "Documentos para revisão e assinatura",
    ],
  },
  {
    icon: LayoutGrid,
    titulo: "Recursos complementares",
    itens: [
      "Telemedicina",
      "Análise de exames",
      "Histórico de pacientes",
      "Assinatura digital",
      "Agenda médica",
    ],
  },
];

export function FuncionalidadesMedicos() {
  return (
    <section id="funcionalidades" className="py-[56px] md:py-[120px] bg-white">
      <div className="container-inner">
        <div className="max-w-[760px]">
          <div className="eyebrow">Funcionalidades</div>
          <h2 className="h2 mt-4 text-ink">
            Uma plataforma. <em>Toda a sua rotina clínica.</em>
          </h2>
        </div>

        <div className="mt-8 md:mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {blocos.map((b) => (
            <div key={b.titulo} className="data-card flex flex-col">
              <div
                className="w-9 h-9 rounded-md flex items-center justify-center"
                style={{ background: "rgba(44,112,221,0.08)", color: "var(--primary)" }}
              >
                <b.icon size={17} strokeWidth={1.75} />
              </div>
              <h3 className="h3 mt-4 text-ink">{b.titulo}</h3>
              <ul className="mt-3.5 space-y-2">
                {b.itens.map((i) => (
                  <li key={i} className="text-[14px] leading-[1.55] text-muted-foreground">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-8 text-[14.5px] text-ink-3 leading-[1.65] max-w-[720px]">
          Tudo exportável em PDF assinado, com hash de verificação e trilha de
          auditoria. Funcionalidades em desenvolvimento não são anunciadas como
          disponíveis.
        </p>
      </div>
    </section>
  );
}
