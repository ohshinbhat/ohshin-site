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
        className="inline-grid size-8 place-items-center rounded-full text-white/75 transition-colors hover:text-white focus-visible:text-white"
      >
        <FaCircleInfo aria-hidden="true" className="size-3.5" />
      </button>
      <span
        id={tooltipId}
        role="tooltip"
        className="pointer-events-none absolute inset-x-1 bottom-full z-20 rounded-xl border border-white/15 bg-neutral-900 p-3 text-xs leading-5 text-white opacity-0 shadow-lg transition-opacity group-hover/tooltip:opacity-100 group-focus-within/tooltip:opacity-100"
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
    <li className="relative flex min-w-0 items-center gap-1 rounded-xl bg-neutral-900 pr-1 ring-1 ring-inset ring-white/10">
      <Tag
        {...linkProps}
        className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-xl px-3 py-2 text-white/70 [&:is(a):hover]:text-white"
      >
        <Icon aria-hidden="true" className="size-4 shrink-0" />
        <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="font-metric text-base leading-none tracking-tight text-white">
            <AnimatedCount value={stat.numericValue} />
          </span>
          <span className="text-xs leading-tight capitalize">{label}</span>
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
      <h3 id="work-reach-heading" className="font-doto text-xl font-black uppercase leading-none tracking-section text-white">
        reach
      </h3>
      <ul className="grid min-w-0 gap-2 sm:grid-cols-3">
        {displayedStats.map(stat => (
          <ReachStatItem key={stat.id} stat={stat} />
        ))}
      </ul>
    </section>
  );
}
