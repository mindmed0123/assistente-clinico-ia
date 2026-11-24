import { useState } from "react";
import { Check } from "lucide-react";

type Especialidade = {
  nome: string;
  aplicacoes: string;
  docs: string[];
  exemplo: string;
  beneficios: string[];
  parceria?: { nome: string; nota: string };
};

const especialidades: Especialidade[] = [
  {
    nome: "Clínica Médica",
    aplicacoes:
      "Consultas ambulatoriais e internações documentadas no ritmo do atendimento, com histórico organizado por problema.",
    docs: ["Anamnese", "Evolução diária", "Resumo de alta", "Encaminhamentos", "Relatórios"],
    exemplo: "Consulta de 20 minutos vira evolução estruturada pronta para revisão antes do próximo paciente.",
    beneficios: ["Menos digitação no fim do dia", "Histórico contínuo do paciente", "Passagem de plantão mais clara"],
  },
  {
    nome: "Cardiologia",
    aplicacoes:
      "Avaliação clínica, ajuste de medicação e retorno documentados com a terminologia que você já usa.",
    docs: ["Anamnese cardiovascular", "Evolução", "Laudo de avaliação clínica", "Relatório de risco cirúrgico"],
    exemplo: "Ausculta, histórico e condutas de uma consulta de hipertensão organizados em minutos.",
    beneficios: ["Padrão consistente entre consultas", "Relatórios de liberação mais rápidos", "Menos retrabalho em retornos"],
  },
  {
    nome: "Psiquiatria",
    aplicacoes:
      "Sessões com registro textual fiel ao que foi dito, sem perder o contexto da evolução do paciente.",
    docs: ["Nota de sessão", "Evolução psiquiátrica", "Relatório psicoterapêutico", "Receituário"],
    exemplo: "O conteúdo da sessão é estruturado em anamnese e evolução, com sua revisão antes do arquivamento.",
    beneficios: ["Mais presença na sessão", "Evolução longitudinal organizada", "Menos anotação manual"],
  },
  {
    nome: "Neurologia",
    aplicacoes:
      "Exame neurológico, escalas e hipóteses registrados na ordem em que foram realizados.",
    docs: ["Anamnese neurológica", "Evolução", "Laudo", "Relatório para convênio"],
    exemplo: "Histórico de cefaleia, exame físico e plano terapêutico documentados sem digitar depois da consulta.",
    beneficios: ["Registro completo do exame", "Documentação auditável", "Retornos mais ágeis"],
  },
  {
    nome: "Neurocirurgia",
    aplicacoes:
      "Pré e pós-operatório com documentação estruturada para equipe, paciente e convênio.",
    docs: ["Nota pré-operatória", "Relatório cirúrgico para revisão", "Evolução de internação", "Resumo de alta"],
    exemplo: "A evolução do pós-operatório sai estruturada a partir da fala da visita.",
    beneficios: ["Passagem de plantão organizada", "Menos tempo em documentos", "Registro padronizado"],
  },
  {
    nome: "Angiologia e Cirurgia Vascular",
    aplicacoes:
      "Acompanhamento vascular com documentação que conversa com as diretrizes da sociedade da especialidade.",
    docs: ["Anamnese vascular", "Evolução", "Laudo de ultrassom doppler", "Nota pré-operatória", "Relatório de alta"],
    exemplo: "Acompanhamento de úlcera venosa com evolução documentada a cada retorno.",
    beneficios: ["Documentação alinhada à especialidade", "Menos digitação entre atendimentos", "Histórico vascular organizado"],
    parceria: {
      nome: "SBACV",
      nota: "Parceria institucional com a SBACV: associados elegíveis têm condições comerciais exclusivas.",
    },
  },
  {
    nome: "Ortopedia e Traumatologia",
    aplicacoes:
      "Avaliação musculoesquelética, condutas e liberação documentadas no ritmo do consultório.",
    docs: ["Anamnese ortopédica", "Evolução", "Relatório de liberação", "Atestados", "Encaminhamentos"],
    exemplo: "Exame físico de joelho e plano de reabilitação registrados sem digitação posterior.",
    beneficios: ["Mais tempo por paciente", "Liberações em minutos", "Registro consistente entre retornos"],
  },
  {
    nome: "Pediatria",
    aplicacoes:
      "Puericultura, retorno de intercorrências e orientações à família com registro completo.",
    docs: ["Anamnese pediátrica", "Acompanhamento de puericultura", "Relatório escolar", "Atestados"],
    exemplo: "A consulta de puericultura sai com evolução e orientações à família estruturadas.",
    beneficios: ["Orientações à família registradas", "Menos tempo em documentos", "Histórico do crescimento organizado"],
  },
  {
    nome: "Ginecologia e Obstetrícia",
    aplicacoes:
      "Pré-natal, consultas ginecológicas e laudos com documentação contínua ao longo da gestação.",
    docs: ["Anamnese ginecológica", "Evolução de pré-natal", "Laudo", "Solicitações de exame"],
    exemplo: "Cada retorno de pré-natal documentado com a evolução do trimestre.",
    beneficios: ["Pré-natal documentado sem atraso", "Menos digitação por consulta", "Histórico completo da gestação"],
  },
  {
    nome: "Dermatologia",
    aplicacoes:
      "Avaliação de lesões, procedimentos e retornos com registro descritivo padronizado.",
    docs: ["Anamnese dermatológica", "Evolução", "Relatório de procedimento", "Atestados"],
    exemplo: "A descrição de lesões e o plano de acompanhamento saem estruturados da consulta.",
    beneficios: ["Descrição padronizada de lesões", "Retornos rápidos", "Menos tempo em documentos"],
  },
  {
    nome: "Endocrinologia",
    aplicacoes:
      "Acompanhamento de doenças crônicas com evolução contínua e ajuste terapêutico documentado.",
    docs: ["Anamnese", "Evolução metabólica", "Solicitações de exame", "Relatórios"],
    exemplo: "Retorno de diabetes com exame, medicação e condutas registrados em minutos.",
    beneficios: ["Evolução longitudinal clara", "Menos digitação em retornos", "Histórico metabólico organizado"],
  },
  {
    nome: "Gastroenterologia",
    aplicacoes:
      "Consultas e exames com laudos estruturados e prontos para revisão.",
    docs: ["Anamnese digestiva", "Evolução", "Laudo de endoscopia", "Relatórios"],
    exemplo: "O laudo da endoscopia sai estruturado e pronto para assinatura após a revisão.",
    beneficios: ["Laudos mais rápidos", "Padronização de achados", "Menos retrabalho"],
  },
  {
    nome: "Urologia",
    aplicacoes:
      "Avaliação urológica e acompanhamento de tratamentos com documentação completa.",
    docs: ["Anamnese urológica", "Evolução", "Laudo", "Nota pré-operatória"],
    exemplo: "Acompanhamento de hiperplasia prostática com evolução e condutas estruturadas.",
    beneficios: ["Histórico do tratamento organizado", "Menos digitação", "Documentação auditável"],
  },
  {
    nome: "Otorrinolaringologia",
    aplicacoes:
      "Avaliação de vias aéreas, audição e procedimentos com registro padronizado.",
    docs: ["Anamnese", "Evolução", "Laudo", "Solicitações de exame"],
    exemplo: "Queixa de ronco, exame físico e solicitação de polissonografia documentados na hora.",
    beneficios: ["Mais tempo por paciente", "Menos digitação", "Registro consistente"],
  },
  {
    nome: "Oftalmologia",
    aplicacoes:
      "Avaliação visual, exames e acompanhamento de doenças crônicas com registro completo.",
    docs: ["Anamnese", "Evolução", "Relatório de acuidade visual", "Solicitações de exame"],
    exemplo: "A consulta de glaucoma sai com evolução e solicitação de exame estruturadas.",
    beneficios: ["Evolução organizada por olho", "Menos digitação por consulta", "Histórico do paciente completo"],
  },
  {
    nome: "Medicina de Família",
    aplicacoes:
      "Cuidado longitudinal com registro contínuo do paciente e da família ao longo do tempo.",
    docs: ["Anamnese", "Evolução", "Plano terapêutico singular", "Relatórios"],
    exemplo: "A visita domiciliar é documentada a partir da fala, com histórico atualizado.",
    beneficios: ["Cuidado longitudinal documentado", "Menos tempo em documentos", "Passagem de informações mais clara"],
  },
  {
    nome: "Geriatria",
    aplicacoes:
      "Avaliação global do idoso, polifarmácia e funcionalidade com documentação estruturada.",
    docs: ["Anamnese", "Avaliação geriátrica ampla", "Revisão de medicações", "Relatórios"],
    exemplo: "A revisão de nove medicações de um paciente idoso sai organizada da consulta.",
    beneficios: ["Polifarmácia documentada", "Menos digitação", "Histórico do paciente completo"],
  },
];

