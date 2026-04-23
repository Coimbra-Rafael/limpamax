import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function Cta() {
  return (
    <section
      id="contato"
      className="py-20 px-[5%] text-center"
      style={{
        background: "linear-gradient(135deg, #1a6fc4, #29c4a9)",
      }}
    >
      <div className="mx-auto max-w-[700px]">
        <h2 className="mb-4 text-[clamp(1.8rem,3.5vw,2.5rem)] font-black text-white">
          Pronto para ter um espaço impecável?
        </h2>
        <p
          className="mb-8 text-[1.1rem]"
          style={{ color: "rgba(255,255,255,0.85)" }}
        >
          Solicite seu orçamento grátis agora mesmo. Respondemos em menos de 5
          minutos!
        </p>
        <a
          href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento%20de%20limpeza."
          className="inline-flex items-center gap-2.5 rounded-lg bg-white px-9 py-3.5 font-bold text-[#1a6fc4] shadow-[0_4px_20px_rgba(0,0,0,0.15)] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
        >
          <WhatsAppIcon className="w-5 h-5 text-[#25d366]" />
          Falar no WhatsApp
        </a>
      </div>
    </section>
  );
}
