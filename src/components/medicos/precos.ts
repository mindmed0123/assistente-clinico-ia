/** Fonte única dos valores do MindMed Pro usados em cálculos da landing.
 *  Devem refletir os preços ativos no Stripe. */
export const PRO_MENSAL = 299;
export const PRO_ANUAL = 2990;

/** Equivalente mensal do plano anual. */
export const PRO_ANUAL_EQUIV_MES = PRO_ANUAL / 12;

/** Economia do anual frente a doze mensalidades. */
export const ECONOMIA_ANUAL = PRO_MENSAL * 12 - PRO_ANUAL;

/** Mensalidades que deixam de ser pagas no anual. */
export const MESES_GRATIS = 12 - PRO_ANUAL / PRO_MENSAL;

/** Franquia do Free: total por conta, sem renovação. */
export const CONSULTAS_GRATUITAS = 5;

/** Custo MindMed por consulta no plano anual. */
export function custoPorConsulta(consultasMes: number): number {
  return consultasMes > 0 ? PRO_ANUAL / 12 / consultasMes : 0;
}

export function brl(n: number, casas = 2): string {
  return n.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  });
}
