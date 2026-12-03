import { motion, useReducedMotion, type MotionProps } from "motion/react";
import { layout, surfaces } from "../../config/ui";
import type {
  SiteReachOutSection,
  ReachStat,
  SiteProjectsSection,
  SiteSocialLink,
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
  socialLinks: SiteSocialLink[];
  workExperience: SiteWorkExperienceSection;
}

export default function ProjectsSection({
  projects,
  reachOut,
  reachStats,
  socialLinks,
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
      <div className={cn(layout.pageContainer, "relative z-10 grid content-start gap-4 pb-8 sm:gap-5 lg:gap-6")}>
        <motion.div {...reveal}>
          <header className={surfaces.workHeader}>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(#f0443838_1px,transparent_1px)] bg-size-[7px_7px] mask-[linear-gradient(100deg,transparent_5%,black_60%,transparent_100%)]" />
            <GlassSheen className="left-[-35%] bg-white/[0.045] motion-safe:[animation-delay:-2.4s] motion-safe:[animation-duration:10.2s]" />
            <h2 id="work-heading" className="font-doto text-[clamp(3.75rem,8vw,7rem)] font-black uppercase leading-[0.85] tracking-section text-work-accent">
              work
            </h2>
            <nav aria-label="Work sections" className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-stone-300 sm:gap-x-6">
              {[
                ["Experience", "#experience"],
                ["Projects", "#work-projects"],
                ["Reach out", "#reach-out"],
              ].map(([label, href]) => (
                <a key={href} href={href} className="inline-flex min-h-11 items-center underline decoration-stone-600 underline-offset-[0.35em] hover:text-white hover:decoration-work-accent focus-visible:outline-work-accent">
                  {label}
                </a>
              ))}
            </nav>
          </header>
        </motion.div>

        <div className="grid items-start gap-4 sm:gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-6">
          <motion.div {...reveal} className="min-w-0">
            <WorkExperienceColumn
              title={workExperience.sectionTitle}
              items={workExperience.items}
            />
          </motion.div>

          <motion.section {...reveal} id="work-projects" aria-labelledby="work-projects-heading" className={cn(surfaces.workPanel, "scroll-mt-4")}>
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

        <motion.div {...reveal} id="reach-out" className="min-w-0 scroll-mt-4">
          <ReachOutSection content={reachOut} socialLinks={socialLinks} />
        </motion.div>
      </div>
    </section>
  );
}
