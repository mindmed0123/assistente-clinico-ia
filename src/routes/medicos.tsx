import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { trackViewContent } from "@/lib/pixel";
import { HeaderMedicos } from "@/components/medicos/HeaderMedicos";
import { HeroMedicos } from "@/components/medicos/HeroMedicos";
import { LogoWallMedicos } from "@/components/medicos/LogoWallMedicos";
import { NumerosMedicos } from "@/components/medicos/NumerosMedicos";
import { DemoProdutoMedicos } from "@/components/medicos/DemoProdutoMedicos";
import { FuncionalidadesMedicos } from "@/components/medicos/FuncionalidadesMedicos";
import { MindChatMedicos } from "@/components/medicos/MindChatMedicos";
import { EspecialidadesMedicos } from "@/components/medicos/EspecialidadesMedicos";
import { SimuladorMedicos } from "@/components/medicos/SimuladorMedicos";
import { DepoimentosMedicos } from "@/components/medicos/DepoimentosMedicos";
import { ContagemCFM } from "@/components/medicos/ContagemCFM";
import { SecurityMedicos } from "@/components/medicos/SecurityMedicos";
import { CustoMedicos } from "@/components/medicos/CustoMedicos";
import { PricingMedicos } from "@/components/medicos/PricingMedicos";
import { BeneficiosInstitucionais } from "@/components/medicos/BeneficiosInstitucionais";
import { SolucoesInstitucionais } from "@/components/medicos/SolucoesInstitucionais";
import { FAQMedicos } from "@/components/medicos/FAQMedicos";
import { FinalCTAMedicos } from "@/components/medicos/FinalCTAMedicos";
import { FooterMedicos } from "@/components/medicos/FooterMedicos";
import { StickyCtaMedicos } from "@/components/medicos/StickyCtaMedicos";

const TITLE = "MindMed | Inteligência Artificial para Médicos e Documentação Clínica";
const DESC =
  "Transforme sua rotina médica com a MindMed. Documentação clínica inteligente, assistência médica por IA e produtividade. Comece gratuitamente, sem cartão de crédito.";
const OG_IMAGE = "https://mindmed.online/og-medicos.jpg";

export const Route = createFileRoute("/medicos")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "https://mindmed.online/medicos" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: "https://mindmed.online/medicos" }],
  }),
  component: MedicosPage,
});

function MedicosPage() {
  useEffect(() => {
    trackViewContent("landing_medicos");
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground pb-[124px] md:pb-0">
      <HeaderMedicos />
      <HeroMedicos />
      <LogoWallMedicos />
      <NumerosMedicos />
      <DemoProdutoMedicos />
      <FuncionalidadesMedicos />
      <MindChatMedicos />
      <EspecialidadesMedicos />
      <SimuladorMedicos />
      <DepoimentosMedicos />
      <ContagemCFM />
      <SecurityMedicos />
      <CustoMedicos />
      <PricingMedicos />
      <BeneficiosInstitucionais />
      <SolucoesInstitucionais />
      <FAQMedicos />
      <FinalCTAMedicos />
      <FooterMedicos />
      <StickyCtaMedicos />
    </main>
  );
}
