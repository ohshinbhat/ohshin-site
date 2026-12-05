import { useEffect, useRef, useState } from "react";
import type { ComponentType, ReactNode } from "react";
import type { SiteSocialLink } from "../types";
import { externalLinkProps } from "../utils/link";
import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaRegEnvelope,
  FaXTwitter,
} from "react-icons/fa6";

interface SiteNavProps {
  socialLinks: SiteSocialLink[];
  inline?: boolean;
}

const SOCIAL_ICON_MAP: Record<
  string,
  ComponentType<{ className?: string }>
> = {
  github: FaGithub,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  mail: FaRegEnvelope,
  x: FaXTwitter,
};

const SOCIAL_ICON_CLASS_MAP: Record<string, string> = {
  github: "h-5 w-5 sm:h-6 sm:w-6",
  instagram: "h-6 w-6 sm:h-7 sm:w-7",
  linkedin: "h-5 w-5 sm:h-6 sm:w-6",
  mail: "h-5 w-5 sm:h-6 sm:w-6",
  x: "h-5 w-5 sm:h-5.5 sm:w-5.5",
};

function FloatingSocialDock({ children }: { children: ReactNode }) {
  const dockRef = useRef<HTMLElement>(null);
  const hideTimeoutRef = useRef<number | null>(null);
  const scrollFrameRef = useRef<number | null>(null);
  const [isDockHidden, setIsDockHidden] = useState(false);

  useEffect(() => {
    const nav = dockRef.current;

    if (!nav) {
      return;
    }

    const updateNavHeight = () => {
      const height = nav.getBoundingClientRect().height;
      document.documentElement.style.setProperty("--site-nav-height", `${height}px`);
    };

    updateNavHeight();
    window.addEventListener("resize", updateNavHeight);

    return () => {
      window.removeEventListener("resize", updateNavHeight);
    };
  }, []);

  useEffect(() => {
    const updateDockVisibility = () => {
      const currentScrollY = window.scrollY;

      if (hideTimeoutRef.current) {
        window.clearTimeout(hideTimeoutRef.current);
      }

      if (currentScrollY < 24) {
        setIsDockHidden(false);
      } else {
        setIsDockHidden(true);
        hideTimeoutRef.current = window.setTimeout(() => {
          setIsDockHidden(false);
        }, 560);
      }

      scrollFrameRef.current = null;
    };

    const handleScroll = () => {
      if (!dockRef.current?.offsetHeight || scrollFrameRef.current !== null) {
        return;
      }

      scrollFrameRef.current = window.requestAnimationFrame(updateDockVisibility);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollFrameRef.current !== null) {
        window.cancelAnimationFrame(scrollFrameRef.current);
      }
      if (hideTimeoutRef.current) {
        window.clearTimeout(hideTimeoutRef.current);
      }
    };
  }, []);

  return (
    <header
      ref={dockRef}
      className={`pointer-events-none fixed inset-x-0 bottom-6 z-30 hidden w-full justify-center px-3 lg:flex motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out ${
        isDockHidden ? "translate-y-[calc(100%+2rem)]" : "translate-y-0"
      }`}
      data-site-nav
    >
      <div className="pointer-events-auto relative max-w-[calc(100vw-1rem)] overflow-hidden rounded-full border border-white/14 bg-[rgba(10,12,17,0.42)] p-1 shadow-nav-glass backdrop-blur-2xl sm:max-w-full sm:p-1.5">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.18),rgba(255,255,255,0.045)_42%,rgba(0,0,0,0.12))]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-px rounded-full border border-black/18"
        />

        {children}
      </div>
    </header>
  );
}

export default function SiteNav({ socialLinks, inline = false }: SiteNavProps) {
  const visibleLinks = socialLinks.filter(link => Object.hasOwn(SOCIAL_ICON_MAP, link.label.toLowerCase()));
  if (visibleLinks.length === 0) return null;

  const nav = (
    <nav
      aria-label="Social links"
      className={inline
        ? "mt-4 flex flex-wrap gap-2 lg:hidden"
        : "relative flex items-center justify-center gap-1 px-1"}
    >
      {visibleLinks.map(link => {
        const key = link.label.toLowerCase();
        const Icon = SOCIAL_ICON_MAP[key];
        return (
          <a
            key={link.label}
            aria-label={link.label}
            href={link.url}
            {...externalLinkProps(link.url)}
            className={inline
              ? "inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-3 text-sm text-white/80 hover:border-work-accent hover:text-white focus-visible:outline-2 focus-visible:outline-work-accent"
              : "flex size-11 shrink-0 items-center justify-center rounded-full text-white/68 transition-colors duration-150 hover:text-white"}
          >
            <Icon className={inline ? "size-4" : SOCIAL_ICON_CLASS_MAP[key]} />
            {inline && link.label}
          </a>
        );
      })}
    </nav>
  );

  return inline ? nav : <FloatingSocialDock>{nav}</FloatingSocialDock>;
}
