import { useState } from "react";
import { Check, ShieldCheck } from "lucide-react";
import { CtaButton } from "@/components/CtaButton";
import {
  WHATSAPP_NUMERO,
  canalComercialHref,
} from "./canalComercial";

type Modalidade = "mensal" | "anual";

const freeFeatures = [
  "5 consultas gratuitas",
  "Documentação clínica inteligente",
  "Acesso limitado ao MindChat",
  "Cadastro sem cartão de crédito",
  "Sem cobrança automática",
  "Upgrade a qualquer momento",
];

const proFeatures = [
  "Documentação clínica completa",
  "MindChat profissional",
  "Modelos personalizados",
  "Documentos médicos com exportação em PDF",
  "Telemedicina integrada",
  "Suporte prioritário",
];

const businessFeatures = [
  "Licenciamento por volume",
  "Implantação com a equipe",
  "Padronização de documentos entre unidades",
  "Condições negociadas por cupom institucional",
];

const tabela: {
  label: string;
  free: string | boolean;
  pro: string | boolean;
  business: string | boolean;
}[] = [
  { label: "Consultas", free: "5 no total", pro: "Sem limite", business: "Por contrato" },
  { label: "Solicitações ao MindChat", free: "10", pro: "Sem limite", business: "Por contrato" },
  { label: "Documentação clínica por áudio", free: true, pro: true, business: true },
  { label: "Modelos personalizados", free: false, pro: true, business: true },
  { label: "Exportação em PDF assinado", free: true, pro: true, business: true },
  { label: "Telemedicina", free: false, pro: true, business: true },
  { label: "Suporte", free: "E-mail", pro: "Prioritário", business: "Dedicado" },
];

function Célula({ v }: { v: string | boolean }) {
  if (v === true) {
    return (
      <Check size={16} className="mx-auto" style={{ color: "var(--primary)" }} aria-label="Incluído" />
    );
  }
  if (v === false) {
    return <span className="text-muted-foreground">—</span>;
  }
  return <span className="text-ink-3">{v}</span>;
}

/** Planos: Free / Pro (mensal ou anual) / Business.
 *  Valores: mensal R$ 299; anual R$ 2.990 (equivale a R$ 249,17/mês,
 *  2 meses grátis, economia de R$ 598).
 *  Free: 5 consultas no total por conta, sem renovação. A cobrança anual é integral, em uma vez. */
