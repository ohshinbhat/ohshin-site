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
      id="experience"
      aria-labelledby="work-experience-heading"
      className={cn(surfaces.workPanel, "scroll-mt-4")}
    >
      <GlassSheen className="left-[-45%] bg-white/[0.035] motion-safe:[animation-delay:-7.1s] motion-safe:[animation-duration:12.4s]" />
      <h3 id="work-experience-heading" className={textStyles.panelTitle}>{title}</h3>

      <div className="mt-5 grid gap-2.5 sm:mt-6 sm:gap-3">
        {items.map((item) => (
          <details
            key={item.id}
            className="group rounded-[1.15rem] bg-[#1b1b1d] ring-1 ring-inset ring-white/10 open:bg-[#211d1d] open:ring-work-accent/60"
          >
            <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 rounded-[inherit] p-4 hover:bg-white/[0.025] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-work-accent sm:grid-cols-[10.5rem_minmax(0,1fr)_auto] sm:gap-x-5 sm:px-5 sm:py-6 [&::-webkit-details-marker]:hidden">
              <span className="col-start-1 row-start-1 min-w-0 sm:col-start-2">
                <span className="block break-words text-xl font-semibold leading-tight text-stone-100 lg:text-2xl">
                  {item.company}
                </span>
                <span className="mt-1 block text-[0.9375rem] leading-6 text-stone-300">{item.role}</span>
              </span>
              <span className="col-span-2 col-start-1 row-start-2 flex flex-wrap items-baseline gap-x-2 text-[0.8125rem] leading-5 text-stone-400 sm:col-span-1 sm:row-start-1 sm:block">
                <span>{item.periodLabel}</span>
                {item.location && <span className="border-l border-white/20 pl-2 sm:mt-1 sm:block sm:border-0 sm:pl-0">{item.location}</span>}
              </span>
              <span className="col-start-2 row-start-1 inline-grid size-8 place-items-center rounded-full bg-white/[0.04] text-stone-300 ring-1 ring-inset ring-white/15 group-hover:text-white group-open:bg-work-accent group-open:text-neutral-950 group-open:ring-transparent sm:col-start-3">
                <FaChevronDown aria-hidden="true" className="size-3.5 group-open:rotate-180 motion-safe:transition-transform" />
              </span>
            </summary>

            <div className="mx-4 grid gap-5 border-t border-white/10 py-5 text-[0.9375rem] leading-7 text-stone-300 sm:mx-5 sm:py-6">
              {item.highlights.length > 0 ? (
                <ul className="grid max-w-[65ch] list-disc gap-3 pl-5 marker:text-stone-500">
                  {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              ) : (
                <p className="max-w-[65ch]">{item.summary}</p>
              )}

              {item.links.length > 0 ? (
                <div>
                  <p className="font-semibold text-white">Projects</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {item.links.map(({ label, url }) => (
                      <li key={url}>
                        <a href={url} {...externalLinkProps(url)} className="inline-flex min-h-11 items-center rounded-full bg-white/5 px-3.5 py-1.5 text-sm text-stone-100 ring-1 ring-inset ring-white/15 hover:ring-work-accent focus-visible:outline-2 focus-visible:outline-work-accent">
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
