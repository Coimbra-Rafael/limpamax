import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative flex min-h-[90vh] items-center overflow-hidden px-[5%] py-20"
      style={{
        background: "linear-gradient(135deg, #0f1c2e 0%, #1a3a5c 60%, #0f3460 100%)",
      }}
    >
      {/* Decorative blobs */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-[600px] w-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(41,196,169,0.15) 0%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-12 left-[10%] h-[400px] w-[400px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(26,111,196,0.2) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-[620px]">
        {/* Badge */}
        <span
          className="mb-6 inline-block rounded-full px-4 py-1.5 text-sm font-semibold tracking-wide text-[#29c4a9]"
          style={{
            background: "rgba(41,196,169,0.15)",
            border: "1px solid rgba(41,196,169,0.4)",
          }}
        >
          ✦ Limpeza Profissional de Confiança
        </span>

        <h1 className="mb-5 text-[clamp(2.2rem,5vw,3.6rem)] font-black leading-[1.15] text-white">
          Seu espaço{" "}
          <em className="not-italic text-[#29c4a9]">impecável</em>, sem esforço
          nenhum
        </h1>

        <p
          className="mb-8 max-w-[500px] text-lg"
          style={{ color: "rgba(255,255,255,0.75)" }}
        >
          Faxina residencial, a domicílio e para Airbnb com equipe treinada,
          produtos premium e pontualidade garantida.
        </p>

        <div className="flex flex-wrap gap-4">
          <Link
            href="#contato"
            className="rounded-lg px-8 py-3.5 font-bold text-[#0f1c2e] transition-all hover:-translate-y-0.5"
            style={{
              background: "#29c4a9",
              boxShadow: "0 4px 20px rgba(41,196,169,0.4)",
            }}
          >
            Agendar Agora
          </Link>
          <Link
            href="#servicos"
            className="rounded-lg px-8 py-3.5 font-semibold text-white transition-all hover:bg-white/10"
            style={{ border: "2px solid rgba(255,255,255,0.3)" }}
          >
            Ver Serviços
          </Link>
        </div>

        {/* Stats */}
        <div
          className="mt-12 flex flex-wrap gap-10 border-t pt-8"
          style={{ borderColor: "rgba(255,255,255,0.1)" }}
        >
          {[
            { value: "1.200+", label: "Clientes Felizes" },
            { value: "98%", label: "Satisfação" },
            { value: "5 anos", label: "de Experiência" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <strong className="block text-[1.8rem] font-black text-white">
                {s.value}
              </strong>
              <span
                className="text-xs uppercase tracking-wide"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
