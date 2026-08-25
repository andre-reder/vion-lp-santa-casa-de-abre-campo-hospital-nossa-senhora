import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

function MagneticButton({
  href,
  children,
  primary = false,
}: {
  href: string;
  children: React.ReactNode;
  primary?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18 });
  const sy = useSpring(y, { stiffness: 200, damping: 18 });

  const onMove = (e: React.MouseEvent) => {
    if (prefersReduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const mx = e.clientX - (r.left + r.width / 2);
    const my = e.clientY - (r.top + r.height / 2);
    x.set(mx * 0.25);
    y.set(my * 0.25);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.97 }}
      className={
        "group flex cursor-pointer items-center gap-2.5 rounded-full px-7 py-4 font-semibold shadow-lg transition-colors duration-200 " +
        (primary
          ? "bg-[#a87e4a] text-[#1a201c] hover:bg-[#c39a64]"
          : "border-2 border-white/45 bg-white/10 text-[#f6f1e7] backdrop-blur-sm hover:border-[#c39a64] hover:bg-white/15")
      }
    >
      {children}
    </motion.a>
  );
}

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#1f3a2e] py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a87e4a]/12 blur-[150px]" />
        <div className="absolute -right-20 -top-10 h-72 w-72 rounded-full bg-[#8ba888]/12 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6, ease }}
          className="mb-6 flex items-center justify-center gap-3"
        >
          <span className="h-px w-8 bg-[#c39a64]" />
          <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#c39a64]">
            O próximo passo
          </span>
          <span className="h-px w-8 bg-[#c39a64]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, ease, delay: 0.08 }}
          className="font-display text-[2.2rem] font-normal leading-[1.08] text-[#f6f1e7] sm:text-[3.4rem] lg:text-[4rem]"
        >
          Que a sua história seja{" "}
          <span className="italic text-[#c39a64]">a próxima cuidada.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, ease, delay: 0.18 }}
          className="mx-auto mt-6 max-w-xl w-full text-[1rem] leading-relaxed text-[#e6e0d2]/85"
        >
          Seja para uma consulta, um esclarecimento ou um acompanhamento — a
          Santa Casa está aqui para receber você com a atenção que cada vida
          merece.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, ease, delay: 0.28 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <MagneticButton href="tel:+553138722068" primary>
            <Phone className="h-4 w-4" strokeWidth={2.4} />
            Ligar (31) 3872-2068
          </MagneticButton>
          <MagneticButton href="https://wa.me/553138722068">
            <MessageCircle className="h-4 w-4" strokeWidth={2.4} />
            WhatsApp
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </MagneticButton>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 text-[0.78rem] text-[#e6e0d2]/60"
        >
          Atendimento telefônico em horário comercial · Abre Campo — MG
        </motion.p>
      </div>
    </section>
  );
}
