import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import type { SiteProject } from "../../types";

interface ProjectCardProps {
  project: SiteProject;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="rounded-[1.15rem] bg-[#1b1b1d] px-4 py-3 ring-1 ring-inset ring-white/10">
      <div className="flex flex-wrap items-center justify-between gap-x-3">
        <h4 className="min-w-0 break-words text-base font-semibold text-stone-100">{project.title}</h4>

        {project.githubUrl || project.liveUrl ? (
          <div className="flex flex-wrap items-center gap-3 text-[0.8125rem] text-stone-300">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Code for ${project.title} on GitHub`}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-sm hover:text-work-accent focus-visible:outline-work-accent motion-safe:transition-colors lg:min-h-8"
              >
                <FaGithub aria-hidden="true" className="size-3.5" /> Code
              </a>
            ) : null}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Live site for ${project.title}`}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-sm hover:text-work-accent focus-visible:outline-work-accent motion-safe:transition-colors lg:min-h-8"
              >
                <FaArrowUpRightFromSquare aria-hidden="true" className="size-3" /> Live
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
      {project.summary ? (
        <p className="mt-1.5 max-w-[65ch] text-[0.9375rem] leading-6 text-stone-300">{project.summary}</p>
      ) : null}
    </article>
  );
}
