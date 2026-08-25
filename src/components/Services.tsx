import { motion } from "framer-motion";
import {
  Stethoscope,
  Baby,
  HeartPulse,
  Scissors,
  Bone,
  Brain,
} from "lucide-react";

const SERVICES = [
  {
    icon: HeartPulse,
    title: "Clínica Médica",
    desc: "Avaliação clínica, diagnóstico e acompanhamento de doenças crônicas e agudas. Consultas, exames e orientação contínua para que cada paciente mantenha sua saúde sob cuidado atento.",
    tag: "Atendimento contínuo",
  },
  {
    icon: Baby,
    title: "Pediatria",
    desc: "Cuidado dedicado às crianças, do bebê ao adolescente. Puericultura, vacinação, acompanhamento do crescimento e tratamento de quadros comuns da infância em ambiente acolhedor.",
    tag: "Do bebê ao adolescente",
  },
  {
    icon: Baby,
    title: "Maternidade",
    desc: "Pré-natal, parto e pós-parto com equipe preparada para receber mães e bebês com segurança e carinho. Um momento único cercado por atenção e estrutura adequada.",
    tag: "Pré-natal ao pós-parto",
  },
  {
    icon: Scissors,
    title: "Cirurgias",
    desc: "Centro cirúrgico para procedimentos eletivos e de urgência, com equipe multidisciplinar e protocolos de segurança. Do preparo à recuperação, cada etapa é acompanhada de perto.",
    tag: "Eletivas e urgência",
  },
  {
    icon: Bone,
    title: "Ortopedia",
    desc: "Diagnóstico e tratamento de fraturas, lesões e problemas osteomusculares. Imobilização, reabilitação e orientação para retorno seguro às atividades do dia a dia.",
    tag: "Fraturas e reabilitação",
  },
  {
    icon: Brain,
    title: "Cardiologia & Exames",
    desc: "Avaliação cardiovascular, eletrocardiograma e monitoração de pacientes com hipertensão e outras condições do coração. Prevenção e acompanhamento de longo prazo.",
    tag: "Coração em foco",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Services() {
  return (
    <section
      id="especialidades"
      className="relative bg-[#f6f1e7] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, ease }}
            className="lg:col-span-7"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#a87e4a]" />
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#a87e4a]">
                Especialidades
              </span>
            </div>
            <h2 className="font-display text-[2rem] font-normal leading-[1.1] text-[#1f3a2e] sm:text-[3rem] lg:text-[3.4rem]">
              Tudo o que a sua família precisa,{" "}
              <span className="italic text-[#a87e4a]">em uma só casa.</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, ease, delay: 0.12 }}
            className="max-w-md w-full text-[0.95rem] leading-relaxed text-[#5b6359] lg:col-span-5"
          >
            Reunimos especialidades para acompanhar cada fase da vida — da
            primeira consulta ao acompanhamento de condições crônicas. Cada área
            funciona em sintonia com as demais, para que o cuidado seja
            completo, não fragmentado.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.6, ease, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -6 }}
              className="group flex h-full cursor-default flex-col rounded-2xl border border-[#1f3a2e]/10 bg-white p-7 shadow-[0_1px_2px_rgba(26,32,28,0.04),0_8px_24px_rgba(26,32,28,0.05)] transition-shadow duration-300 hover:shadow-[0_2px_6px_rgba(26,32,28,0.06),0_24px_60px_rgba(26,32,28,0.12)]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1f3a2e]/5 text-[#1f3a2e] transition-colors duration-300 group-hover:bg-[#a87e4a] group-hover:text-[#f6f1e7]">
                <s.icon className="h-6 w-6" strokeWidth={1.9} />
              </span>
              <h3 className="mt-5 font-display text-[1.4rem] font-medium text-[#1f3a2e]">
                {s.title}
              </h3>
              <p className="mt-3 flex-1 text-[0.9rem] leading-relaxed text-[#5b6359]">
                {s.desc}
              </p>
              <span className="mt-6 self-start rounded-full border border-[#a87e4a]/30 bg-[#a87e4a]/8 px-3.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[#a87e4a]">
                {s.tag}
              </span>
            </motion.article>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative z-10 mx-auto mt-16 max-w-2xl w-full px-4 text-center text-[0.82rem] text-[#5b6359]"
        >
          As especialidades disponíveis podem variar conforme a escala de
          atendimento. Confirme pelo telefone quais estão ativas no momento da
          sua visita.
        </motion.p>
      </div>
    </section>
  );
}
