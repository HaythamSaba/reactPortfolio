import { motion } from "framer-motion";
import { projects } from "../../data/StaticData";
import { cardParentVariants } from "../../data/Animation";

import ProjectCard from "../ui/ProjectCard";
import SectionHeader from "../ui/SectionHeader";
import SectionLayout from "../layout/SectionLayout";
import HireMeCard from "../ui/HireMeCard";

const featuredProjects = projects.filter((project) => project.featured);
const regularProjects = projects.filter((project) => !project.featured);

export default function Projects() {
  return (
    <SectionLayout>
      <SectionHeader
        title="My"
        secondEmphasisTitle="Projects"
        description="Here are some of the projects I have worked on. Each one is a unique opportunity to learn and grow."
      />

      {/* Featured projects lead the grid -- strongest work first, since a
          recruiter scanning for 30-60 seconds sees these before anything
          else. */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-0 w-full"
        variants={cardParentVariants}
        initial="initial"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {featuredProjects.map((project) => (
          <ProjectCard key={project.title} project={project} featured />
        ))}
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 relative z-0 w-full mt-4"
        variants={cardParentVariants}
        initial="initial"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {regularProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
        <HireMeCard />
      </motion.div>
    </SectionLayout>
  );
}
