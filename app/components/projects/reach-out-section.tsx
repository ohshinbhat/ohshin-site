import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { surfaces } from "../../config/ui";
import type { SiteReachOutSection } from "../../types";
import { externalLinkProps } from "../../utils/link";
import GlassSheen from "../ui/glass-sheen";

interface ReachOutSectionProps {
  content: SiteReachOutSection;
}

export default function ReachOutSection({ content }: ReachOutSectionProps) {
  return (
    <section aria-labelledby="work-contact-heading" className={surfaces.reachOutPanel}>
      <GlassSheen className="left-[-40%] bg-white/[0.035] motion-safe:[animation-delay:-6.4s] motion-safe:[animation-duration:12.7s]" />

      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <h3 id="work-contact-heading" className="font-doto text-[1.75rem] font-black uppercase leading-none tracking-section text-white sm:text-[2rem]">
          {content.title}
        </h3>
        <p className="max-w-[65ch] text-sm leading-6 text-white/75">
          {content.description}
        </p>
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-3">
        {content.lanes.map((lane) => {
          const segments = lane.segments ?? [
            {
              actions: lane.actions,
              description: lane.description,
              title: lane.title,
            },
          ];

          return (
            <article
              key={lane.id}
              className="min-w-0 rounded-[1.15rem] bg-neutral-900 p-4 ring-1 ring-inset ring-white/10"
            >
              <div className="grid gap-4">
                {segments.map((segment) => (
                  <div key={segment.title}>
                    <h4 className="text-sm font-semibold leading-snug text-white">
                      {segment.title}
                    </h4>
                    <p className="mt-1.5 text-[0.8125rem] leading-5 text-white/65">
                      {segment.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {segment.actions.map((action) => (
                        <a
                          key={action.label}
                          href={action.href}
                          {...externalLinkProps(action.href)}
                          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-theme-black shadow-[0_12px_32px_rgba(255,255,255,0.12)]"
                        >
                          <span>{action.label}</span>
                          <FaArrowUpRightFromSquare className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
