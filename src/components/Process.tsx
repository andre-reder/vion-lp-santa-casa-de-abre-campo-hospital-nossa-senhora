import { motion } from "framer-motion";
import { Phone, CalendarCheck, Stethoscope, HeartHandshake } from "lucide-react";

const STEPS = [
  {
    n: "01",
    icon: Phone,
    title: "Entre em contato",
    desc: "Ligue ou chame no WhatsApp. A equipe ouve o que você precisa e orienta sobre especialidades, horários e próximos passos — sem pressa e sem termos complicados.",
  },
  {
    n: "02",
    icon: CalendarCheck,
    title: "Agende seu atendimento",
    desc: "Combinamos o melhor dia e horário para a sua consulta ou procedimento. Você sai dessa etapa sabendo exatamente o que vai acontecer e quando.",
  },
  {
    n: "03",
    icon: Stethoscope,
    title: "Receba o cuidado",
    desc: "No dia marcado, você é acolhido pela equipe e atendido com atenção. Avaliação, exames e conduta são explicados com clareza, em linguagem acessível.",
  },
  {
    n: "04",
    icon: HeartHandshake,
    title: "Acompanhamento contínuo",
    desc: "O cuidado não termina na consulta. Conforme o caso, há retorno, orientações para casa e encaminhamentos — para que a recuperação seja completa e segura.",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Process() {
  return (
    <section
      id="atendimento"
      className="relative bg-[#efe8d8] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, ease }}
            className="mb-4 flex items-center justify-center gap-3"
          >
            <span className="h-px w-8 bg-[#a87e4a]" />
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#a87e4a]">
              Como funciona
            </span>
            <span className="h-px w-8 bg-[#a87e4a]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, ease, delay: 0.08 }}
            className="font-display text-[2rem] font-normal leading-[1.12] text-[#1f3a2e] sm:text-[3rem] lg:text-[3.3rem]"
          >
            Do primeiro contato ao{" "}
            <span className="italic text-[#a87e4a]">cuidado completo.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, ease, delay: 0.16 }}
            className="mx-auto mt-5 max-w-xl w-full text-[0.95rem] leading-relaxed text-[#5b6359]"
          >
            Saber o que esperar reduz a ansiedade. Por isso, cada etapa do
            atendimento é simples, clara e explicada — para que você chegue
            tranquilo e saia bem cuidado.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.6, ease, delay: i * 0.1 }}
              className="group relative flex flex-col rounded-2xl border border-[#1f3a2e]/10 bg-white p-6 shadow-[0_1px_2px_rgba(26,32,28,0.04),0_8px_24px_rgba(26,32,28,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_2px_6px_rgba(26,32,28,0.06),0_24px_60px_rgba(26,32,28,0.12)]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1f3a2e] text-[#c39a64] transition-colors duration-300 group-hover:bg-[#a87e4a] group-hover:text-[#1a201c]">
                  <s.icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <span className="font-display text-[1.8rem] font-normal text-[#1f3a2e]/15">
                  {s.n}
                </span>
              </div>
              <h3 className="mt-5 font-display text-[1.25rem] font-medium text-[#1f3a2e]">
                {s.title}
              </h3>
              <p className="mt-2.5 text-[0.86rem] leading-relaxed text-[#5b6359]">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
