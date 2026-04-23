const services = [
  {
    icon: "🏠",
    iconBg: "#e8f4fd",
    title: "Limpeza Residencial",
    desc: "Faxina completa na sua casa com atenção a cada detalhe — da sala ao banheiro.",
    items: [
      "Limpeza geral de todos os cômodos",
      "Higienização de banheiros e cozinha",
      "Limpeza de janelas e espelhos",
      "Aspiração e limpeza de pisos",
      "Organização básica de ambientes",
    ],
  },
  {
    icon: "🚗",
    iconBg: "#e8fdf7",
    badge: "Popular",
    title: "Limpeza a Domicílio",
    desc: "Atendemos no endereço que você preferir, no horário que for mais conveniente.",
    items: [
      "Agendamento flexível de horário",
      "Equipe pontual e uniformizada",
      "Equipamentos e produtos inclusos",
      "Atendimento em apartamentos e casas",
      "Check-list entregue ao final",
    ],
  },
  {
    icon: "🏡",
    iconBg: "#fdf0e8",
    title: "Limpeza para Airbnb",
    desc: "Preparo rápido entre hóspedes com padrão hoteleiro para garantir 5 estrelas.",
    items: [
      "Limpeza completa pós-hóspede",
      "Troca de roupas de cama e banho",
      "Reposição de itens de cortesia",
      "Fotos do imóvel após limpeza",
      "Integração com calendário Airbnb",
    ],
  },
];

export default function Services() {
  return (
    <section id="servicos" className="bg-[#f4f7fb] py-24 px-[5%]">
      <div className="mx-auto max-w-[1100px]">
        {/* Header */}
        <div className="mb-14 text-center">
          <span className="mb-3 inline-block text-sm font-bold uppercase tracking-[1.5px] text-[#1a6fc4]">
            Nossos Serviços
          </span>
          <h2 className="mb-4 text-center text-[clamp(1.8rem,3.5vw,2.6rem)] font-black text-[#0f1c2e]">
            Limpeza sob medida para cada necessidade
          </h2>
          <p className="mx-auto max-w-[560px] text-center text-[1.05rem] text-slate-500">
            Escolha o plano ideal e deixe o resto com a gente. Equipe
            especializada, produtos de qualidade e resultado garantido.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-7">
          {services.map((s) => (
            <div
              key={s.title}
              className="relative overflow-hidden rounded-2xl bg-white p-9 shadow-[0_2px_16px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)]"
            >
              {s.badge && (
                <span className="absolute top-5 right-5 rounded-full bg-[#29c4a9] px-2.5 py-0.5 text-[0.72rem] font-bold uppercase tracking-wide text-[#0f1c2e]">
                  {s.badge}
                </span>
              )}
              <div
                className="mb-5 flex h-[60px] w-[60px] items-center justify-center rounded-[14px] text-[1.75rem]"
                style={{ background: s.iconBg }}
              >
                {s.icon}
              </div>
              <h3 className="mb-2 text-[1.2rem] font-bold text-[#0f1c2e]">
                {s.title}
              </h3>
              <p className="mb-5 text-[0.95rem] text-slate-500">{s.desc}</p>
              <ul className="list-none">
                {s.items.map((item) => (
                  <li key={item} className="relative py-[0.3rem] pl-5 text-[0.9rem] text-[#334155]">
                    <span className="absolute left-0 font-bold text-[#29c4a9]">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
