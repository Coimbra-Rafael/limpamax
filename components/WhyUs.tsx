"use client";

import { useRef, useState, useEffect, useCallback } from "react";

const features = [
  {
    icon: "🔐",
    title: "Equipe Verificada",
    desc: "Todos os profissionais passam por checagem de antecedentes e treinamento antes de atender.",
  },
  {
    icon: "🌿",
    title: "Produtos Eco-Friendly",
    desc: "Utilizamos produtos de limpeza biodegradáveis, seguros para crianças, animais e meio ambiente.",
  },
  {
    icon: "⏱️",
    title: "Pontualidade Garantida",
    desc: "Se atrasar mais de 15 minutos, você recebe 10% de desconto no serviço, sem burocracia.",
  },
  {
    icon: "🔄",
    title: "Satisfação ou Refazemos",
    desc: "Não ficou satisfeito? Voltamos para refazer sem custo adicional. Sem discussão.",
  },
  {
    icon: "📱",
    title: "Gestão pelo Celular",
    desc: "Agende, acompanhe e avalie tudo pelo WhatsApp ou pelo nosso app. Simples assim.",
  },
  {
    icon: "🛡️",
    title: "Seguro contra Danos",
    desc: "Contamos com seguro de responsabilidade civil para cobertura de eventuais danos ao imóvel.",
  },
];

const AUTO_INTERVAL = 3500;
const TRANSITION_MS = 500;
const GAP = 24;

export default function WhyUs() {
  const firstCardRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [current, setCurrent] = useState(0);
  const [animated, setAnimated] = useState(true);
  const [perView, setPerView] = useState(3);
  const [cardWidth, setCardWidth] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  // Track = left clones (last perView) + real cards + right clones (first perView)
  const displayed = [...features.slice(-perView), ...features, ...features.slice(0, perView)];
  const maxReal = features.length - perView;
  const trackPos = current + perView; // offset by left clone count

  /* ---------- responsive perView ---------- */
  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024) setPerView(3);
      else if (window.innerWidth >= 640) setPerView(2);
      else setPerView(1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  /* clamp current on resize */
  useEffect(() => {
    setCurrent((c) => Math.min(c, Math.max(0, features.length - perView)));
  }, [perView]);

  /* ---------- measure first card width ---------- */
  useEffect(() => {
    const card = firstCardRef.current;
    if (!card) return;
    const obs = new ResizeObserver(() => setCardWidth(card.offsetWidth));
    obs.observe(card);
    return () => obs.disconnect();
  }, []);

  /* ---------- silent jump when entering clone region ---------- */
  useEffect(() => {
    if (current <= features.length - 1) return;
    // We're showing clones — wait for transition, then jump silently to real start
    const t = setTimeout(() => {
      setAnimated(false);
      setCurrent(0);
    }, TRANSITION_MS);
    return () => clearTimeout(t);
  }, [current]);

  // Re-enable animation one frame after the silent jump
  useEffect(() => {
    if (animated) return;
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => setAnimated(true))
    );
    return () => cancelAnimationFrame(id);
  }, [animated]);

  /* ---------- auto-play ---------- */
  const startTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((c) => c + 1);
      setAnimKey((k) => k + 1);
    }, AUTO_INTERVAL);
  }, []);

  useEffect(() => {
    if (paused) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    startTimer();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [paused, startTimer]);

  /* ---------- manual navigation ---------- */
  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(maxReal, index));
      setAnimated(true);
      setCurrent(clamped);
      setAnimKey((k) => k + 1);
      startTimer();
    },
    [maxReal, startTimer]
  );

  const prev = () => goTo(current <= 0 ? maxReal : current - 1);
  const next = () => goTo(current >= maxReal ? 0 : current + 1);

  const translateX = cardWidth > 0 ? -(current * (cardWidth + GAP)) : 0;
  // Active dot: when in clone region, highlight dot 0
  const activeDot = current > maxReal ? 0 : current;

  return (
    <section
      className="py-24 px-[5%]"
      style={{ background: "#0f1c2e" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1100px]">
        {/* Header */}
        <div className="mb-14 text-center">
          <span className="text-sm font-bold uppercase tracking-[1.5px] text-[#29c4a9]">
            Por que a LimpaMax?
          </span>
          <h2 className="mt-2 mb-4 text-[clamp(1.8rem,3.5vw,2.6rem)] font-black text-white">
            Diferenciais que fazem a diferença
          </h2>
          <p className="mx-auto max-w-[560px] text-[1.05rem]"
            style={{ color: "rgba(255,255,255,0.6)" }}>
            Não somos só uma faxina — somos uma experiência de tranquilidade e confiança.
          </p>
        </div>

        {/* Carousel wrapper */}
        <div className="relative">
          {/* Left arrow */}
          <button onClick={prev} aria-label="Anterior"
            className="absolute -left-5 top-1/2 z-10 -translate-y-1/2
              flex h-11 w-11 items-center justify-center rounded-full
              bg-white/10 text-white shadow-lg backdrop-blur-sm
              transition-all hover:bg-[#29c4a9] hover:scale-110 active:scale-95">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="h-4 w-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Track */}
          <div className="overflow-hidden rounded-xl">
            <div
              className="flex"
              style={{
                gap: GAP,
                transform: `translateX(${translateX}px)`,
                transition: animated ? `transform ${TRANSITION_MS}ms ease-in-out` : "none",
              }}
            >
              {displayed.map((f, i) => (
                <div
                  key={`${f.title}-${i}`}
                  ref={i === 0 ? firstCardRef : undefined}
                  className="flex-shrink-0 rounded-xl p-7
                    bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)]
                    hover:bg-[rgba(255,255,255,0.08)] transition-colors duration-200
                    w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                >
                  <div className="mb-3 text-[1.75rem]">{f.icon}</div>
                  <h3 className="mb-1.5 text-base font-bold text-white">{f.title}</h3>
                  <p className="text-[0.88rem]" style={{ color: "rgba(255,255,255,0.55)" }}>
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right arrow */}
          <button onClick={next} aria-label="Próximo"
            className="absolute -right-5 top-1/2 z-10 -translate-y-1/2
              flex h-11 w-11 items-center justify-center rounded-full
              bg-white/10 text-white shadow-lg backdrop-blur-sm
              transition-all hover:bg-[#29c4a9] hover:scale-110 active:scale-95">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="h-4 w-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {Array.from({ length: maxReal + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Ir para item ${i + 1}`}
              className={`relative h-2 rounded-full overflow-hidden transition-all duration-300
                ${i === activeDot ? "w-8 bg-white/20" : "w-2 bg-white/30 hover:bg-white/50"}`}
            >
              {i === activeDot && (
                <span
                  key={animKey}
                  className="absolute inset-0 rounded-full bg-[#29c4a9] origin-left"
                  style={{
                    animation: paused
                      ? "none"
                      : `carousel-progress ${AUTO_INTERVAL}ms linear forwards`,
                  }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
