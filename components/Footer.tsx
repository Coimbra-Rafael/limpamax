import WhatsAppIcon from "@/components/WhatsAppIcon";

type FooterLink = { label: string; href: string; whatsapp?: boolean };

const cols: { title: string; links: FooterLink[] }[] = [
  {
    title: "Serviços",
    links: [
      { label: "Limpeza Residencial", href: "#" },
      { label: "Limpeza a Domicílio", href: "#" },
      { label: "Limpeza para Airbnb", href: "#" },
      { label: "Faxina Pesada", href: "#" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Sobre Nós", href: "#" },
      { label: "Como Funciona", href: "#como-funciona" },
      { label: "Depoimentos", href: "#depoimentos" },
      { label: "Blog", href: "#" },
    ],
  },
  {
    title: "Contato",
    links: [
      { label: "WhatsApp", href: "https://wa.me/5511999999999", whatsapp: true },
      { label: "Instagram", href: "#" },
      { label: "E-mail", href: "#" },
      { label: "Área de Atendimento", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer style={{ background: "#0a1422" }} className="px-[5%] pt-12 pb-6">
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <span className="text-[1.3rem] font-black tracking-tight text-[#1a6fc4]">
              Limpa<span className="text-[#29c4a9]">Max</span>
            </span>
            <p
              className="mt-3 max-w-[240px] text-[0.88rem] leading-[1.65]"
              style={{ color: "rgba(255,255,255,0.45)" }}
            >
              Serviços de limpeza profissional para residências, domicílios e
              Airbnb desde 2020.
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-[0.9rem] font-bold uppercase tracking-[0.8px] text-white">
                {col.title}
              </h4>
              <ul className="list-none space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-[0.88rem] transition-colors hover:text-[#29c4a9]"
                      style={{ color: "rgba(255,255,255,0.45)" }}
                    >
                      {link.whatsapp && (
                        <WhatsAppIcon className="w-3.5 h-3.5 text-[#25d366]" />
                      )}
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-2 border-t pt-5"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          <p
            className="text-[0.8rem]"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            © 2026 LimpaMax. Todos os direitos reservados.
          </p>
          <p
            className="text-[0.8rem]"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            Política de Privacidade · Termos de Uso
          </p>
        </div>
      </div>
    </footer>
  );
}
