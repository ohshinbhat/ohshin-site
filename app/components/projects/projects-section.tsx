import { motion, useReducedMotion, type MotionProps } from "motion/react";
import { layout, surfaces } from "../../config/ui";
import type {
  SiteReachOutSection,
  ReachStat,
  SiteProjectsSection,
  SiteWorkExperienceSection,
} from "../../types";
import { cn } from "../../utils/cn";
import ProjectCard from "./project-card";
import ReachOutSection from "./reach-out-section";
import ReachStrip from "./reach-strip";
import WorkExperienceColumn from "./work-experience-column";
import GlassSheen from "../ui/glass-sheen";

interface ProjectsSectionProps {
  projects: SiteProjectsSection;
  reachOut: SiteReachOutSection;
  reachStats: ReachStat[];
  workExperience: SiteWorkExperienceSection;
}

export default function ProjectsSection({
  projects,
  reachOut,
  reachStats,
  workExperience,
}: ProjectsSectionProps) {
  const reducedMotion = useReducedMotion();
  const reveal: MotionProps = reducedMotion ? {} : {
    initial: { opacity: 0.72, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  };

  return (
    <section
      id="projects"
      aria-labelledby="work-heading"
      className="relative isolate min-h-screen overflow-hidden bg-ink text-fog"
    >
      <div className={`${layout.pageContainer} relative z-10 grid content-start gap-5 lg:gap-6`}>
        <motion.div {...reveal}>
          <header className={cn(surfaces.workHeader, "lg:py-7")}>
            <GlassSheen className="left-[-35%] bg-white/[0.045] motion-safe:[animation-delay:-2.4s] motion-safe:[animation-duration:10.2s]" />
            <h2 id="work-heading" className="font-doto text-[clamp(3.75rem,10vw,8.5rem)] font-black uppercase leading-[0.8] tracking-section text-accent">
              work
            </h2>
          </header>
        </motion.div>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-6">
          <motion.div {...reveal} className="min-w-0">
            <WorkExperienceColumn
              title={workExperience.sectionTitle}
              items={workExperience.items}
            />
          </motion.div>

          <motion.section {...reveal} aria-labelledby="work-projects-heading" className={cn(surfaces.workPanel, "min-w-0")}>
            <h3 id="work-projects-heading" className="font-doto text-[1.75rem] font-black uppercase leading-none tracking-section text-white sm:text-[2rem]">
              {projects.sectionTitle}
            </h3>
            <div className="mt-4 grid gap-2.5">
              {projects.items.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </motion.section>
        </div>

        <motion.div {...reveal} className="min-w-0">
          <ReachStrip stats={reachStats} />
        </motion.div>

        <motion.div {...reveal} className="min-w-0">
          <ReachOutSection content={reachOut} />
        </motion.div>
      </div>
    </section>
  );
}
