import { motion, useReducedMotion } from "framer-motion";
import { cardParentVariants, itemVariants } from "../../data/Animation";

function KeyDecisions({ decisions, zodNote }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className="flex w-full max-w-5xl flex-col gap-6 mx-auto"
      variants={cardParentVariants}
      initial={reducedMotion ? "visible" : "initial"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <ol className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {decisions.map((decision, index) => (
          <motion.li
            key={decision.title}
            variants={itemVariants}
            className="flex items-start gap-4 rounded-3xl border border-primary-400/20 bg-white/5 p-5 backdrop-blur-sm"
          >
            <span className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary-400 text-sm font-bold text-textColor">
              {index + 1}
            </span>
            <p className="text-slate-200 leading-relaxed">
              <strong className="text-slate-100">{decision.title}</strong>{" "}
              {decision.body}
            </p>
          </motion.li>
        ))}
      </ol>

      {zodNote && (
        <motion.p
          variants={itemVariants}
          className="text-slate-300 leading-relaxed"
        >
          {zodNote}
        </motion.p>
      )}
    </motion.div>
  );
}

export default KeyDecisions;
