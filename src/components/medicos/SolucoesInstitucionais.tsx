import { Building2, Hospital, Users, Network, Landmark } from "lucide-react";
import {
  WHATSAPP_NUMERO,
  canalComercialHref,
  canalComercialRotulo,
} from "./canalComercial";

const soluções = [
  {
    icon: Building2,
    titulo: "Clínicas médicas",
    corpo: "Documentação estruturada para a equipe, com padrão de registro em todos os atendimentos.",
  },
  {
    icon: Hospital,
    titulo: "Hospitais",
    corpo: "Evolução e resumo de alta a partir da fala da equipe, com trilha de auditoria de cada geração.",
  },
  {
    icon: Users,
    titulo: "Equipes multidisciplinares",
    corpo: "Passagem de plantão e histórico do paciente organizados para quem assume o atendimento.",
  },
  {
    icon: Network,
    titulo: "Redes de atendimento",
    corpo: "Padronização de documentos entre unidades, com controle de acesso por usuário.",
  },
  {
    icon: Landmark,
    titulo: "Instituições de saúde",
    corpo: "Condições comerciais negociadas por cupom, sem criar um plano separado por instituição.",
  },
];

export function SolucoesInstitucionais() {
  return (
    <section className="py-[56px] md:py-[120px] bg-white">
      <div className="container-inner">
        <div className="max-w-[760px]">
          <div className="eyebrow">Clínicas e hospitais</div>
          <h2 className="h2 mt-4 text-ink">
            Inteligência artificial para transformar{" "}
            <em>instituições de saúde.</em>
          </h2>
        </div>

        <div className="mt-8 md:mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {soluções.map((s) => (
            <div key={s.titulo} className="data-card">
              <div
                className="w-9 h-9 rounded-md flex items-center justify-center"
                style={{ background: "rgba(44,112,221,0.08)", color: "var(--primary)" }}
              >
                <s.icon size={17} strokeWidth={1.75} />
              </div>
              <h3 className="h3 mt-4 text-ink">{s.titulo}</h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-muted-foreground">{s.corpo}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
          <a
            href={canalComercialHref()}
            target={WHATSAPP_NUMERO ? "_blank" : undefined}
            rel={WHATSAPP_NUMERO ? "noopener noreferrer" : undefined}
            className="btn-primary min-h-[52px] text-[15px] w-full sm:w-auto px-6"
          >
            Converse com nosso time
          </a>
          <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-muted-foreground">
            {canalComercialRotulo()}
          </span>
        </div>
      </div>
    </section>
  );
}
