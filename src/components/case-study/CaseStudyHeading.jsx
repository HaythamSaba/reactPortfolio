import { motion } from "framer-motion";

// A smaller, left-aligned relative of SectionHeader's <h2> for use inside a
// single continuous-reading page, instead of between landing sections.
function CaseStudyHeading({ children }) {
  return (
    <motion.h2
      className="text-2xl md:text-4xl font-extrabold -tracking-wide text-slate-100"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.h2>
  );
}

export default CaseStudyHeading;
