import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Phone, MessageCircle, Clock, Stethoscope, Activity } from "lucide-react";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      ref={ref}
      className="relative flex min-h-[calc(100svh-5.25rem)] items-center overflow-hidden bg-[#1f3a2e] pt-4 pb-40 sm:pt-10 sm:pb-44"
    >
      {/* Ambient layers */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        aria-hidden
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#1f3a2e] via-[#16291f] to-[#1f3a2e]" />
        <div className="absolute -left-32 top-1/4 h-[28rem] w-[28rem] rounded-full bg-[#8ba888]/10 blur-[120px]" />
        <div className="absolute -right-24 bottom-0 h-[24rem] w-[24rem] rounded-full bg-[#a87e4a]/12 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(#f6f1e7 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
      </motion.div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 md:grid-cols-12 md:gap-10 lg:gap-12 lg:px-12">
        {/* Left — thesis */}
        <motion.div style={{ y: textY }} className="md:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-[#c39a64]" />
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#c39a64]">
              Hospital · Abre Campo — MG
            </span>
          </motion.div>

          <h1 className="font-display font-normal text-[#f6f1e7] text-[1.85rem] sm:text-[2.5rem] lg:text-[3rem]">
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.08 }}
              className="block leading-[1.05]"
            >
              Cuidar de quem precisa,
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.18 }}
              className="block italic leading-[1.05] text-[#c39a64]"
            >
              desde sempre.
            </motion.span>
          </h1>

          {/* Heartbeat underline */}
          <motion.svg
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            viewBox="0 0 600 40"
            className="mt-5 h-8 w-full max-w-md"
            aria-hidden
          >
            <motion.path
              d="M0 20 H180 L200 6 L220 34 L240 12 L255 20 H600"
              fill="none"
              stroke="#a87e4a"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.55, duration: 1.4, ease: "easeInOut" }}
            />
          </motion.svg>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.32 }}
            className="mt-6 max-w-xl w-full text-[0.98rem] leading-relaxed text-[#e6e0d2]/85 sm:text-[1.05rem]"
          >
            A Santa Casa de Abre Campo — Hospital Nossa Senhora da Conceição
            reúne tradição de misericórdia e medicina humana para acolher cada
            pessoa com atenção, respeito e cuidado que vai além do tratamento.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.42 }}
            className="mt-7 relative z-10 flex flex-row flex-wrap items-center gap-3"
          >
            <a
              href="tel:+553138722068"
              className="group flex cursor-pointer items-center gap-2.5 rounded-full bg-[#a87e4a] px-6 py-3.5 font-semibold text-[#1a201c] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c39a64] hover:shadow-xl"
            >
              <Phone className="h-4 w-4" strokeWidth={2.4} />
              Ligar (31) 3872-2068
            </a>
            <a
              href="https://wa.me/553138722068"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-white/40 bg-white/10 px-6 py-3.5 font-semibold text-[#f6f1e7] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c39a64] hover:bg-white/15"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.4} />
              Falar no WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-5 hidden items-center gap-2 text-[0.78rem] text-[#e6e0d2]/70 sm:flex"
          >
            <Clock className="h-4 w-4 text-[#c39a64]" />
            Atendimento e informações por telefone em horário comercial.
          </motion.div>
        </motion.div>

        {/* Right — institutional card */}
        <motion.div
          style={{ y: cardY }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.3 }}
          className="md:col-span-5"
        >
          <div className="relative rounded-2xl border border-white/15 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-md sm:p-8">
            <div className="absolute -top-3 left-6 rounded-full bg-[#a87e4a] px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-[#1a201c]">
              A Casa
            </div>

            <p className="font-display text-[1.35rem] leading-snug text-[#f6f1e7] sm:text-[1.55rem]">
              Uma instituição de saúde enraizada na comunidade, feita para
              servir a todos.
            </p>

            <div className="mt-6 space-y-4">
              {[
                {
                  icon: Stethoscope,
                  title: "Várias especialidades",
                  desc: "Clínica médica, pediatria, maternidade, cirurgia e mais — em um só lugar.",
                },
                {
                  icon: Activity,
                  title: "Cuidado contínuo",
                  desc: "Acompanhamento do primeiro atendimento à recuperação, com olhar humano.",
                },
                {
                  icon: HeartPulse,
                  title: "Tradição de misericórdia",
                  desc: "Uma Santa Casa que existe para cuidar — independente de quem chega.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#8ba888]/15 text-[#c39a64]">
                    <item.icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <div>
                    <p className="text-[0.92rem] font-semibold text-[#f6f1e7]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[0.82rem] leading-relaxed text-[#e6e0d2]/75">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="text-[0.72rem] uppercase tracking-[0.18em] text-[#c39a64]">
                Abre Campo — Minas Gerais
              </p>
              <p className="mt-1 text-[0.85rem] text-[#e6e0d2]/80">
                Atendimento telefônico: (31) 3872-2068
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function HeartPulse({ className, strokeWidth }: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3.5 12.5h4l2-6 3 12 2.5-6h6" />
    </svg>
  );
}
