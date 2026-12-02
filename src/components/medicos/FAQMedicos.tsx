import { useState } from "react";
import { Check } from "lucide-react";
import { CtaButton } from "@/components/CtaButton";

const faqs = [
  {
    q: "O que é a MindMed?",
    a: "Uma plataforma de documentação clínica por IA. Você grava o atendimento e a MindMed estrutura o que foi dito em anamnese, evolução, laudo ou receituário — no formato da sua especialidade. Você revisa, ajusta e assina. Documentação clínica, não decisão clínica.",
  },
  {
    q: "Como funciona a documentação por áudio?",
    a: "Você liga a gravação no início da consulta — ou envia o áudio depois —, a MindMed transcreve e organiza o conteúdo, e o documento chega pronto para a sua revisão. A partir daí você edita qualquer linha, exporta em PDF assinado ou cola no sistema que já usa.",
  },
  {
    q: "Preciso cadastrar um cartão para utilizar o Free?",
    a: "Não. O MindMed Free é gratuito de verdade: o cadastro não pede cartão de crédito, não gera cobrança de R$ 0 e não vira assinatura paga sozinha. Você usa as cinco consultas gratuitas e decide se quer assinar o Pro.",
  },
  {
    q: "Quantas consultas gratuitas posso realizar?",
    a: "Cinco, no total. Elas não renovam a cada mês: são cinco consultas por conta, sem prazo para usar e sem cartão de crédito. Depois delas você escolhe um plano — e os documentos que você já gerou continuam acessíveis, sempre.",
  },
  {
    q: "O que acontece quando atinjo meu limite?",
    a: "Nada é interrompido ou perdido: consultas em andamento continuam, gravações não são apagadas e os documentos já gerados seguem acessíveis e exportáveis. Só o início de novas consultas fica bloqueado até você assinar o Pro, que não tem limite.",
  },
  {
    q: "Quais especialidades podem utilizar a MindMed?",
    a: "Todas as suportadas pela plataforma — de Clínica Médica e Cardiologia a Angiologia e Cirurgia Vascular, Pediatria e Geriatria. Os templates se ajustam ao formato que você já usa; se o seu modelo for muito específico, a gente monta ele com você.",
  },
  {
    q: "Qual é a diferença entre Free e Pro?",
    a: "O Free entrega a documentação clínica inteligente com 5 consultas gratuitas no total, sem renovação, e 10 solicitações ao MindChat por mês. O Pro libera o uso sem limites, os modelos personalizados, a telemedicina, o receituário completo e o suporte prioritário.",
  },
  {
    q: "Como funciona o plano anual?",
    a: "São R$ 2.990 por ano, cobrados integralmente em uma vez — o equivalente a R$ 249,17 por mês, dois meses grátis em relação a doze mensalidades de R$ 299. A renovação anual segue as condições apresentadas no checkout.",
  },
  {
    q: "Como utilizo meu cupom institucional?",
    a: "O código é enviado pelos canais oficiais da sua sociedade ou instituição. Você aplica o cupom no momento da assinatura, e o desconto entra direto no checkout. A condição institucional não é combinada com outros descontos.",
  },
  {
    q: "Posso cancelar minha assinatura?",
    a: "Sim, em dois cliques dentro da plataforma, a qualquer momento. Não tem ligação de retenção nem fidelidade. O acesso pago vale até o fim do período já contratado.",
  },
  {
    q: "O que acontece com meus documentos após o cancelamento?",
    a: "Eles continuam seus. Você mantém o acesso aos documentos gerados e pode exportá-los, respeitando as regras legais e contratuais de retenção. Cancelar uma assinatura não apaga prontuário nem documento clínico.",
  },
  {
    q: "Como meus dados são protegidos?",
    a: "Criptografia AES-256 em repouso e TLS 1.3 em trânsito, isolamento por usuário, hospedagem no Brasil e trilha de auditoria imutável de cada geração e cada alteração. Arquitetura desenhada segundo a LGPD.",
  },
  {
    q: "A MindMed substitui o médico?",
    a: "Não, e isso é uma decisão de projeto. A MindMed estrutura o que foi dito na consulta. Diagnóstico, prognóstico e conduta continuam sendo do médico — como determina a Resolução CFM 2.454/2026.",
  },
  {
    q: "Posso utilizar a MindMed junto ao meu prontuário atual?",
    a: "Sim. A MindMed gera o documento pronto para você colar, exportar ou baixar em PDF. Ela convive com o sistema que você já usa — não precisa trocar nada.",
  },
];

export function FAQMedicos() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-[48px] md:py-[100px] bg-white">
      <div className="container-inner max-w-[760px] mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <span className="eyebrow">Perguntas frequentes</span>
          <h2 className="h2 mt-4">O que os médicos mais perguntam</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className="bg-white rounded-[14px] overflow-hidden"
                style={{ border: "1px solid var(--border)" }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full text-left flex items-center justify-between gap-4 py-5 px-6 md:px-7"
                >
                  <span className="text-[15px] md:text-[16px] font-semibold">{f.q}</span>
                  <Check
                    size={18}
                    className="shrink-0 transition-transform"
                    style={{
                      transform: isOpen ? "rotate(45deg)" : "none",
                      color: "var(--primary)",
                    }}
                  />
                </button>
                <div
                  className="grid transition-all duration-300"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 md:px-7 pb-5 text-[15px] text-muted-foreground leading-[1.65]">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <CtaButton
            path="/cadastro"
            plan="mindmed_free"
            className="btn-primary min-h-[52px] text-[15px] px-6"
          >
            Começar gratuitamente
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
