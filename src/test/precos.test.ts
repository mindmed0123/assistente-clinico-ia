import { describe, expect, it } from "vitest";
import {
  CONSULTAS_GRATUITAS,
  ECONOMIA_ANUAL,
  MESES_GRATIS,
  PRO_ANUAL,
  PRO_ANUAL_EQUIV_MES,
  PRO_MENSAL,
  brl,
  custoPorConsulta,
} from "@/components/medicos/precos";

describe("preços do MindMed Pro", () => {
  it("mensal é R$ 299 e anual é R$ 2.990", () => {
    expect(PRO_MENSAL).toBe(299);
    expect(PRO_ANUAL).toBe(2990);
  });

  it("equivalente mensal do anual é R$ 249,17", () => {
    expect(brl(PRO_ANUAL_EQUIV_MES)).toBe("249,17");
  });

  it("anual economiza R$ 598, exatamente 2 meses grátis", () => {
    expect(ECONOMIA_ANUAL).toBe(598);
    expect(MESES_GRATIS).toBe(2);
  });

  it("simulador: custo por consulta = 2.990 ÷ 12 ÷ consultas do mês", () => {
    expect(brl(custoPorConsulta(12 * 22))).toBe("0,94");
    expect(custoPorConsulta(0)).toBe(0);
  });

  it("franquia gratuita é de 5 consultas", () => {
    expect(CONSULTAS_GRATUITAS).toBe(5);
  });
});
