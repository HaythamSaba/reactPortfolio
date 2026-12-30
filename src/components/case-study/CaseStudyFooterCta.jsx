import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { cardParentVariants, itemVariants } from "../../data/Animation";
import Button from "../ui/Button";

function CaseStudyFooterCta({ live, code }) {
  return (
    <motion.div
      className="flex flex-col items-center gap-6 text-center"
      variants={cardParentVariants}
      initial="initial"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.div
        className="flex flex-wrap justify-center gap-4"
        variants={itemVariants}
      >
        <Button variant="solid" text="Live site" href={live} target="_blank" rel="noopener noreferrer" />
        <Button variant="outline" text="Code" href={code} target="_blank" rel="noopener noreferrer" />
      </motion.div>

      <motion.div variants={itemVariants}>
        <Link
          to="/#projects"
          className="focus-ring inline-flex items-center gap-2 text-sm font-semibold text-primary-400 hover:text-primary-300 transition-colors"
        >
          <span aria-hidden="true">←</span> Back to projects
        </Link>
      </motion.div>
    </motion.div>
  );
}

export default CaseStudyFooterCta;
