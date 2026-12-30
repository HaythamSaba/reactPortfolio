// My edits
import { motion, useReducedMotion } from "framer-motion";
import { itemVariants } from "../../data/Animation";

const DEFAULT_LABEL = "How I Work";
const DEFAULT_QUOTE = "Good interfaces aren't decorated. They're decided.";

function Interlude({
  label = DEFAULT_LABEL,
  quote = DEFAULT_QUOTE,
  ariaLabel = "Design philosophy",
}) {
  const reducedMotion = useReducedMotion();

  return (
    <section aria-label={ariaLabel} className="py-section relative">
      <motion.div
        className="py-8 flex flex-col items-center gap-4 px-6 text-center w-full bg-primary-400"
        variants={itemVariants}
        initial={reducedMotion ? "visible" : "initial"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
      >
        {label && (
          <span className="font-gilroy text-xs font-semibold uppercase tracking-[0.3em] text-textColor">
            {label}
          </span>
        )}
        <blockquote className="font-cormorant text-3xl italic leading-snug text-textColor md:text-5xl">
          &ldquo;{quote}&rdquo;
        </blockquote>
      </motion.div>
    </section>
  );
}

export default Interlude;