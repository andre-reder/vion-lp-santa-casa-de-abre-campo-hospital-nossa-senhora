import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "Como faço para agendar um atendimento?",
    a: "O agendamento pode ser feito pelo telefone (31) 3872-2068 ou pelo WhatsApp. A equipe verifica a especialidade desejada, a disponibilidade e orienta sobre o que levar no dia.",
  },
  {
    q: "Qual é o horário de atendimento?",
    a: "O atendimento telefônico e administrativo acontece em horário comercial. Algumas áreas, como urgência, podem ter funcionamento estendido. Confirme pelo telefone o horário da especialidade que você procura.",
  },
  {
    q: "Quais formas de pagamento são aceitas?",
    a: "A instituição costuma aceitar formas habituais de pagamento e convênios. Como as condições podem variar, é importante confirmar as opções aceitas no momento do agendamento.",
  },
  {
    q: "Atende por convênio ou particular?",
    a: "O atendimento pode envolver convênios e particulares, conforme a especialidade. Na hora de agendar, informe seu convênio para que a equipe confirme a cobertura e eventuais documentos necessários.",
  },
  {
    q: "Tem estacionamento no local?",
    a: "Recomendamos confirmar a disponibilidade de estacionamento e as opções ao redor no momento da sua visita. A equipe pode indicar as melhores alternativas de acesso.",
  },
  {
    q: "O que devo levar na primeira consulta?",
    a: "Documento com foto, cartão do convênio (se houver), exames anteriores relacionados ao motivo da consulta e uma lista com medicamentos em uso. Chegar com alguns minutos de antecedência ajuda.",
  },
  {
    q: "Como funciona o atendimento de urgência?",
    a: "Casos de urgência são priorizados. Em situações de risco imediato, ligue primeiro para o serviço de emergência local. Para orientação sobre o fluxo da casa, o telefone está disponível em horário comercial.",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-[#efe8d8] py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 lg:px-12">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, ease }}
            className="mb-4 flex items-center justify-center gap-3"
          >
            <span className="h-px w-8 bg-[#a87e4a]" />
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#a87e4a]">
              Dúvidas frequentes
            </span>
            <span className="h-px w-8 bg-[#a87e4a]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, ease, delay: 0.08 }}
            className="font-display text-[2rem] font-normal leading-[1.12] text-[#1f3a2e] sm:text-[3rem] lg:text-[3.2rem]"
          >
            Perguntas que{" "}
            <span className="italic text-[#a87e4a]">ajudam a chegar.</span>
          </motion.h2>
        </div>

        <div className="mt-12 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-6% 0px" }}
                transition={{ duration: 0.5, ease, delay: (i % 4) * 0.06 }}
                className="overflow-hidden rounded-xl border border-[#1f3a2e]/12 bg-white"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#a87e4a]/5 sm:px-6"
                >
                  <span className="text-[0.98rem] font-semibold text-[#1f3a2e] sm:text-[1.05rem]">
                    {f.q}
                  </span>
                  <span
                    className={
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors " +
                      (isOpen
                        ? "bg-[#a87e4a] text-[#f6f1e7]"
                        : "bg-[#1f3a2e]/8 text-[#1f3a2e]")
                    }
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease }}
                    >
                      <p className="px-5 pb-5 text-[0.9rem] leading-relaxed text-[#5b6359] sm:px-6">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
