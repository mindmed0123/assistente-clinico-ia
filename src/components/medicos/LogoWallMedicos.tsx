import sbacvLogo from "@/assets/sbacv-logo.jpg.asset.json";

/**
 * Instituições com logotipo aprovado para divulgação.
 * Para incluir um novo parceiro basta adicionar a entrada —
 * sem alterar o layout da seção.
 */
const INSTITUICOES = [
  {
    nome: "SBACV — Sociedade Brasileira de Angiologia e de Cirurgia Vascular",
    logo: sbacvLogo.url,
    alt: "SBACV — Sociedade Brasileira de Angiologia e de Cirurgia Vascular",
    url: "https://sbacv.org.br",
    autorizada: true,
  },
];

export function LogoWallMedicos() {
  const exibidas = INSTITUICOES.filter((i) => i.autorizada);

  return (
    <section id="parceiros" className="py-[48px] md:py-[96px] bg-white">
      <div className="container-inner">
        <div className="max-w-[760px]">
          <div className="eyebrow-muted">Autoridade institucional</div>
          <h2 className="h2 mt-4 text-ink">
            Construindo o futuro da medicina <em>ao lado de grandes instituições.</em>
          </h2>
        </div>

        {exibidas.length > 0 ? (
          <div className="mt-8 md:mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {exibidas.map((i) => {
              const conteudo = (
                <div
                  className="h-full rounded-2xl px-6 py-8 md:px-8 md:py-10 flex items-center justify-center transition-colors"
                  style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
                >
                  <img
                    src={i.logo}
                    alt={i.alt}
                    loading="lazy"
                    className="w-full max-w-[220px] h-auto object-contain"
                  />
                </div>
              );
              return i.url ? (
                <a
                  key={i.nome}
                  href={i.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full"
                >
                  {conteudo}
                </a>
              ) : (
                <div key={i.nome} className="h-full">
                  {conteudo}
                </div>
              );
            })}
          </div>
        ) : null}

        <p className="mt-6 text-[13px] leading-[1.6] text-muted-foreground max-w-[720px]">
          Sociedades médicas, associações, sindicatos, hospitais e clínicas.
          A estrutura está pronta para receber novos parceiros — o SINDMEPA
          entra assim que a autorização de divulgação for formalizada.
          Nenhum logotipo é publicado sem autorização da instituição.
        </p>
      </div>
    </section>
  );
}
