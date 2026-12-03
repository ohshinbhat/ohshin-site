import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import type { SiteProject } from "../../types";

interface ProjectCardProps {
  project: SiteProject;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="rounded-[1.15rem] bg-neutral-900 px-3.5 py-3 ring-1 ring-inset ring-white/10">
      <div className="flex flex-wrap items-center justify-between gap-x-2">
        <h4 className="min-w-0 break-words text-sm font-semibold text-white">{project.title}</h4>

        {project.githubUrl || project.liveUrl ? (
          <div className="flex shrink-0 items-center gap-1 text-white/75">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} GitHub`}
                className="inline-grid size-8 place-items-center rounded-md transition-colors hover:text-white focus-visible:text-white"
              >
                <FaGithub aria-hidden="true" className="size-4" />
              </a>
            ) : null}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} live site`}
                className="inline-grid size-8 place-items-center rounded-md transition-colors hover:text-white focus-visible:text-white"
              >
                <FaArrowUpRightFromSquare aria-hidden="true" className="size-3.5" />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
      {project.summary ? (
        <p className="mt-1 text-[0.8125rem] leading-5 text-white/65">{project.summary}</p>
      ) : null}
    </article>
  );
}
