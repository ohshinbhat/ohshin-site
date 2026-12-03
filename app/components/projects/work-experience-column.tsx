import { FaChevronDown } from "react-icons/fa6";
import { surfaces, textStyles } from "../../config/ui";
import type { SiteWorkExperience } from "../../types";
import { cn } from "../../utils/cn";
import { externalLinkProps } from "../../utils/link";
import GlassSheen from "../ui/glass-sheen";

interface WorkExperienceColumnProps {
  title: string;
  items: SiteWorkExperience[];
}

export default function WorkExperienceColumn({
  title,
  items,
}: WorkExperienceColumnProps) {
  return (
    <section
      aria-labelledby="work-experience-heading"
      className={cn(surfaces.workPanel, "ring-accent/45")}
    >
      <GlassSheen className="left-[-45%] bg-white/[0.035] motion-safe:[animation-delay:-7.1s] motion-safe:[animation-duration:12.4s]" />
      <h3 id="work-experience-heading" className={textStyles.panelTitle}>{title}</h3>

      <div className="mt-5 grid gap-3">
        {items.map((item) => (
          <details
            key={item.id}
            className="group rounded-[1.35rem] bg-neutral-900 ring-1 ring-inset ring-white/10 open:ring-white/25"
          >
            <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-3 rounded-[inherit] p-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent sm:px-5 [&::-webkit-details-marker]:hidden">
              <span className="flex min-w-0 flex-wrap items-start justify-between gap-x-6 gap-y-2">
                <span className="min-w-0">
                  <span className="block break-words text-lg font-semibold leading-tight text-white sm:text-xl">
                    {item.company}
                  </span>
                  <span className="mt-1 block text-sm leading-5 text-white/75">{item.role}</span>
                </span>
                <span className="text-xs leading-5 text-white/60">
                  {item.periodLabel}{item.location && ` · ${item.location}`}
                </span>
              </span>
              <FaChevronDown aria-hidden="true" className="mt-1 size-3.5 text-white/65 group-open:rotate-180 motion-safe:transition-transform" />
            </summary>

            <div className="mx-4 grid gap-4 border-t border-white/10 py-4 text-sm leading-6 text-white/80 sm:mx-5">
              {item.highlights.length > 0 ? (
                <ul className="grid list-disc gap-2 pl-5 marker:text-white/50">
                  {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              ) : (
                <p>{item.summary}</p>
              )}

              {item.links.length > 0 ? (
                <div>
                  <p className="font-semibold text-white">Projects</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {item.links.map(({ label, url }) => (
                      <li key={url}>
                        <a href={url} {...externalLinkProps(url)} className="inline-flex rounded-full bg-white/5 px-3 py-1.5 text-white ring-1 ring-inset ring-white/15 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-accent">
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
