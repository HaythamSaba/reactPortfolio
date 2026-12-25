// My edits
import { motion, useReducedMotion } from "framer-motion";
import { itemVariants } from "../../data/Animation";

const LABEL = "How I Work";
const QUOTE = "Good interfaces aren't decorated. They're decided.";

function Interlude() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Design philosophy"
      className="py-section relative z-30"
    >
      <motion.div
        className="py-8 flex flex-col items-center gap-4 px-6 text-center w-full bg-primary-400"
        variants={itemVariants}
        initial={reducedMotion ? "visible" : "initial"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
      >
        <span className="font-gilroy text-xs font-semibold uppercase tracking-[0.3em] text-textColor">
          {LABEL}
        </span>
        <blockquote className="font-cormorant text-3xl italic leading-snug text-textColor md:text-5xl">
          &ldquo;{QUOTE}&rdquo;
        </blockquote>
      </motion.div>
    </section>
  );
}

export default Interlude;