import sbacvLogo from "@/assets/sbacv-logo.jpg.asset.json";

/**
 * Central de benefícios institucionais.
 * Não publica valores negociados nem códigos promocionais restritos:
 * a condição é aplicada por cupom no checkout, enviado pelos canais
 * oficiais de cada instituição.
 */
const instituicoes = [
  {
    sigla: "SBACV",
    nome: "Sociedade Brasileira de Angiologia e de Cirurgia Vascular",
    logo: sbacvLogo.url,
    especialidade: "Angiologia e Cirurgia Vascular",
    beneficio:
      "Médicos associados têm acesso à plataforma em condição exclusiva, negociada diretamente com a sociedade.",
    elegibilidade: "Elegibilidade validada pela sociedade. O código é enviado pelos canais oficiais da SBACV aos associados.",
    url: "https://sbacv.org.br",
  },
];

export function BeneficiosInstitucionais() {
  return (
    <section id="beneficios" className="py-[56px] md:py-[120px] bg-white">
      <div className="container-inner">
        <div className="max-w-[760px]">
          <div className="eyebrow">Central de benefícios</div>
          <h2 className="h2 mt-4 text-ink">
            Sua instituição <em>pode oferecer condições exclusivas.</em>
          </h2>
          <p className="lede mt-5 max-w-[680px]">
            A MindMed mantém parcerias com sociedades médicas, sindicatos e
            instituições de saúde para ampliar o acesso à inteligência
            artificial na medicina.
          </p>
        </div>

        <div className="mt-8 md:mt-12 grid md:grid-cols-2 gap-4 md:gap-5">
          {instituicoes.map((i) => (
            <div
              key={i.sigla}
              className="rounded-2xl p-6 md:p-8 flex flex-col"
              style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
            >
              <div
                className="rounded-xl bg-white px-5 py-6 flex items-center justify-center"
                style={{ border: "1px solid var(--border)" }}
              >
                <img
                  src={i.logo}
                  alt={`${i.sigla} — ${i.nome}`}
                  loading="lazy"
                  className="w-full max-w-[200px] h-auto object-contain"
                />
              </div>

              <div className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted-foreground">
                {i.especialidade}
              </div>
              <h3 className="h3 mt-2 text-ink">{i.nome}</h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-muted-foreground">
                {i.beneficio}
              </p>
              <p className="mt-3 text-[13px] leading-[1.6] text-ink-3">
                {i.elegibilidade}
              </p>

              {i.url ? (
                <a
                  href={i.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 text-[13.5px] font-medium"
                  style={{ color: "var(--primary)" }}
                >
                  Canais oficiais da {i.sigla} →
                </a>
              ) : null}
            </div>
          ))}
        </div>

        <div
          className="mt-6 rounded-2xl p-6 md:p-8"
          style={{ border: "1px solid var(--primary-mid)", background: "var(--primary-light)" }}
        >
          <p className="text-[14.5px] md:text-[15px] leading-[1.7] text-ink-3">
            <span className="font-semibold text-ink">Já possui um cupom?</span>{" "}
            Aplique seu benefício no momento da assinatura — o desconto entra no
            checkout, sem necessidade de contato prévio. A condição
            institucional não é combinada com outros descontos.
          </p>
        </div>

        <p className="mt-5 text-[12.5px] leading-[1.6] text-muted-foreground max-w-[720px]">
          A estrutura está pronta para receber novas instituições — o SINDMEPA
          entra assim que a divulgação for autorizada. Não publicamos códigos
          promocionais restritos nem valores negociados sem autorização.
        </p>
      </div>
    </section>
  );
}