export function EspecialidadesMedicos() {
  const [sel, setSel] = useState(0);
  const e = especialidades[sel];

  return (
    <section id="especialidades" className="py-[56px] md:py-[120px] bg-white">
      <div className="container-inner">
        <div className="max-w-[760px]">
          <div className="eyebrow">Especialidades</div>
          <h2 className="h2 mt-4 text-ink">
            A medicina tem muitas especialidades.{" "}
            <em>A MindMed acompanha cada uma delas.</em>
          </h2>
        </div>

        <div
          className="mt-8 md:mt-12 flex gap-2 overflow-x-auto scrollbar-hide md:flex-wrap md:overflow-visible"
          style={{ margin: "0 -18px", padding: "0 18px 6px" }}
          role="tablist"
          aria-label="Especialidades médicas"
        >
          {especialidades.map((sp, i) => {
            const ativo = i === sel;
            return (
              <button
                key={sp.nome}
                role="tab"
                aria-selected={ativo}
                onClick={() => setSel(i)}
                className="shrink-0 rounded-full px-4 py-2.5 text-[13px] font-medium transition-colors"
                style={{
                  background: ativo ? "var(--primary)" : "#fff",
                  color: ativo ? "#fff" : "var(--ink-3)",
                  border: `1px solid ${ativo ? "var(--primary)" : "var(--border)"}`,
                }}
              >
                {sp.nome}
              </button>
            );
          })}
        </div>

        <div
          className="mt-6 md:mt-8 rounded-2xl p-6 md:p-8"
          style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
        >
          <h3 className="h3 text-ink">{e.nome}</h3>
          <p className="mt-2.5 text-[14.5px] leading-[1.65] text-muted-foreground max-w-[760px]">
            {e.aplicacoes}
          </p>

          <div className="mt-6 grid md:grid-cols-3 gap-6 md:gap-8">
            <div>
              <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-primary">
                Documentos disponíveis
              </div>
              <ul className="mt-3 space-y-1.5">
                {e.docs.map((d) => (
                  <li key={d} className="text-[13.5px] leading-[1.55] text-ink-3">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-primary">
                Exemplo de utilização
              </div>
              <p className="mt-3 text-[13.5px] leading-[1.6] text-ink-3">{e.exemplo}</p>
            </div>
            <div>
              <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-primary">
                Benefícios na rotina
              </div>
              <ul className="mt-3 space-y-1.5">
                {e.beneficios.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-[13.5px] leading-[1.55] text-ink-3">
                    <Check size={14} className="mt-0.5 shrink-0" style={{ color: "var(--primary)" }} />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {e.parceria ? (
            <div
              className="mt-6 rounded-xl p-4 md:p-5"
              style={{ border: "1px solid var(--primary-mid)", background: "var(--primary-light)" }}
            >
              <p className="text-[13.5px] leading-[1.6] text-ink-3">
                <span className="font-semibold text-ink">{e.parceria.nome}.</span>{" "}
                {e.parceria.nota}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
