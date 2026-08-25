import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Activity, ShieldCheck, Microscope, Cpu } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const POINTS = [
  {
    icon: Microscope,
    title: "Diagnóstico por imagem",
    desc: "Equipamentos de radiologia e exames de imagem que ajudam a equipe a decidir com precisão o próximo passo de cada caso.",
  },
  {
    icon: Cpu,
    title: "Tecnologia atualizada",
    desc: "Instrumentos e aparelhos mantidos em conformidade com os protocolos de segurança e biossegurança do setor.",
  },
  {
    icon: ShieldCheck,
    title: "Protocolos de segurança",
    desc: "Rotinas de higienização, controle de infecção e manuseio de equipamentos que protegem pacientes e profissionais.",
  },
  {
    icon: Activity,
    title: "Cuidado integrado",
    desc: "Exame, diagnóstico e tratamento conversam entre si — para que nenhuma informação importante se perca no caminho.",
  },
];

export default function Infrastructure() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const badgeY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section
      ref={ref}
      id="estrutura"
      className="relative overflow-hidden bg-[#1f3a2e] py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-10 h-[30rem] w-[30rem] rounded-full bg-[#a87e4a]/10 blur-[130px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease }}
            className="relative order-1 lg:order-none"
          >
            <div className="relative h-[22rem] w-full overflow-hidden rounded-2xl shadow-2xl sm:h-[30rem]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#16291f] via-[#1f3a2e] to-[#16291f]" />
              <motion.svg
                viewBox="0 0 800 600"
                preserveAspectRatio="xMidYMid slice"
                style={{ y: imgY }}
                className="absolute inset-0 h-full w-full"
                aria-hidden
              >
                {/* Faint grid */}
                <defs>
                  <pattern id="infra-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M0 20 H40 M20 0 V40" stroke="#8ba888" strokeWidth="0.5" fill="none" />
                  </pattern>
                  <linearGradient id="cross-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#c39a64" />
                    <stop offset="100%" stopColor="#a87e4a" />
                  </linearGradient>
                </defs>
                <rect width="800" height="600" fill="url(#infra-grid)" opacity="0.18" />

                {/* Hospital building silhouette */}
                <g opacity="0.5" stroke="#8ba888" strokeWidth="2" fill="none">
                  <path d="M120 470 V320 H220 V250 H320 V320 H420 V470 Z" />
                  <path d="M460 470 V280 H560 V220 H660 V280 H720 V470 Z" />
                  <path d="M150 360 H190 M250 360 H290 M350 360 H390" strokeWidth="3" />
                  <path d="M490 340 H530 M590 340 H630" strokeWidth="3" />
                </g>

                {/* Central medical cross */}
                <g transform="translate(400 250)">
                  <circle r="120" fill="#a87e4a" opacity="0.08" />
                  <circle r="86" fill="none" stroke="url(#cross-grad)" strokeWidth="2" opacity="0.5" />
                  <path
                    d="M-26 -10 H-10 V-26 H10 V-10 H26 V10 H10 V26 H-10 V10 H-26 Z"
                    fill="url(#cross-grad)"
                  />
                </g>

                {/* Heartbeat line */}
                <motion.path
                  d="M60 510 H300 L340 470 L370 560 L400 440 L425 510 H540 L565 484 L595 540 L625 498 L650 510 H740"
                  fill="none"
                  stroke="#c39a64"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-15% 0px" }}
                  transition={{ duration: 1.6, ease: "easeInOut", delay: 0.2 }}
                />
              </motion.svg>

              <div className="absolute inset-0 bg-gradient-to-t from-[#16291f]/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="rounded-full bg-[#1f3a2e]/80 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#f6f1e7] backdrop-blur-sm">
                  Estrutura clínica
                </span>
              </div>
            </div>

            <motion.div
              style={{ y: badgeY }}
              className="absolute -bottom-6 -right-2 hidden w-56 rounded-xl border border-white/15 bg-[#16291f]/90 p-5 shadow-xl backdrop-blur-md sm:block"
            >
              <p className="font-display text-[2.2rem] font-medium leading-none text-[#c39a64]">
                +1
              </p>
              <p className="mt-2 text-[0.78rem] leading-snug text-[#e6e0d2]/85">
                geração cuidando da mesma comunidade, com a mesma convicção.
              </p>
            </motion.div>
          </motion.div>

          {/* Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, ease }}
              className="mb-4 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-[#c39a64]" />
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#c39a64]">
                Estrutura & Tecnologia
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, ease, delay: 0.08 }}
              className="font-display text-[2rem] font-normal leading-[1.12] text-[#f6f1e7] sm:text-[2.6rem] lg:text-[3rem]"
            >
              Recursos que servem ao cuidado —{" "}
              <span className="italic text-[#c39a64]">não o contrário.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, ease, delay: 0.16 }}
              className="mt-5 max-w-lg w-full text-[0.95rem] leading-relaxed text-[#e6e0d2]/80"
            >
              A tecnologia existe para dar à equipe mais clareza e ao paciente
              mais segurança. Cada aparelho, cada exame e cada protocolo está
              aqui para uma única razão: tornar o cuidado mais preciso e mais
              humano ao mesmo tempo.
            </motion.p>

            <div className="mt-9 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {POINTS.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-8% 0px" }}
                  transition={{ duration: 0.55, ease, delay: i * 0.08 }}
                  className="flex gap-3.5"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#8ba888]/15 text-[#c39a64]">
                    <p.icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <div>
                    <p className="text-[0.92rem] font-semibold text-[#f6f1e7]">
                      {p.title}
                    </p>
                    <p className="mt-1 text-[0.82rem] leading-relaxed text-[#e6e0d2]/70">
                      {p.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
