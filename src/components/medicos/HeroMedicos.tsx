import { ShieldCheck } from "lucide-react";
import { CtaMedicos } from "./CtaMedicos";

export function HeroMedicos() {
  return (
    <section className="relative overflow-hidden pt-[56px] pb-[48px] md:pt-[110px] md:pb-[100px]">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 20%, #000 30%, transparent 80%)",
        }}
      />
      <div className="container-inner relative">
        <div className="max-w-[880px]">
          <div className="eyebrow fade-up">Documentação clínica · MindMed</div>

          <h1 className="display mt-6 text-ink fade-up" style={{ animationDelay: ".05s" }}>
            Você cuida do paciente. <em>A MindMed cuida da documentação.</em>
          </h1>

          <p className="lede mt-6 max-w-[660px] fade-up" style={{ animationDelay: ".12s" }}>
            Transforme suas consultas em documentação clínica estruturada,
            simplifique sua rotina e tenha um assistente inteligente ao seu lado
            durante toda a jornada médica.
          </p>

          <div
            className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3 fade-up"
            style={{ animationDelay: ".18s" }}
          >
            <CtaMedicos />
            <a href="#produto" className="btn-outline min-h-[52px] text-[15px] px-6">
              Ver como funciona
            </a>
          </div>

          <div
            className="mt-7 inline-flex items-center gap-2 rounded-lg px-3.5 py-2 fade-up"
            style={{
              animationDelay: ".22s",
              border: "1px solid var(--border)",
              background: "var(--surface)",
            }}
          >
            <ShieldCheck size={15} className="text-primary" />
            <span className="text-[12.5px] text-ink-3">
              Construída de acordo com a Resolução CFM 2.454/2026
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
