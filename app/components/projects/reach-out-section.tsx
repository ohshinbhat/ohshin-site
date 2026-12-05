import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { surfaces } from "../../config/ui";
import type { SiteReachOutSection, SiteSocialLink } from "../../types";
import { externalLinkProps } from "../../utils/link";
import SiteNav from "../site-nav";
import GlassSheen from "../ui/glass-sheen";

interface ReachOutSectionProps {
  content: SiteReachOutSection;
  socialLinks: SiteSocialLink[];
}

export default function ReachOutSection({ content, socialLinks }: ReachOutSectionProps) {
  return (
    <section aria-labelledby="work-contact-heading" className={surfaces.reachOutPanel}>
      <GlassSheen className="left-[-40%] bg-white/[0.035] motion-safe:[animation-delay:-6.4s] motion-safe:[animation-duration:12.7s]" />

      <div className="grid items-start gap-x-8 gap-y-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <h3 id="work-contact-heading" className="font-doto text-[1.75rem] font-black uppercase leading-none tracking-section text-stone-100 sm:text-[2rem]">
          {content.title}
        </h3>
        <p className="max-w-[65ch] text-[0.9375rem] leading-6 text-stone-300">
          {content.description}
        </p>
      </div>
      <SiteNav socialLinks={socialLinks} inline />

      <div className="mt-5 grid gap-3 lg:grid-cols-[minmax(0,1.3fr)_repeat(2,minmax(0,1fr))]">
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
              className="min-w-0 rounded-[1.15rem] bg-neutral-900 p-4 ring-1 ring-inset ring-white/10 sm:p-5"
            >
              <div className="grid gap-4">
                {segments.map((segment) => (
                  <div key={segment.title}>
                    <h4 className="text-base font-semibold leading-snug text-stone-100">
                      {segment.title}
                    </h4>
                    <p className="mt-2 text-[0.9375rem] leading-6 text-stone-300">
                      {segment.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {segment.actions.map((action) => (
                        <a
                          key={action.label}
                          href={action.href}
                          {...externalLinkProps(action.href)}
                          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-stone-100 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wide text-neutral-950 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-work-accent"
                        >
                          <span>{action.label}</span>
                          <FaArrowUpRightFromSquare aria-hidden="true" className="h-3 w-3" />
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
