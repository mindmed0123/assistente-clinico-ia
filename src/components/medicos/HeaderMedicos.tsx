import { useState } from "react";
import { Menu, X } from "lucide-react";
import mindmedLogo from "@/assets/mindmed-logo.png.asset.json";
import { CtaButton } from "@/components/CtaButton";
import { CTA_LABEL } from "./CtaMedicos";

const nav = [
  { label: "Funcionalidades", href: "#funcionalidades" },
  { label: "Especialidades", href: "#especialidades" },
  { label: "Parceiros", href: "#parceiros" },
  { label: "Segurança", href: "#seguranca" },
  { label: "Planos", href: "#planos" },
];

/** Header premium: logo, navegação por seções, Entrar e CTA de cadastro.
 *  No mobile: menu compacto + CTA fixo (StickyCtaMedicos). */
export function HeaderMedicos() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50"
      style={{
        background: "rgba(255,255,255,0.88)",
        backdropFilter: "blur(18px) saturate(140%)",
        WebkitBackdropFilter: "blur(18px) saturate(140%)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="container-inner w-full h-[60px] flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2 select-none">
          <img src={mindmedLogo.url} alt="MindMed" className="h-7 w-7 shrink-0 object-contain" />
          <span className="truncate text-[15px] font-semibold tracking-tight text-ink">MindMed</span>
        </div>

        <nav className="hidden lg:flex items-center gap-6">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-[13.5px] text-muted-foreground transition-colors hover:text-ink"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <a
            href="https://acesso.mindmed.online/login"
            className="btn-ghost text-[13.5px] px-3"
          >
            Entrar
          </a>
          <CtaButton
            path="/cadastro"
            plan="mindmed_free"
            className="btn-primary shrink-0 text-[13px] px-4 min-h-[44px] py-0"
          >
            <span className="hidden md:inline">{CTA_LABEL}</span>
            <span className="md:hidden">Começar grátis</span>
          </CtaButton>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="sm:hidden w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
          style={{ border: "1px solid var(--border)" }}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open ? (
        <div
          className="sm:hidden border-t border-border bg-white"
          style={{ boxShadow: "0 20px 40px -20px rgba(11,18,32,0.25)" }}
        >
          <nav className="container-inner py-4 flex flex-col gap-1">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="py-3 text-[15px] text-ink border-b border-border last:border-b-0"
              >
                {n.label}
              </a>
            ))}
            <a
              href="https://acesso.mindmed.online/login"
              onClick={() => setOpen(false)}
              className="py-3 text-[15px] text-ink border-b border-border"
            >
              Entrar
            </a>
            <CtaButton
              path="/cadastro"
              plan="mindmed_free"
              className="btn-primary w-full min-h-[52px] text-[15px] mt-4"
            >
              {CTA_LABEL}
            </CtaButton>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
