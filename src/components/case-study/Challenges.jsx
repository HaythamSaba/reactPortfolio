import { motion } from "framer-motion";
import { cardParentVariants, itemVariants } from "../../data/Animation";

function Challenges({ challenges }) {
  return (
    <motion.div
      className="flex flex-col gap-6"
      variants={cardParentVariants}
      initial="initial"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {challenges.map((challenge) => (
        <motion.div
          key={challenge.title}
          variants={itemVariants}
          className="rounded-3xl border border-secondary-400/20 bg-white/5 p-5 backdrop-blur-sm"
        >
          <h3 className="text-xl font-bold text-slate-100 mb-2">
            {challenge.title}
          </h3>
          <div className="flex flex-col gap-3 max-w-[70ch] text-slate-300 leading-relaxed">
            {challenge.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

export default Challenges;
