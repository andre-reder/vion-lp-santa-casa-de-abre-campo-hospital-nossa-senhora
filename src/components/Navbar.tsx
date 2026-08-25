import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, Phone, X, HeartPulse } from "lucide-react";

const LINKS = [
  { href: "#manifesto", label: "Missão" },
  { href: "#especialidades", label: "Especialidades" },
  { href: "#estrutura", label: "Estrutura" },
  { href: "#atendimento", label: "Atendimento" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#contato", label: "Contato" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 24);
  });

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        initial={false}
        animate={{
          backgroundColor: scrolled ? "rgba(22,41,31,0.96)" : "rgba(31,58,46,0.96)",
          backdropFilter: scrolled ? "blur(14px)" : "blur(10px)",
        }}
        transition={{ duration: 0.4 }}
        className="sticky top-0 z-[60] w-full border-b border-white/10"
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12">
          <a href="#topo" aria-label="Santa Casa de Abre Campo — Hospital Nossa Senhora da Conceição" className="group flex shrink-0 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#a87e4a] text-[#f6f1e7] shadow-md">
              <HeartPulse className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <span className="flex flex-col leading-none whitespace-nowrap">
              <span className="font-display text-[1.1rem] font-semibold tracking-tight text-[#f6f1e7]">
                Santa Casa
              </span>
              <span className="text-[0.78rem] font-medium uppercase tracking-[0.14em] text-[#c39a64]">
                N. S. da Conceição
              </span>
            </span>
          </a>

          {isDesktop && (
            <ul className="flex items-center gap-6 lg:gap-7">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="group relative text-[0.82rem] font-medium tracking-wide text-[#f6f1e7] transition-colors hover:text-white"
                  >
                    {l.label}
                    <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-[#c39a64] transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          )}

          <div className="flex items-center gap-3">
            <a
              href="tel:+553138722068"
              aria-label="Ligar para (31) 3872-2068"
              className="flex items-center gap-2 rounded-full bg-[#a87e4a] px-3 py-2 text-[0.8rem] font-semibold text-[#1a201c] shadow-md transition-all duration-200 hover:bg-[#c39a64] hover:shadow-lg sm:px-4"
            >
              <Phone className="h-4 w-4" strokeWidth={2.4} />
              <span className="hidden sm:inline">(31) 3872-2068</span>
            </a>
            {!isDesktop && (
              <button
                onClick={() => setOpen(true)}
                aria-label="Abrir menu"
                aria-expanded={open}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/15 text-[#f6f1e7] backdrop-blur-sm transition-colors hover:bg-white/25"
              >
                <Menu className="h-5 w-5" />
              </button>
            )}
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && !isDesktop && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[80]"
          >
            <div
              className="absolute inset-0 bg-[#16291f]/95 backdrop-blur-md"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-[#1f3a2e] px-6 py-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-lg font-semibold text-[#f6f1e7]">Menu</span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Fechar menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/15 text-[#f6f1e7] transition-colors hover:bg-white/25"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ul className="mt-8 flex flex-col gap-1">
                {LINKS.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                  >
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="block border-b border-white/10 py-4 font-display text-xl text-[#f6f1e7] transition-colors hover:text-[#c39a64]"
                    >
                      {l.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a
                href="tel:+553138722068"
                onClick={() => setOpen(false)}
                className="mt-auto flex items-center justify-center gap-2 rounded-full bg-[#a87e4a] px-5 py-3.5 font-semibold text-[#1a201c] shadow-lg"
              >
                <Phone className="h-4 w-4" strokeWidth={2.4} />
                Ligar agora
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
