const steps = [
  {
    n: "1",
    title: "Escolha o Serviço",
    desc: "Selecione entre faxina residencial, a domicílio ou Airbnb conforme sua necessidade.",
  },
  {
    n: "2",
    title: "Receba o Orçamento",
    desc: "Enviamos um orçamento rápido e sem compromisso direto no seu WhatsApp.",
  },
  {
    n: "3",
    title: "Confirme o Agendamento",
    desc: "Escolha a data e horário ideal. Nossa equipe será pontual e preparada.",
  },
  {
    n: "4",
    title: "Aproveite o Resultado",
    desc: "Relaxe enquanto transformamos seu espaço. Satisfação garantida ou refazemos.",
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-white py-24 px-[5%]">
      <div className="mx-auto max-w-[1000px]">
        {/* Header */}
        <div className="mb-14 text-center">
          <span className="text-sm font-bold uppercase tracking-[1.5px] text-[#1a6fc4]">
            Como Funciona
          </span>
          <h2 className="mt-2 mb-4 text-center text-[clamp(1.8rem,3.5vw,2.6rem)] font-black text-[#0f1c2e]">
            Simples e rápido em 4 passos
          </h2>
          <p className="mx-auto max-w-[560px] text-center text-[1.05rem] text-slate-500">
            Contratar nossa equipe é fácil. Veja como o processo funciona do
            início ao fim.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.n} className="flex flex-col items-center p-6 text-center">
              <div
                className="mb-4 flex h-14 w-14 items-center justify-center rounded-full text-[1.3rem] font-black text-white"
                style={{
                  background: "linear-gradient(135deg, #1a6fc4, #29c4a9)",
                }}
              >
                {step.n}
              </div>
              <h3 className="mb-2 text-[1.05rem] font-bold text-[#0f1c2e]">
                {step.title}
              </h3>
              <p className="text-[0.9rem] text-slate-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
