import { Fragment, useRef } from "react";
import {
  motion,
  MotionValue,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

const TEXT =
  "Cuidar não é apenas tratar. É ouvir, acolher e respeitar. É enxergar a pessoa antes da doença. Há gerações, a Santa Casa nasceu da convicção de que a saúde é um direito de todos — e de que cada vida merece atenção, sem distinção. Esse é o nosso compromisso, hoje e sempre.";

function Word({
  word,
  index,
  total,
  progress,
  revealEnd,
  reduced,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  revealEnd: number;
  reduced: boolean | null;
}) {
  const start = (index / total) * revealEnd;
  const end = start + revealEnd / total + 0.02;
  const opacity = useTransform(progress, [start, end], [0.14, 1]);

  if (reduced) {
    return <span>{word} </span>;
  }
  return (
    <Fragment>
      <span className="inline-block">
        <motion.span className="inline-block" style={{ opacity }}>
          {word}
        </motion.span>
      </span>
      {index < total - 1 ? " " : ""}
    </Fragment>
  );
}

export default function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const words = TEXT.split(" ");
  const wordCount = words.length;
  const revealEnd = 0.7;

  const pathLength = useTransform(scrollYProgress, [0.05, 0.85], [0, 1]);
  const eyebrowOpacity = useTransform(scrollYProgress, [0, 0.08], [0, 1]);
  const signOpacity = useTransform(scrollYProgress, [0.7, 0.92], [0, 1]);

  return (
    <section
      ref={ref}
      id="manifesto"
      className={
        "relative bg-[#f6f1e7] px-5 sm:px-8 lg:px-12 " +
        (prefersReduced ? "py-24 sm:py-32" : "h-[180vh] pt-24 sm:pt-32")
      }
    >
      <div
        className={
          "flex items-center overflow-hidden " +
          (prefersReduced
            ? "relative mx-auto w-full max-w-5xl py-8"
            : "sticky top-[5.25rem] h-[60vh] max-h-[560px]")
        }
      >
        {/* soft ambient */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 paper-grain opacity-60"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8ba888]/10 blur-[140px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-5xl">
          <motion.div
            style={{ opacity: eyebrowOpacity }}
            className="mb-8 flex items-center justify-center gap-3"
          >
            <span className="h-px w-8 bg-[#a87e4a]" />
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-[#a87e4a]">
              Linha do Cuidado
            </span>
            <span className="h-px w-8 bg-[#a87e4a]" />
          </motion.div>

          <p className="text-center font-display text-[1.6rem] font-normal leading-[1.35] text-[#1f3a2e] sm:text-[2.4rem] sm:leading-[1.3] lg:text-[2.9rem]">
            {words.map((word, i) => (
              <Word
                key={i}
                word={word}
                index={i}
                total={wordCount}
                progress={scrollYProgress}
                revealEnd={revealEnd}
                reduced={prefersReduced}
              />
            ))}
          </p>

          {/* Heartbeat line */}
          <div className="mx-auto mt-10 w-full max-w-3xl">
            <svg
              viewBox="0 0 1000 60"
              className="h-12 w-full sm:h-16"
              aria-hidden
            >
              <line
                x1="0"
                y1="30"
                x2="1000"
                y2="30"
                stroke="#1f3a2e"
                strokeOpacity="0.08"
                strokeWidth="1"
              />
              <motion.path
                d="M0 30 H320 L350 8 L380 52 L410 18 L435 30 H560 L585 14 L615 46 L645 22 L670 30 H1000"
                fill="none"
                stroke="#a87e4a"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={
                  prefersReduced
                    ? { pathLength: 1 }
                    : { pathLength }
                }
              />
            </svg>
          </div>

          <motion.div
            style={{ opacity: prefersReduced ? 1 : signOpacity }}
            className="mt-8 flex flex-col items-center"
          >
            <p className="font-display text-[1.1rem] italic text-[#5b6359]">
              — Santa Casa de Abre Campo
            </p>
            <p className="mt-1 text-[0.72rem] uppercase tracking-[0.22em] text-[#a87e4a]">
              Hospital Nossa Senhora da Conceição
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
