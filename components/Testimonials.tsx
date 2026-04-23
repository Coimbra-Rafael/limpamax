const reviews = [
  {
    initials: "AM",
    name: "Ana Martins",
    location: "Anfitriã Airbnb, São Paulo",
    text: '"Contratei para o meu Airbnb e foi a melhor decisão. A equipe é super rápida, deixa tudo perfeito e ainda manda fotos. Minhas notas subiram para 5 estrelas!"',
  },
  {
    initials: "RC",
    name: "Roberto Carvalho",
    location: "Cliente Residencial, Campinas",
    text: '"Uso toda semana o serviço a domicílio e nunca tive um problema. Chegam no horário, tratam minha casa com cuidado e são super educados. Recomendo muito!"',
  },
  {
    initials: "JP",
    name: "Juliana Pereira",
    location: "Cliente Residencial, Rio de Janeiro",
    text: '"Fiz uma faxina pesada antes de uma festa e ficou incrível. Cada canto da casa brilhando. Preço justo, atendimento ótimo. Com certeza vou chamar de novo!"',
  },
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="bg-[#f4f7fb] py-24 px-[5%]">
      <div className="mx-auto max-w-[1100px]">
        {/* Header */}
        <div className="mb-14 text-center">
          <span className="text-sm font-bold uppercase tracking-[1.5px] text-[#1a6fc4]">
            Depoimentos
          </span>
          <h2 className="mt-2 mb-4 text-center text-[clamp(1.8rem,3.5vw,2.6rem)] font-black text-[#0f1c2e]">
            O que nossos clientes dizem
          </h2>
          <p className="mx-auto max-w-[560px] text-center text-[1.05rem] text-slate-500">
            Mais de 1.200 clientes já confiaram na LimpaMax. Veja o que eles
            falam.
          </p>
        </div>

        {/* Reviews */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="rounded-2xl bg-white p-7 shadow-[0_2px_12px_rgba(0,0,0,0.05)]"
            >
              <div className="mb-3 text-base text-amber-400">★★★★★</div>
              <p className="mb-5 text-[0.95rem] italic leading-[1.7] text-[#334155]">
                {r.text}
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full text-[0.95rem] font-bold text-white"
                  style={{
                    background: "linear-gradient(135deg, #1a6fc4, #29c4a9)",
                  }}
                >
                  {r.initials}
                </div>
                <div>
                  <strong className="block text-[0.9rem] font-bold text-[#0f1c2e]">
                    {r.name}
                  </strong>
                  <span className="text-[0.8rem] text-slate-400">
                    {r.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
