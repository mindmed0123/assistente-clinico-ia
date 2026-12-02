import { useState } from "react";
import { CtaButton } from "@/components/CtaButton";
import { PRO_ANUAL, brl, custoPorConsulta } from "./precos";

const JORNADA_H = 8;

function fmt(n: number, casas = 0) {
  return n.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  });
}

function Slider({
  label,
  valor,
  set,
  min,
  max,
  passo,
  unidade,
}: {
  label: string;
  valor: number;
  set: (n: number) => void;
  min: number;
  max: number;
  passo: number;
  unidade: string;
}) {
  return (
    <label className="block">
      <span className="text-[13.5px] font-medium text-ink">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={passo}
        value={valor}
        onChange={(ev) => set(Number(ev.target.value))}
        className="mt-3 w-full accent-primary"
      />
      <span className="mt-1 block font-mono text-[11.5px] tracking-[0.06em] uppercase text-muted-foreground">
        {fmt(valor)} {unidade}
      </span>
    </label>
  );
}

export function SimuladorMedicos() {
  const [consultas, setConsultas] = useState(12);
  const [minutos, setMinutos] = useState(20);
  const [dias, setDias] = useState(22);

  const consultasMes = consultas * dias;
  const horasMes = (consultas * dias * minutos) / 60;
  const horasAno = horasMes * 12;
  const jornadas = horasMes / JORNADA_H;
  const custoConsulta = custoPorConsulta(consultasMes);

  const resultados = [
    { valor: `${fmt(horasMes)} h`, label: "horas por mês que hoje vão para digitação" },
    { valor: `${fmt(horasAno)} h`, label: "horas por ano no mesmo ritmo" },
    { valor: `${fmt(jornadas, 1)} jornadas`, label: "de 8 horas por mês equivalentes" },
    {
      valor: custoConsulta > 0 ? `R$ ${fmt(custoConsulta, 2)}` : "—",
      label: "custo MindMed por consulta, no plano anual",
    },
  ];

  return (
    <section className="py-[56px] md:py-[120px] bg-white">
      <div className="container-inner">
        <div className="max-w-[760px]">
          <div className="eyebrow">Simulador</div>
          <h2 className="h2 mt-4 text-ink">
            Quanto tempo você <em>poderia recuperar</em> com a MindMed?
          </h2>
        </div>

        <div className="mt-8 md:mt-12 grid lg:grid-cols-[1fr_1.1fr] gap-6 md:gap-10 items-start">
          <div
            className="rounded-2xl p-6 md:p-8 space-y-6"
            style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
          >
            <Slider
              label="Consultas por dia"
              valor={consultas}
              set={setConsultas}
              min={1}
              max={60}
              passo={1}
              unidade="consultas"
            />
            <Slider
              label="Tempo documentando cada consulta"
              valor={minutos}
              set={setMinutos}
              min={5}
              max={90}
              passo={1}
              unidade="minutos"
            />
            <Slider
              label="Dias trabalhados por mês"
              valor={dias}
              set={setDias}
              min={1}
              max={31}
              passo={1}
              unidade="dias"
            />

            <p className="text-[12px] leading-[1.6] text-muted-foreground">
              Os resultados partem das fórmulas: horas/mês = consultas × dias ×
              minutos ÷ 60; custo/consulta = R$ {brl(PRO_ANUAL, 0)} ÷ 12 ÷ consultas do mês.
            </p>
          </div>

          <div>
            <div className="grid sm:grid-cols-2 gap-4">
              {resultados.map((r) => (
                <div
                  key={r.label}
                  className="rounded-2xl p-5 md:p-6"
                  style={{ border: "1px solid var(--border)", background: "#fff" }}
                >
                  <div
                    className="text-[26px] md:text-[30px] font-semibold tracking-[-0.03em] leading-none tabular-nums"
                    style={{ color: "var(--primary)" }}
                  >
                    {r.valor}
                  </div>
                  <div className="mt-2.5 text-[12.5px] leading-[1.5] text-muted-foreground">
                    {r.label}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 text-[12.5px] leading-[1.6] text-muted-foreground">
              Estimativas ilustrativas, calculadas a partir dos valores que você
              escolheu. Não são garantia de desempenho: o tempo efetivamente
              economizado depende da sua rotina e do tipo de atendimento.
            </p>

            <div className="mt-6">
              <CtaButton
                path="/cadastro"
                plan="mindmed_pro"
                className="btn-primary min-h-[52px] text-[15px] w-full sm:w-auto px-6"
              >
                Comece a recuperar seu tempo
              </CtaButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
