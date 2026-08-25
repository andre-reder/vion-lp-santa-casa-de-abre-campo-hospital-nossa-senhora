import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Info } from "lucide-react";

const STORAGE_KEY = "scac_concept_dismissed";

export default function ConceptBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const dismissed = sessionStorage.getItem(STORAGE_KEY);
      if (!dismissed) setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 1, y: 12, scale: 1 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mb-6 w-full max-w-[640px] rounded-lg border-2 border-[#a87e4a]/70 bg-[#fbf3df] p-4 shadow-2xl"
          role="status"
        >
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#a87e4a]" />
            <div className="flex-1">
              <p className="text-[0.78rem] font-semibold leading-snug text-[#1a201c]">
                Proposta conceitual não oficial
              </p>
              <p className="mt-1 text-[0.72rem] leading-relaxed text-[#5b6359]">
                Conteúdo e dados podem ser fictícios e devem ser confirmados
                antes da publicação.
              </p>
            </div>
            <button
              onClick={close}
              aria-label="Fechar aviso"
              className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#1a201c]/25 bg-[#1a201c]/10 text-[#1a201c] transition-colors hover:bg-[#1a201c]/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
