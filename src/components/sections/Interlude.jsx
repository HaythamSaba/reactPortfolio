import { motion, useReducedMotion } from "framer-motion";
import { itemVariants } from "../../data/Animation";

const LABEL = "How I Work";
const QUOTE = "Good interfaces aren't decorated. They're decided.";

function Interlude() {
  const reducedMotion = useReducedMotion();

  return (
    <section aria-label="Design philosophy" className="w-full bg-background">
      <motion.div
        className="py-section flex flex-col items-center gap-4 px-6 text-center"
        variants={itemVariants}
        initial={reducedMotion ? "visible" : "initial"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
      >
        <span className="font-gilroy text-xs font-semibold uppercase tracking-[0.3em] text-textColor/70">
          {LABEL}
        </span>
        <blockquote className="max-w-[20ch] font-cormorant text-3xl italic leading-snug text-textColor md:text-5xl lg:text-6xl">
          &ldquo;{QUOTE}&rdquo;
        </blockquote>
      </motion.div>
    </section>
  );
}

export default Interlude;
