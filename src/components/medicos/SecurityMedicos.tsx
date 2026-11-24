const cards = [
  {
    code: "01",
    title: "A decisão continua sendo sua",
    body: "A MindMed estrutura o que foi dito na consulta. Ela não diagnostica, não sugere conduta e não assina nada. Documentação clínica — não decisão clínica.",
  },
  {
    code: "02",
    title: "Você revisa antes de assinar",
    body: "Nenhum documento é finalizado sem a sua aprovação explícita. Você edita qualquer linha, a qualquer momento.",
  },
  {
    code: "03",
    title: "O uso fica registrado",
    body: "Trilha de auditoria imutável de cada geração e cada alteração, com data, hora e autor.",
  },
  {
    code: "04",
    title: "LGPD desde a arquitetura",
    body: "Criptografia AES-256 e TLS 1.3, isolamento por usuário, dados hospedados no Brasil.",
  },
];

const controles = [
  {
    title: "Privacidade",
    body: "O áudio e o conteúdo clínico pertencem ao médico. A gravação só ocorre mediante as condições de consentimento aplicáveis.",
  },
  {
    title: "Proteção de dados",
    body: "Criptografia AES-256 em repouso e TLS 1.3 em trânsito, do envio à exportação.",
  },
  {
    title: "LGPD",
    body: "Arquitetura desenhada sobre a LGPD: minimização, isolamento por usuário e dados hospedados no Brasil.",
  },
  {
    title: "Controle de acesso",
    body: "Cada usuário enxerga apenas os próprios atendimentos e documentos, com trilha de auditoria de cada acesso.",
  },
  {
    title: "Rastreabilidade",
    body: "Cada geração e cada alteração ficam registradas com data, hora e autor.",
  },
  {
    title: "Autonomia médica",
    body: "Nenhum documento sai sem a sua revisão e assinatura. A tecnologia apoia; a decisão é sempre sua.",
  },
];

export function SecurityMedicos() {
  return (
    <section id="seguranca" className="py-[56px] md:py-[130px] bg-white">
      <div className="container-inner">
        <div className="max-w-[900px]">
          <div className="eyebrow">Conformidade · CFM 2.454/2026</div>
          <h2
            className="mt-6 text-ink"
            style={{
              fontSize: "clamp(30px, 5vw, 58px)",
              fontWeight: 500,
              letterSpacing: "-0.032em",
              lineHeight: 1.06,
            }}
          >
            A resolução do CFM sobre IA está em vigor desde 26 de agosto.{" "}
            <span
              style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400, color: "var(--primary)" }}
            >
              A MindMed já nasceu assim.
            </span>
          </h2>
          <p className="lede mt-6 max-w-[720px]">
            Publicada em fevereiro, a Resolução CFM 2.454/2026 está em vigor
            desde 26 de agosto de 2026. Ela estabelece como a inteligência artificial
            pode ser usada na prática médica — responsabilidade, registro e
            transparência. A MindMed foi construída em torno desses três pontos,
            não adaptada a eles depois.
          </p>
        </div>

        <div className="mt-9 md:mt-14 grid sm:grid-cols-2 gap-4 md:gap-5">
          {cards.map((c) => (
            <div
              key={c.code}
              className="rounded-2xl p-6 md:p-8"
              style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
            >
              <div className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground">
                {c.code}
              </div>
              <h3 className="h3 mt-3 text-ink">{c.title}</h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.65] text-muted-foreground">
                {c.body}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-[15px] text-ink-3 leading-[1.65] max-w-[720px]">
          Se um dia você precisar demonstrar como a IA foi usada em um
          atendimento, o registro está lá.
        </p>

        {/* Bloco institucional de segurança */}
        <div className="mt-16 md:mt-24 max-w-[900px]">
          <div className="eyebrow">Segurança e privacidade</div>
          <h3
            className="mt-6 text-ink"
            style={{
              fontSize: "clamp(28px, 4.6vw, 52px)",
              fontWeight: 500,
              letterSpacing: "-0.032em",
              lineHeight: 1.07,
            }}
          >
            A tecnologia apoia. <em>O médico decide.</em>
          </h3>
          <p className="lede mt-5 max-w-[720px]">
            Os controles abaixo são os que a plataforma aplica hoje — não
            planos, não certificações. Não prometemos precisão absoluta nem
            ausência de erros: prometemos registro, revisão e transparência.
          </p>
        </div>

        <div className="mt-8 md:mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {controles.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl p-6"
              style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
            >
              <h4 className="h3 text-ink">{c.title}</h4>
              <p className="mt-2 text-[14px] leading-[1.6] text-muted-foreground">{c.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px]">
          <a href="https://acesso.mindmed.online/termos" className="font-medium" style={{ color: "var(--primary)" }}>
            Termos de uso
          </a>
          <a href="https://acesso.mindmed.online/privacidade" className="font-medium" style={{ color: "var(--primary)" }}>
            Política de privacidade
          </a>
        </div>
      </div>
    </section>
  );
}