export function PricingMedicos() {
  const [modalidade, setModalidade] = useState<Modalidade>("anual");
  const anual = modalidade === "anual";

  return (
    <section id="planos" className="py-[56px] md:py-[120px] bg-white">
      <div className="container-inner">
        <div className="max-w-[760px]">
          <div className="eyebrow">Planos</div>
          <h2 className="h2 mt-4 text-ink">
            Escolha como deseja <em>transformar sua rotina médica.</em>
          </h2>
        </div>

        {/* Seletor Mensal | Anual — anual selecionado por padrão */}
        <div className="mt-8 md:mt-10 inline-flex rounded-full p-1" style={{ border: "1px solid var(--border)", background: "var(--surface)" }}>
          <button
            onClick={() => setModalidade("mensal")}
            className="rounded-full px-5 py-2.5 text-[13.5px] font-medium transition-colors"
            style={{
              background: !anual ? "var(--primary)" : "transparent",
              color: !anual ? "#fff" : "var(--ink-3)",
            }}
          >
            Mensal
          </button>
          <button
            onClick={() => setModalidade("anual")}
            className="rounded-full px-5 py-2.5 text-[13.5px] font-medium transition-colors"
            style={{
              background: anual ? "var(--primary)" : "transparent",
              color: anual ? "#fff" : "var(--ink-3)",
            }}
          >
            Anual — 2 meses grátis
          </button>
        </div>

        <div className="mt-6 md:mt-10 grid lg:grid-cols-3 gap-5 items-stretch">
          {/* Free */}
          <div
            className="relative rounded-2xl p-5 pt-7 md:p-8 flex flex-col"
            style={{ background: "#fff", border: "1px solid var(--border)" }}
          >
            <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
              MindMed Free
            </div>
            <div className="mt-4 flex items-baseline gap-1.5">
              <span className="text-[36px] md:text-[42px] font-semibold tracking-[-0.04em] leading-none text-ink">
                R$ 0
              </span>
              <span className="text-[14px] text-muted-foreground">/mês</span>
            </div>
            <p className="mt-2 text-[13.5px] font-semibold text-ink-3">
              Sem renovação — são 5 por conta
            </p>
            <p className="mt-3 text-[14px] leading-[1.6] text-muted-foreground">
              Para experimentar sem pagar nada e sem cartão.
            </p>
            <ul className="mt-6 space-y-2.5 flex-1">
              {freeFeatures.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-[14px] leading-[1.5]">
                  <Check size={15} className="mt-0.5 shrink-0" style={{ color: "var(--primary)" }} />
                  <span style={{ color: "var(--ink-3)" }}>{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <CtaButton
                path="/cadastro"
                plan="mindmed_free"
                className="btn-outline min-h-[52px] text-[15px]"
                style={{ width: "100%" }}
              >
                Começar gratuitamente
              </CtaButton>
              <p className="mt-3 text-[12px] leading-[1.5] text-muted-foreground">
                Sem cartão de crédito · sem cobrança automática
              </p>
            </div>
          </div>

          {/* Pro — destaque visual */}
          <div
            className="relative rounded-2xl p-5 pt-7 md:p-8 flex flex-col"
            style={{
              background: "var(--ink)",
              border: "1px solid var(--ink)",
              boxShadow: "0 30px 70px -25px rgba(11,18,32,0.45)",
            }}
          >
            <span
              className="absolute -top-3 left-6 font-mono text-[10.5px] tracking-[0.12em] uppercase px-3 py-1.5 rounded-md"
              style={{ background: "var(--primary)", color: "#fff", border: "1px solid var(--primary)" }}
            >
              Mais escolhido
            </span>

            <div className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: "rgba(255,255,255,0.55)" }}>
              MindMed Pro
            </div>

            {anual ? (
              <>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-[36px] md:text-[42px] font-semibold tracking-[-0.04em] leading-none" style={{ color: "#fff" }}>
                    R$ 249,17
                  </span>
                  <span className="text-[14px]" style={{ color: "rgba(255,255,255,0.6)" }}>
                    /mês equivalente
                  </span>
                </div>
                <p className="mt-2 text-[13.5px]" style={{ color: "rgba(255,255,255,0.6)" }}>
                  R$ 2.990 cobrados anualmente, em uma única vez
                </p>
                <p className="mt-1 text-[13.5px] font-semibold" style={{ color: "#7FA9F0" }}>
                  2 meses grátis
                </p>
              </>
            ) : (
              <>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-[36px] md:text-[42px] font-semibold tracking-[-0.04em] leading-none" style={{ color: "#fff" }}>
                    R$ 299
                  </span>
                  <span className="text-[14px]" style={{ color: "rgba(255,255,255,0.6)" }}>
                    /mês
                  </span>
                </div>
                <p className="mt-2 text-[13.5px]" style={{ color: "rgba(255,255,255,0.6)" }}>
                  renova todo mês, cancele quando quiser
                </p>
              </>
            )}

            <ul className="mt-6 space-y-2.5 flex-1">
              {proFeatures.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-[14px] leading-[1.5]">
                  <Check size={15} className="mt-0.5 shrink-0" style={{ color: "#7FA9F0" }} />
                  <span style={{ color: "rgba(255,255,255,0.88)" }}>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <CtaButton
                path={anual ? "/checkout/anual" : "/checkout/mensal"}
                plan="mindmed_pro"
                className="btn-primary min-h-[52px] text-[15px]"
                style={{ width: "100%" }}
              >
                {anual ? "Assinar plano anual" : "Assinar MindMed Pro"}
              </CtaButton>
              <p className="mt-3 text-[12px] leading-[1.5]" style={{ color: "rgba(255,255,255,0.55)" }}>
                {anual
                  ? "Cobrança anual integral · renovação conforme condições do checkout"
                  : "Cobrança mensal · cancele em dois cliques"}
              </p>
            </div>
          </div>

          {/* Business */}
          <div
            className="relative rounded-2xl p-5 pt-7 md:p-8 flex flex-col"
            style={{ background: "#fff", border: "1px solid var(--border)" }}
          >
            <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
              MindMed Business
            </div>
            <div className="mt-4 flex items-baseline gap-1.5">
              <span className="text-[28px] md:text-[32px] font-semibold tracking-[-0.035em] leading-none text-ink">
                Sob proposta
              </span>
            </div>
            <p className="mt-3 text-[14px] leading-[1.6] text-muted-foreground">
              Para clínicas, hospitais, equipes médicas e instituições de saúde.
            </p>
            <ul className="mt-6 space-y-2.5 flex-1">
              {businessFeatures.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-[14px] leading-[1.5]">
                  <Check size={15} className="mt-0.5 shrink-0" style={{ color: "var(--primary)" }} />
                  <span style={{ color: "var(--ink-3)" }}>{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <a
                href={canalComercialHref()}
                target={WHATSAPP_NUMERO ? "_blank" : undefined}
                rel={WHATSAPP_NUMERO ? "noopener noreferrer" : undefined}
                className="btn-outline min-h-[52px] text-[15px]"
                style={{ width: "100%" }}
              >
                Fale com nosso time comercial
              </a>
              <p className="mt-3 text-[12px] leading-[1.5] text-muted-foreground">
                Condições institucionais aplicadas por cupom no checkout
              </p>
            </div>
          </div>
        </div>

        {/* Tabela comparativa */}
        <div
          className="mt-8 md:mt-12 rounded-2xl overflow-hidden bg-white"
          style={{ border: "1px solid var(--border)" }}
        >
          <div
            className="grid items-center gap-3 px-5 md:px-8 py-4 font-mono text-[10.5px] tracking-[0.12em] uppercase text-muted-foreground"
            style={{ gridTemplateColumns: "1.6fr repeat(3, minmax(72px, 0.6fr))", background: "var(--surface)" }}
          >
            <span>Funcionalidade</span>
            <span className="text-center">Free</span>
            <span className="text-center">Pro</span>
            <span className="text-center">Business</span>
          </div>
          {tabela.map((r, i) => (
            <div
              key={r.label}
              className="grid items-center gap-3 px-5 md:px-8 py-4 text-[13.5px] md:text-[14px]"
              style={{
                gridTemplateColumns: "1.6fr repeat(3, minmax(72px, 0.6fr))",
                borderTop: i === 0 ? undefined : "1px solid var(--border)",
              }}
            >
              <span className="text-ink-3">{r.label}</span>
              <span className="text-center text-[13.5px]">
                <Célula v={r.free} />
              </span>
              <span className="text-center text-[13.5px]">
                <Célula v={r.pro} />
              </span>
              <span className="text-center text-[13.5px]">
                <Célula v={r.business} />
              </span>
            </div>
          ))}
        </div>

        <div
          className="mt-6 rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row gap-4"
          style={{ border: "1px solid var(--primary-mid)", background: "var(--primary-light)" }}
        >
          <ShieldCheck size={22} className="text-primary shrink-0" />
          <p className="text-[14.5px] md:text-[15px] leading-[1.7] text-ink-3">
            <span className="font-semibold text-ink">Possui um cupom de desconto institucional?</span>{" "}
            Aplique seu benefício no momento da assinatura — o desconto entra no
            checkout, sem contato prévio. Cupons institucionais não são
            combinados com outros descontos.
          </p>
        </div>

        <p className="mt-6 text-[13px] leading-[1.65] text-muted-foreground max-w-[760px]">
          No plano anual, o valor de R$ 249,17 é o equivalente mensal: a cobrança é
          de R$ 2.990, em uma vez, com renovação anual conforme as condições
          apresentadas no checkout. A garantia de 30 dias vale para a primeira
          cobrança: se você achar que não valeu, devolvemos 100% do valor — sem
          formulário e sem pergunta.
        </p>
      </div>
    </section>
  );
}
