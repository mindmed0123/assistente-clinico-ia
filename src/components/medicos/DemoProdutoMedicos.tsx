import { Mic, Cpu, PenLine } from "lucide-react";

const VIDEO_URL: string | null = null;

function SeloFicticio() {
  return (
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
  );
}

function Etapa({
  n,
  icon: Icon,
  titulo,
  corpo,
  children,
}: {
  n: string;
  icon: typeof Mic;
  titulo: string;
  corpo: string;
  children: React.ReactNode;
}) {
  return (
    <div className="data-card flex flex-col">
      <div className="flex items-center justify-between">
        <div
          className="w-9 h-9 rounded-md flex items-center justify-center"
          style={{ background: "rgba(44,112,221,0.08)", color: "var(--primary)" }}
        >
          <Icon size={17} strokeWidth={1.75} />
        </div>
        <span className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground">
          {n}
        </span>
      </div>
      <h3 className="h3 mt-5 text-ink">{titulo}</h3>
      <p className="mt-2.5 text-[14.5px] leading-[1.65] text-muted-foreground">{corpo}</p>
      <div
        className="mt-5 rounded-xl p-4 md:p-5 flex-1"
        style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
      >
        <div className="flex justify-end">
          <SeloFicticio />
        </div>
        {children}
      </div>
    </div>
  );
}

/** Demonstração "da consulta à documentação" em três etapas.
 *  Os painéis são mockups com dados fictícios, não a interface real do app. */
export function DemoProdutoMedicos() {
  return (
    <section id="produto" className="py-[56px] md:py-[120px] bg-white">
      <div className="container-inner">
        <div className="max-w-[760px]">
          <div className="eyebrow">Demonstração</div>
          <h2 className="h2 mt-4 text-ink">
            Da consulta à documentação clínica.{" "}
            <em>Tudo em uma única plataforma.</em>
          </h2>
        </div>

        <div className="mt-8 md:mt-14 grid md:grid-cols-3 gap-4 md:gap-5">
          <Etapa
            n="01"
            icon={Mic}
            titulo="Atenda naturalmente"
            corpo="A consulta acontece do seu jeito. A gravação é ligada mediante as condições de consentimento e privacidade aplicáveis."
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span
                  className="w-2 h-2 rounded-full pulse-dot"
                  style={{ background: "var(--primary)" }}
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                  Gravando consulta
                </span>
              </div>
              <div className="font-mono text-[12.5px] text-ink-3 tabular-nums">00:14:32</div>
              <div className="h-8 flex items-end gap-[3px]">
                {[8, 14, 22, 12, 28, 18, 10, 24, 16, 30, 12, 20, 8, 26, 14, 18].map((h, i) => (
                  <span
                    key={i}
                    className="w-[3px] rounded-full"
                    style={{ height: h, background: "var(--primary-mid)" }}
                  />
                ))}
              </div>
            </div>
          </Etapa>

          <Etapa
            n="02"
            icon={Cpu}
            titulo="A MindMed organiza"
            corpo="A inteligência artificial processa o áudio e gera a documentação clínica estruturada, no formato da sua especialidade."
          >
            <div className="space-y-2.5">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-primary">
                Anamnese
              </div>
              <div className="h-2 rounded-full" style={{ background: "var(--border)", width: "92%" }} />
              <div className="h-2 rounded-full" style={{ background: "var(--border)", width: "78%" }} />
              <div className="h-2 rounded-full" style={{ background: "var(--border)", width: "85%" }} />
              <div className="h-2 rounded-full" style={{ background: "var(--border)", width: "60%" }} />
              <div className="pt-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-primary">
                Hipóteses
              </div>
              <div className="h-2 rounded-full" style={{ background: "var(--border)", width: "70%" }} />
              <div className="h-2 rounded-full" style={{ background: "var(--border)", width: "48%" }} />
            </div>
          </Etapa>

          <Etapa
            n="03"
            icon={PenLine}
            titulo="Revise e finalize"
            corpo="Você revisa, edita, valida e assina. Nada sai sem o seu aval — e nada é apagado depois."
          >
            <div className="space-y-2.5">
              <div
                className="flex items-center justify-between rounded-lg px-3 py-2.5"
                style={{ background: "#fff", border: "1px solid var(--border)" }}
              >
                <span className="text-[12.5px] text-ink-3">Evolução clínica · 14/11</span>
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.1em]"
                  style={{ color: "var(--success)" }}
                >
                  Revisado
                </span>
              </div>
              <div
                className="flex items-center justify-between rounded-lg px-3 py-2.5"
                style={{ background: "#fff", border: "1px solid var(--border)" }}
              >
                <span className="text-[12.5px] text-ink-3">Laudo · retorno em 30 dias</span>
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.1em]"
                  style={{ color: "var(--success)" }}
                >
                  Assinado
                </span>
              </div>
              <div
                className="rounded-lg px-3 py-2.5 text-[12.5px] text-ink-3"
                style={{ background: "var(--primary-light)", border: "1px solid var(--primary-mid)" }}
              >
                Exportar PDF assinado · hash de verificação
              </div>
            </div>
          </Etapa>
        </div>

        {VIDEO_URL ? (
          <div className="mt-10 md:mt-14 max-w-[900px]">
            <video className="rounded-2xl w-full aspect-video" src={VIDEO_URL} controls playsInline />
          </div>
        ) : null}

        <p className="mt-8 text-[14px] leading-[1.65] text-muted-foreground max-w-[720px]">
          Os painéis acima são demonstrativos e usam dados fictícios — não
          reproduzem a interface real da plataforma. O vídeo de demonstração
          entra nesta seção assim que for liberado pela administração.
        </p>
      </div>
    </section>
  );
}
