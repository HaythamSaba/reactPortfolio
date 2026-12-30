import { motion } from "framer-motion";
import { cardParentVariants, itemVariants } from "../../data/Animation";

function KeyDecisions({ decisions, zodNote }) {
  return (
    <motion.div
      className="flex flex-col gap-6"
      variants={cardParentVariants}
      initial="initial"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <ol className="flex flex-col gap-6">
        {decisions.map((decision, index) => (
          <motion.li
            key={decision.title}
            variants={itemVariants}
            className="flex gap-4 rounded-2xl border border-primary-400/20 bg-white/5 p-5"
          >
            <span className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary-400 text-sm font-bold text-textColor">
              {index + 1}
            </span>
            <p className="text-slate-200 leading-relaxed max-w-[70ch]">
              <strong className="text-slate-100">{decision.title}</strong>{" "}
              {decision.body}
            </p>
          </motion.li>
        ))}
      </ol>

      {zodNote && (
        <motion.p
          variants={itemVariants}
          className="max-w-[70ch] text-slate-300 leading-relaxed"
        >
          {zodNote}
        </motion.p>
      )}
    </motion.div>
  );
}

export default KeyDecisions;
