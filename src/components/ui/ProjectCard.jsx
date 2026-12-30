import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaGithubIcon, GoLinkIcon } from "../icons/TechIcons";
import { itemVariants } from "../../data/Animation";

function ProjectCard({ project, featured = false, className = "" }) {
  return (
    <motion.div
      key={project.title}
      variants={itemVariants}
      className={`group flex flex-col h-full rounded-3xl overflow-hidden relative z-0 shadow-2xl shadow-white/30 ${className}`}
    >
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          width={900}
          height={563}
          loading="lazy"
          decoding="async"
          className={`w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110 ${
            featured ? "h-[260px] md:h-[360px]" : "aspect-[16/10] object-top"
          }`}
        />
      </div>

      {/* Card Body */}
      <div
        className={`flex flex-col flex-1 gap-3 bg-darkBackground p-4 ${featured ? "md:p-6" : ""}`}
      >
        <div className="flex items-start justify-between gap-3">
          <h3
            className={`text-background ${featured ? "text-2xl font-bold" : ""}`}
          >
            {project.title}
          </h3>
          <div className="flex shrink-0 gap-2">
            {project.progress && (
              <span className="rounded-full bg-primary-400 px-2 py-1 text-sm font-semibold text-darkBackground">
                In Progress
              </span>
            )}
          </div>
        </div>
        <p
          className={`tracking-wide text-background ${featured ? "text-base md:text-lg" : "text-md"}`}
        >
          {project.description}
        </p>
        <div className="mt-auto flex flex-col gap-4 pt-2">
          <div className="flex flex-wrap gap-2">
            {project.devStack.map((stack) => (
              <span
                key={stack}
                className="px-2 py-1 text-sm font-semibold rounded-full text-darkBackground odd:bg-primary-400 even:bg-secondary-400"
              >
                {stack}
              </span>
            ))}
          </div>

          {project.caseStudy && (
            <Link
              to={project.caseStudy}
              className="focus-ring inline-flex items-center justify-center rounded-full bg-primary-400 px-4 py-2 text-sm font-semibold text-textColor transition-colors hover:bg-primary-300"
            >
              Read case study
            </Link>
          )}

          {/* Links */}
          <div className="flex justify-between items-center">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View live site for ${project.title}`}
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-background px-4 py-2 text-sm font-semibold text-darkBackground transition-colors hover:bg-primary-400"
            >
              <GoLinkIcon className="w-5 h-5" /> Live site
            </a>

            <span className="bg-darkBackground text-background px-2 py-1 rounded-full font-semibold text-sm">
              {project.type}
            </span>

            <a
              href={`https://github.com/HaythamSaba/${project.git}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View source code for ${project.title} on GitHub`}
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-background px-4 py-2 text-sm font-semibold text-darkBackground transition-colors hover:bg-primary-400"
            >
              <FaGithubIcon className="w-5 h-5" /> Code
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default ProjectCard;
