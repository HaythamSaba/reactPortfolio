import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { itemVariants } from "../../data/Animation";
import ScreenshotButton from "./ScreenshotButton";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function MetaItem({ label, children }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 mb-1">
        {label}
      </dt>
      <dd className="text-slate-100">{children}</dd>
    </div>
  );
}

function CaseStudyHeader({ title, summary, meta, screenshot, onOpenScreenshot }) {
  return (
    <motion.header
      className="flex flex-col gap-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants}>
        <Link
          to="/#projects"
          className="focus-ring inline-flex items-center gap-2 text-sm font-semibold text-primary-400 hover:text-primary-300 transition-colors"
        >
          <span aria-hidden="true">←</span> Back to projects
        </Link>
      </motion.div>

      <motion.h1
        className="text-4xl md:text-6xl font-extrabold -tracking-wide text-slate-100"
        variants={itemVariants}
      >
        {title}
        <span className="ml-2 px-2 py-1 bg-yellow-400 text-yellow-900 text-lg font-bold rounded-full">
          In progress
        </span>
      </motion.h1>

      <motion.p
        className="max-w-[70ch] text-lg text-slate-300 leading-relaxed"
        variants={itemVariants}
      >
        {summary}
      </motion.p>

      <motion.dl
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 rounded-3xl border border-primary-400/20 bg-white/5 p-5 backdrop-blur-sm"
        variants={itemVariants}
      >
        <MetaItem label="Role">{meta.role}</MetaItem>
        <MetaItem label="Timeline">{meta.timeline}</MetaItem>
        <MetaItem label="Stack">
          <div className="flex flex-wrap gap-2">
            {meta.stack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 text-sm font-semibold rounded-full text-darkBackground odd:bg-primary-400 even:bg-secondary-400"
              >
                {tech}
              </span>
            ))}
          </div>
        </MetaItem>
        <MetaItem label="Links">
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {meta.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring underline decoration-primary-400/50 underline-offset-4 hover:text-primary-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </MetaItem>
      </motion.dl>

      <motion.div variants={itemVariants}>
        <ScreenshotButton
          screenshot={screenshot}
          onOpen={onOpenScreenshot}
          width={1200}
          height={574}
          loading="eager"
          fetchPriority="high"
        />
      </motion.div>
    </motion.header>
  );
}

export default CaseStudyHeader;
