import { useEffect, useRef, useState } from "react";
import type { ComponentType } from "react";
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

export default function SiteNav({ socialLinks }: SiteNavProps) {
  const hideTimeoutRef = useRef<number | null>(null);
  const scrollFrameRef = useRef<number | null>(null);
  const [isDockHidden, setIsDockHidden] = useState(false);
  const visibleSocialLinks = socialLinks.filter((link) =>
    Object.hasOwn(SOCIAL_ICON_MAP, link.label.toLowerCase()),
  );

  useEffect(() => {
    const nav = document.querySelector("header[data-site-nav]");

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
      if (scrollFrameRef.current !== null) {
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

  if (visibleSocialLinks.length === 0) {
    return null;
  }

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-30 flex w-full justify-center px-2 sm:bottom-6 sm:px-3 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out ${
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

        <nav
          aria-label="Social links"
          className="relative flex items-center justify-center gap-0.5 px-0.5 sm:gap-1 sm:px-1"
        >
          {visibleSocialLinks.map((link) => {
            const iconKey = link.label.toLowerCase();
            const Icon = SOCIAL_ICON_MAP[iconKey];
            const iconClassName = SOCIAL_ICON_CLASS_MAP[iconKey] ?? "h-6 w-6";

            return (
              <a
                key={link.label}
                aria-label={link.label}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/68 transition-colors duration-150 hover:text-white sm:h-11 sm:w-11"
                href={link.url}
                {...externalLinkProps(link.url)}
              >
                <Icon className={iconClassName} />
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
