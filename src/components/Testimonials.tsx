import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  DoorOpen,
  Armchair,
  HeartHandshake,
  Users,
  Accessibility,
  Repeat,
} from "lucide-react";

const MOMENTS = [
  {
    icon: DoorOpen,
    title: "Recepção que acolhe",
    desc: "A porta de entrada é o primeiro cuidado. Receber cada pessoa com atenção, pelo nome e com tempo de ouvir — antes de qualquer prontuário ou fila — é o jeito da casa começar o atendimento.",
  },
  {
    icon: Armchair,
    title: "Espera com dignidade",
    desc: "A sala de espera não é um lugar de passagem esquecido. Ambientes limpos, calmos e organizados ajudam a reduzir a ansiedade de quem chega preocupado ou acompanhando alguém.",
  },
  {
    icon: HeartHandshake,
    title: "Humanização do cuidado",
    desc: "Tratar bem faz parte de tratar. A equipe busca explicar cada etapa em linguagem simples, respeitar o tempo do paciente e nunca reduzir uma pessoa ao seu diagnóstico.",
  },
  {
    icon: Users,
    title: "Acompanhantes bem-vindos",
    desc: "Família é parte da recuperação. Sempre que possível, o acompanhante é recebido e orientado — porque cuidar de quem cuida também é cuidado.",
  },
  {
    icon: Accessibility,
    title: "Acessibilidade e respeito",
    desc: "A Santa Casa existe para servir a todos. O atendimento busca incluir idosos, gestantes, pessoas com mobilidade reduzida e qualquer um que chegue, sem distinção.",
  },
  {
    icon: Repeat,
    title: "Continuidade do cuidado",
    desc: "O cuidado não termina na porta de saída. Retornos, orientações para casa e encaminhamentos mantêm o vínculo aberto para que a recuperação seja completa e segura.",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0.1, 0.85], [0, 1]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section
      ref={ref}
      id="experiencia"
      className="relative overflow-hidden bg-[#16291f] py-24 sm:py-32"
    >
      {/* Ambient */}
      <motion.div
        aria-hidden
        style={prefersReduced ? undefined : { y: glowY }}
        className="pointer-events-none absolute -left-24 top-1/4 h-[26rem] w-[26rem] rounded-full bg-[#8ba888]/10 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-10 h-[22rem] w-[22rem] rounded-full bg-[#a87e4a]/10 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky left intro */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.6, ease }}
                className="mb-4 flex items-center gap-3"
              >
                <span className="h-px w-8 bg-[#c39a64]" />
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#c39a64]">
                  Ambiente & Experiência
                </span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.7, ease, delay: 0.08 }}
                className="font-display text-[2rem] font-normal leading-[1.12] text-[#f6f1e7] sm:text-[2.8rem] lg:text-[3.1rem]"
              >
                O cuidado começa{" "}
                <span className="italic text-[#c39a64]">antes do tratamento.</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.7, ease, delay: 0.16 }}
                className="mt-5 max-w-md w-full text-[0.95rem] leading-relaxed text-[#e6e0d2]/80"
              >
                Tratamento se mede em exames e procedimentos. Cuidado se mede em
                gestos. Da recepção à alta, cada momento da passagem por aqui é
                pensado para que ninguém se sinta um número — e para que a
                tecnologia sirva ao conforto, nunca o contrário.
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-8 hidden items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 lg:flex"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#a87e4a]/15 text-[#c39a64]">
                  <HeartHandshake className="h-5 w-5" strokeWidth={2} />
                </span>
                <p className="text-[0.82rem] leading-snug text-[#e6e0d2]/75">
                  Uma Santa Casa de misericórdia existe para isso: cuidar de
                  quem chega, seja quem for, como se fosse de casa.
                </p>
              </motion.div>
            </div>
          </div>

          {/* Right — moments timeline */}
          <div className="relative lg:col-span-7">
            {/* Vertical line */}
            <div
              aria-hidden
              className="absolute left-5 top-2 bottom-2 w-px bg-white/10 sm:left-6"
            />
            <motion.div
              aria-hidden
              style={prefersReduced ? undefined : { scaleY: lineScaleY }}
              className="absolute left-5 top-2 bottom-2 w-px origin-top bg-gradient-to-b from-[#c39a64] via-[#a87e4a] to-transparent sm:left-6"
            />

            <ul className="space-y-5">
              {MOMENTS.map((m, i) => (
                <motion.li
                  key={m.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-8% 0px" }}
                  transition={{ duration: 0.55, ease, delay: (i % 2) * 0.06 }}
                  className="group relative pl-14 sm:pl-16"
                >
                  {/* Node */}
                  <span className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#1f3a2e] text-[#c39a64] shadow-lg transition-colors duration-300 group-hover:border-[#a87e4a] group-hover:bg-[#a87e4a] group-hover:text-[#1a201c] sm:h-12 sm:w-12">
                    <m.icon className="h-5 w-5" strokeWidth={2} />
                  </span>

                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#a87e4a]/30 group-hover:bg-white/[0.07] sm:p-6">
                    <h3 className="font-display text-[1.2rem] font-medium text-[#f6f1e7] sm:text-[1.35rem]">
                      {m.title}
                    </h3>
                    <p className="mt-2.5 text-[0.88rem] leading-relaxed text-[#e6e0d2]/75">
                      {m.desc}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
