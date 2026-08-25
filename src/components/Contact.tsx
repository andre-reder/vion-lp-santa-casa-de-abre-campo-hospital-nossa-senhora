import { motion } from "framer-motion";
import { Phone, MessageCircle, Globe, MapPin, Clock } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Contact() {
  return (
    <section id="contato" className="relative bg-[#f6f1e7] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left — info */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, ease }}
              className="mb-4 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-[#a87e4a]" />
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#a87e4a]">
                Onde estamos
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, ease, delay: 0.08 }}
              className="font-display text-[2rem] font-normal leading-[1.12] text-[#1f3a2e] sm:text-[2.8rem] lg:text-[3.1rem]"
            >
              Estamos a uma{" "}
              <span className="italic text-[#a87e4a]">ligação de você.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, ease, delay: 0.16 }}
              className="mt-5 max-w-md w-full text-[0.95rem] leading-relaxed text-[#5b6359]"
            >
              Chame pelo telefone ou WhatsApp para agendar, tirar dúvidas ou
              pedir orientação. A equipe está pronta para ajudar com atenção e
              clareza.
            </motion.p>

            <div className="mt-9 space-y-4">
              <motion.a
                href="tel:+553138722068"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.55, ease }}
                whileHover={{ y: -2 }}
                className="group flex cursor-pointer items-center gap-4 rounded-xl border border-[#1f3a2e]/12 bg-white p-5 shadow-[0_1px_2px_rgba(26,32,28,0.04),0_8px_24px_rgba(26,32,28,0.05)] transition-shadow hover:shadow-[0_2px_6px_rgba(26,32,28,0.06),0_18px_44px_rgba(26,32,28,0.1)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1f3a2e] text-[#c39a64]">
                  <Phone className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <div>
                  <p className="text-[0.72rem] uppercase tracking-[0.18em] text-[#a87e4a]">
                    Telefone
                  </p>
                  <p className="text-[1.05rem] font-semibold text-[#1f3a2e]">
                    (31) 3872-2068
                  </p>
                </div>
              </motion.a>

              <motion.a
                href="https://wa.me/553138722068"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.55, ease, delay: 0.06 }}
                whileHover={{ y: -2 }}
                className="group flex cursor-pointer items-center gap-4 rounded-xl border border-[#1f3a2e]/12 bg-white p-5 shadow-[0_1px_2px_rgba(26,32,28,0.04),0_8px_24px_rgba(26,32,28,0.05)] transition-shadow hover:shadow-[0_2px_6px_rgba(26,32,28,0.06),0_18px_44px_rgba(26,32,28,0.1)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1f3a2e] text-[#c39a64]">
                  <MessageCircle className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <div>
                  <p className="text-[0.72rem] uppercase tracking-[0.18em] text-[#a87e4a]">
                    WhatsApp
                  </p>
                  <p className="text-[1.05rem] font-semibold text-[#1f3a2e]">
                    Conversar agora
                  </p>
                </div>
              </motion.a>

              <motion.a
                href="https://www.facebook.com/170602783540821"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.55, ease, delay: 0.12 }}
                whileHover={{ y: -2 }}
                className="group flex cursor-pointer items-center gap-4 rounded-xl border border-[#1f3a2e]/12 bg-white p-5 shadow-[0_1px_2px_rgba(26,32,28,0.04),0_8px_24px_rgba(26,32,28,0.05)] transition-shadow hover:shadow-[0_2px_6px_rgba(26,32,28,0.06),0_18px_44px_rgba(26,32,28,0.1)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1f3a2e] text-[#c39a64]">
                  <Globe className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <div>
                  <p className="text-[0.72rem] uppercase tracking-[0.18em] text-[#a87e4a]">
                    Facebook
                  </p>
                  <p className="text-[1.05rem] font-semibold text-[#1f3a2e]">
                    Página oficial
                  </p>
                </div>
              </motion.a>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.55, ease, delay: 0.18 }}
              className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <div className="flex items-start gap-3 rounded-xl bg-[#1f3a2e]/5 p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#a87e4a]" />
                <div>
                  <p className="text-[0.72rem] uppercase tracking-[0.16em] text-[#a87e4a]">
                    Cidade
                  </p>
                  <p className="text-[0.9rem] font-medium text-[#1f3a2e]">
                    Abre Campo — MG
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl bg-[#1f3a2e]/5 p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#a87e4a]" />
                <div>
                  <p className="text-[0.72rem] uppercase tracking-[0.16em] text-[#a87e4a]">
                    Atendimento
                  </p>
                  <p className="text-[0.9rem] font-medium text-[#1f3a2e]">
                    Horário comercial
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right — illustrative map panel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[22rem] overflow-hidden rounded-2xl border border-[#1f3a2e]/12 bg-[#1f3a2e] shadow-2xl">
              {/* Stylized map */}
              <div aria-hidden className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-br from-[#1f3a2e] to-[#16291f]" />
                <svg
                  className="absolute inset-0 h-full w-full opacity-25"
                  viewBox="0 0 400 400"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <defs>
                    <pattern
                      id="streets"
                      width="48"
                      height="48"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M0 24 H48 M24 0 V48"
                        stroke="#8ba888"
                        strokeWidth="0.6"
                        fill="none"
                      />
                    </pattern>
                  </defs>
                  <rect width="400" height="400" fill="url(#streets)" />
                  <path
                    d="M0 120 Q120 100 200 160 T400 200"
                    stroke="#a87e4a"
                    strokeWidth="2.5"
                    fill="none"
                    opacity="0.7"
                  />
                  <path
                    d="M60 400 L160 220 L300 260 L400 120"
                    stroke="#c39a64"
                    strokeWidth="1.5"
                    fill="none"
                    opacity="0.5"
                  />
                </svg>
                <div className="absolute -left-10 top-1/2 h-40 w-40 rounded-full bg-[#8ba888]/15 blur-[80px]" />
              </div>

              {/* Pin */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease, delay: 0.3 }}
                  className="relative flex flex-col items-center"
                >
                  <span className="absolute top-1/2 h-12 w-12 -translate-y-1/2 animate-ping rounded-full bg-[#a87e4a]/30" />
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#f6f1e7] bg-[#a87e4a] shadow-xl">
                    <MapPin className="h-6 w-6 text-[#1a201c]" strokeWidth={2.4} />
                  </span>
                </motion.div>
              </div>

              {/* Label card */}
              <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/15 bg-[#16291f]/85 p-5 backdrop-blur-md">
                <p className="flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.18em] text-[#c39a64]">
                  <Globe className="h-3.5 w-3.5" /> Localização
                </p>
                <p className="mt-2 font-display text-[1.3rem] font-medium text-[#f6f1e7]">
                  Santa Casa de Abre Campo
                </p>
                <p className="mt-1 text-[0.85rem] text-[#e6e0d2]/80">
                  Hospital Nossa Senhora da Conceição · Abre Campo — MG
                </p>
                <p className="mt-3 text-[0.74rem] text-[#e6e0d2]/55">
                  Mapa ilustrativo. Confira o endereço completo pelo telefone.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
