import { motion } from "framer-motion";
import {
  HeartHandshake,
  Users,
  Clock,
  HandHeart,
  Building2,
  Sparkles,
} from "lucide-react";

const REASONS = [
  {
    icon: HandHeart,
    title: "Acolhimento antes de tudo",
    desc: "Cada pessoa é recebida como gente, não como número. Ouvir faz parte do tratamento — e começa já na recepção.",
  },
  {
    icon: Users,
    title: "Equipe que conhece a comunidade",
    desc: "Profissionais que atendem há tempo na região, entendendo o contexto de cada família e o que cada paciente precisa de fato.",
  },
  {
    icon: Building2,
    title: "Tradição de Santa Casa",
    desc: "Uma instituição de misericórdia existe para servir a todos. Esse princípio guia cada decisão, do atendimento à gestão.",
  },
  {
    icon: Clock,
    title: "Atendimento acessível",
    desc: "Informações claras por telefone e WhatsApp, com orientação sobre horários, especialidades e o que levar em cada visita.",
  },
  {
    icon: HeartHandshake,
    title: "Cuidado sem distinção",
    desc: "A saúde é um direito. Aqui, o atendimento busca incluir — independentemente de quem chega ou de onde vem.",
  },
  {
    icon: Sparkles,
    title: "Atenção aos detalhes",
    desc: "Do preparo do paciente à explicação do diagnóstico, cada etapa é feita com cuidado para que nada importante passe despercebido.",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Differentials() {
  return (
    <section
      id="diferenciais"
      className="relative bg-[#f6f1e7] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Sticky left intro */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, ease }}
              className="mb-4 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-[#a87e4a]" />
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#a87e4a]">
                Por que a Santa Casa
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, ease, delay: 0.08 }}
              className="font-display text-[2rem] font-normal leading-[1.12] text-[#1f3a2e] sm:text-[2.8rem] lg:text-[3.1rem]"
            >
              O que nos torna{" "}
              <span className="italic text-[#a87e4a]">diferentes.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, ease, delay: 0.16 }}
              className="mt-5 max-w-md w-full text-[0.95rem] leading-relaxed text-[#5b6359]"
            >
              Não é um serviço a mais. É uma forma de cuidar que nasceu de uma
              convicção simples e se mantém viva em cada atendimento: tratar
              bem faz parte de tratar.
            </motion.p>

            <motion.a
              href="tel:+553138722068"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, ease, delay: 0.24 }}
              whileHover={{ y: -2 }}
              className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#1f3a2e]/30 bg-[#1f3a2e]/5 px-6 py-3 font-semibold text-[#1f3a2e] transition-colors duration-200 hover:border-[#a87e4a] hover:bg-[#a87e4a] hover:text-[#f6f1e7]"
            >
              Fale com a equipe
            </motion.a>
          </div>

          {/* Right grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {REASONS.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.55, ease, delay: (i % 2) * 0.08 }}
                className="group rounded-xl border border-[#1f3a2e]/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#a87e4a]/30 hover:shadow-[0_2px_6px_rgba(26,32,28,0.06),0_18px_44px_rgba(26,32,28,0.1)]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#a87e4a]/12 text-[#a87e4a] transition-colors duration-300 group-hover:bg-[#a87e4a] group-hover:text-[#f6f1e7]">
                  <r.icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <h3 className="mt-4 text-[1.05rem] font-semibold text-[#1f3a2e]">
                  {r.title}
                </h3>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-[#5b6359]">
                  {r.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
