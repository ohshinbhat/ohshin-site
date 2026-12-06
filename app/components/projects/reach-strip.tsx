import { motion, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect, useId } from "react";
import type { IconType } from "react-icons";
import { FaCircleInfo, FaEye, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { surfaces } from "../../config/ui";
import type { ReachStat } from "../../types";
import { usePageViews } from "../page-view-tracker";

interface ReachStripProps {
  stats: ReachStat[];
}

const STAT_ICON_MAP: Partial<Record<ReachStat["id"], IconType>> = {
  instagram: FaInstagram,
  visits: FaEye,
  x: FaXTwitter,
};

function formatCount(value: number) {
  return new Intl.NumberFormat("en-US").format(Math.round(value));
}

function AnimatedCount({ value }: { value: number }) {
  const reducedMotion = useReducedMotion();
  const count = useSpring(value, { stiffness: 180, damping: 30 });
  const label = useTransform(count, current => `${formatCount(current)}+`);

  useEffect(() => {
    if (reducedMotion) count.jump(value);
    else count.set(value);
  }, [count, reducedMotion, value]);

  return <motion.span>{label}</motion.span>;
}

function StatTooltip({ label, text }: { label: string; text: string }) {
  const tooltipId = useId();

  return (
    <span className="group/tooltip inline-flex">
      <button
        type="button"
        aria-label={`About ${label}`}
        aria-describedby={tooltipId}
        className="inline-grid size-11 shrink-0 place-items-center rounded-full text-white/70 hover:text-work-accent focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-work-accent motion-safe:transition-colors"
      >
        <FaCircleInfo aria-hidden="true" className="size-3.5" />
      </button>
      <span
        id={tooltipId}
        role="tooltip"
        className="pointer-events-none absolute inset-x-0 bottom-full z-20 mb-1 rounded-xl border border-white/20 bg-neutral-900 p-3 text-[0.8125rem] leading-5 text-white opacity-0 shadow-lg group-hover/tooltip:opacity-100 group-focus-within/tooltip:opacity-100 motion-safe:transition-opacity md:left-auto md:w-72"
      >
        {text}
      </span>
    </span>
  );
}

function ReachStatItem({ stat }: { stat: ReachStat }) {
  const Icon = STAT_ICON_MAP[stat.id] ?? FaEye;
  const label = stat.id === "visits" ? stat.metricLabel : `${stat.label} ${stat.metricLabel}`;
  const Tag = stat.href ? "a" : "div";
  const linkProps = stat.href ? { href: stat.href, rel: "noreferrer", target: "_blank" } : {};

  return (
    <li className="relative flex min-w-0 items-center rounded-xl bg-neutral-900/90 ring-1 ring-inset ring-white/10">
      <Tag
        {...linkProps}
        className="grid min-h-12 min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 rounded-xl px-3 py-3 text-white/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-work-accent motion-safe:transition-colors sm:grid-cols-1 sm:gap-y-1.5 md:px-4 [&:is(a):hover]:bg-white/5 [&:is(a):hover]:text-white"
      >
        <span className="flex min-w-0 items-center gap-2 text-[0.8125rem] leading-4 capitalize">
          <Icon aria-hidden="true" className="size-3.5 shrink-0" />
          {label}
        </span>
        <span className="font-metric text-xl leading-none tracking-tight text-neutral-100 tabular-nums sm:text-[1.375rem]">
          <AnimatedCount value={stat.numericValue} />
        </span>
      </Tag>
      {stat.tooltip ? <StatTooltip label={stat.label} text={stat.tooltip} /> : null}
    </li>
  );
}

export default function ReachStrip({ stats }: ReachStripProps) {
  const pageViews = usePageViews();
  const displayedStats = stats.map(stat => {
    if (stat.id !== "visits" || !pageViews) return stat;

    const unavailableMessage = "Live counting is currently unavailable. Showing the last known total.";

    return {
      ...stat,
      numericValue: pageViews.total,
      live: pageViews.live,
      tooltip: pageViews.live
        ? stat.tooltip
        : [stat.tooltip, unavailableMessage].filter(Boolean).join(" "),
    };
  });

  return (
    <section aria-labelledby="work-reach-heading" className={surfaces.reachPanel}>
      <h3 id="work-reach-heading" className="font-doto text-[1.75rem] font-black uppercase leading-none tracking-section text-neutral-100 sm:text-[2rem]">
        reach
      </h3>
      <ul className="grid min-w-0 gap-1.5 sm:grid-cols-3 sm:gap-2">
        {displayedStats.map(stat => (
          <ReachStatItem key={stat.id} stat={stat} />
        ))}
      </ul>
    </section>
  );
}
