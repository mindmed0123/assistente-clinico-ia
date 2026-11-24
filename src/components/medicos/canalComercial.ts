/** Canal comercial oficial para leads institucionais (B2B).
 *  Preencha WHATSAPP_NUMERO com DDI + DDD + número, sem espaços
 *  (ex.: "5511999999999"), para que os CTAs abram o WhatsApp.
 *  Enquanto estiver vazio, os CTAs usam o e-mail comercial. */
export const WHATSAPP_NUMERO = "5511958890212";
export const EMAIL_COMERCIAL = "mindmedcontato@gmail.com";

export function canalComercialHref(): string {
  if (WHATSAPP_NUMERO) {
    const texto = "Quero falar sobre a MindMed na minha instituição.";
    return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
  }
  const assunto = "Conversa com o time comercial MindMed";
  return `mailto:${EMAIL_COMERCIAL}?subject=${encodeURIComponent(assunto)}`;
}

export function canalComercialRotulo(): string {
  return WHATSAPP_NUMERO ? "WhatsApp" : EMAIL_COMERCIAL;
}
