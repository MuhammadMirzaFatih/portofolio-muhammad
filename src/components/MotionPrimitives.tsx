"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image, { ImageProps } from "next/image";
import { Check, Download } from "lucide-react";

/**
 * Hook that respects the user's OS/browser reduced-motion preference.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return reduced;
}

type RevealVariant =
  | "fade-up"
  | "slide-left"
  | "slide-right"
  | "split-left"
  | "split-right"
  | "bento"
  | "scale-in";

interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}

/**
 * Restrained editorial scroll-reveal wrapper using IntersectionObserver.
 */
export function Reveal({
  children,
  variant = "fade-up",
  delay = 0,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const hiddenClass: Record<RevealVariant, string> = {
    "fade-up": "opacity-0 translate-y-4",
    "slide-left": "opacity-0 -translate-x-4",
    "slide-right": "opacity-0 translate-x-4",
    "split-left": "opacity-0 translate-y-4 md:translate-y-0 md:-translate-x-5",
    "split-right": "opacity-0 translate-y-4 md:translate-y-0 md:translate-x-5",
    "bento": "opacity-0 translate-y-3 scale-[0.98]",
    "scale-in": "opacity-0 scale-[0.98]",
  };

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: visible && !reducedMotion ? `${delay}ms` : "0ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transition-all duration-500 will-change-transform ${
        visible || reducedMotion
          ? "opacity-100 translate-x-0 translate-y-0 scale-100"
          : hiddenClass[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface CountUpNumberProps {
  end: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
  duration?: number;
  className?: string;
}

/**
 * Counts up a verified numeric metric when scrolled into view.
 */
export function CountUpNumber({
  end,
  decimals = 0,
  prefix = "",
  suffix = "",
  locale = "id-ID",
  duration = 850,
  className = "",
}: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setValue(end);
      setStarted(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [end, reducedMotion]);

  useEffect(() => {
    if (!started || reducedMotion) return;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(end * eased);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(end);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started, end, duration, reducedMotion]);

  const formatted = value.toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export interface SlidingTabOption<T extends string> {
  id: T;
  label: string;
  count?: number;
}

interface SlidingTabsProps<T extends string> {
  tabs: SlidingTabOption<T>[];
  activeTab: T;
  onChange: (id: T) => void;
  ariaLabel: string;
}

/**
 * Editorial filter tab group with a smooth sliding active background pill.
 */
export function SlidingTabs<T extends string>({
  tabs,
  activeTab,
  onChange,
  ariaLabel,
}: SlidingTabsProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number }>({
    left: 4,
    width: 0,
  });

  const updateIndicator = useCallback(() => {
    const activeBtn = buttonRefs.current[activeTab];
    const container = containerRef.current;
    if (activeBtn && container) {
      setIndicator({
        left: activeBtn.offsetLeft,
        width: activeBtn.offsetWidth,
      });
    }
  }, [activeTab]);

  useEffect(() => {
    updateIndicator();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateIndicator);
      return () => window.removeEventListener("resize", updateIndicator);
    }

    const ro = new ResizeObserver(updateIndicator);
    ro.observe(container);
    window.addEventListener("resize", updateIndicator);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateIndicator);
    };
  }, [updateIndicator, tabs]);

  return (
    <div className="flex mb-8 sm:mb-10 overflow-x-auto no-scrollbar pb-1 px-1">
      <div
        ref={containerRef}
        role="tablist"
        aria-label={ariaLabel}
        className="relative inline-flex items-center gap-1 p-1 sm:p-1.5 rounded-xl bg-paper-100/90 backdrop-blur-md border border-rule-200 shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)] mx-auto"
      >
        <span
          aria-hidden="true"
          style={{
            transform: `translateX(${indicator.left - 4}px)`,
            width: `${indicator.width}px`,
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="absolute top-1 bottom-1 sm:top-1.5 sm:bottom-1.5 left-1 rounded-lg bg-ink-900/95 backdrop-blur-md border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_12px_-3px_rgba(17,19,24,0.25)] transition-all duration-300 pointer-events-none"
        />

        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                buttonRefs.current[tab.id] = el;
              }}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => onChange(tab.id)}
              className={`relative z-10 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-colors duration-200 btn-squeeze min-h-[36px] sm:min-h-[38px] flex items-center gap-1.5 ${
                isActive ? "text-white" : "text-ink-700 hover:text-ink-900"
              }`}
            >
              <span>{tab.label}</span>
              {typeof tab.count === "number" && (
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                    isActive
                      ? "bg-white/15 text-white"
                      : "bg-white text-ink-500 border border-rule-200"
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * FLIP layout animation hook for smooth card repositioning when filtering grids.
 */
export function useFlipGrid(triggerKey: string) {
  const itemRefs = useRef<Map<string, HTMLElement>>(new Map());
  const prevRects = useRef<Map<string, DOMRect>>(new Map());
  const hasInteracted = useRef(false);
  const reducedMotion = usePrefersReducedMotion();

  const registerItem = useCallback((id: string) => {
    return (el: HTMLElement | null) => {
      if (el) {
        itemRefs.current.set(id, el);
      } else {
        itemRefs.current.delete(id);
      }
    };
  }, []);

  const capturePositions = useCallback(() => {
    hasInteracted.current = true;
    const map = new Map<string, DOMRect>();
    itemRefs.current.forEach((el, id) => {
      map.set(id, el.getBoundingClientRect());
    });
    prevRects.current = map;
  }, []);

  useLayoutEffect(() => {
    if (!hasInteracted.current || reducedMotion) return;

    itemRefs.current.forEach((el, id) => {
      const oldRect = prevRects.current.get(id);
      const newRect = el.getBoundingClientRect();

      if (oldRect) {
        const dx = oldRect.left - newRect.left;
        const dy = oldRect.top - newRect.top;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          el.style.transition = "none";
          el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
          void el.offsetHeight;
          el.style.transition = "transform 380ms cubic-bezier(0.22, 1, 0.36, 1)";
          el.style.transform = "translate3d(0, 0, 0)";
        }
      } else {
        el.style.transition = "none";
        el.style.opacity = "0";
        el.style.transform = "scale(0.97) translateY(8px)";
        void el.offsetHeight;
        el.style.transition =
          "opacity 320ms cubic-bezier(0.22, 1, 0.36, 1), transform 360ms cubic-bezier(0.22, 1, 0.36, 1)";
        el.style.opacity = "1";
        el.style.transform = "scale(1) translateY(0)";
      }
    });
  }, [triggerKey, reducedMotion]);

  return { registerItem, capturePositions };
}

interface GrowBarProps {
  percent: number;
  beforePercent?: number;
  delay?: number;
  barClassName?: string;
  trackClassName?: string;
  heightClassName?: string;
}

/**
 * #11 Chart Grow: Animates a progress/metric bar width from 0 to target percent on scroll reveal.
 */
export function GrowBar({
  percent,
  beforePercent,
  delay = 100,
  barClassName = "bg-studio-600",
  trackClassName = "bg-paper-100 border border-rule-200",
  heightClassName = "h-2",
}: GrowBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setActive(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const clamped = Math.max(0, Math.min(100, percent));
  const clampedBefore =
    typeof beforePercent === "number"
      ? Math.max(0, Math.min(100, beforePercent))
      : undefined;

  return (
    <div
      ref={ref}
      className={`relative w-full rounded-full overflow-hidden ${trackClassName} ${heightClassName}`}
      aria-hidden="true"
    >
      {typeof clampedBefore === "number" && (
        <div
          style={{
            width: active || reducedMotion ? `${clampedBefore}%` : "0%",
            transitionDelay: active && !reducedMotion ? `${delay}ms` : "0ms",
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="absolute inset-y-0 left-0 bg-ink-400/30 rounded-full transition-[width] duration-700"
        />
      )}
      <div
        style={{
          width: active || reducedMotion ? `${clamped}%` : "0%",
          transitionDelay: active && !reducedMotion ? `${delay + 60}ms` : "0ms",
          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className={`relative h-full rounded-full transition-[width] duration-[850ms] ${barClassName}`}
      />
    </div>
  );
}

/**
 * Subtle Magnetic wrapper (desktop fine-pointer only, clamped to +-3.5px)
 * so editorial CTAs feel tactile without gimmicky bounce.
 */
export function MagneticButton({
  children,
  className = "",
  maxShift = 3.5,
}: {
  children: React.ReactNode;
  className?: string;
  maxShift?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    if (typeof window !== "undefined" && !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setDragging(true);
    setOffset({
      x: Math.max(-maxShift, Math.min(maxShift, relX * maxShift)),
      y: Math.max(-maxShift, Math.min(maxShift, relY * maxShift)),
    });
  };

  const handleMouseLeave = () => {
    setDragging(false);
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: dragging
          ? "transform 110ms ease-out"
          : "transform 360ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`inline-flex ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Text Roll label: smoothly rolls text vertically when parent `.group` is hovered.
 */
export function TextRollLabel({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`relative inline-flex overflow-hidden leading-[1.2] align-middle ${className}`}>
      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
        {text}
      </span>
      <span
        aria-hidden="true"
        className="block absolute inset-x-0 top-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
      >
        {text}
      </span>
    </span>
  );
}

interface DownloadProgressLinkProps {
  href: string;
  download: string;
  idleLabel: string;
  progressLabel?: string;
  doneLabel?: string;
  compact?: boolean;
  hideIcon?: boolean;
  className?: string;
  title?: string;
  ariaLabel?: string;
  onClick?: () => void;
}

/**
 * Progress Morph download link: shows a crisp progress sweep -> check success transition on click.
 */
export function DownloadProgressLink({
  href,
  download,
  idleLabel,
  progressLabel = "Mengunduh...",
  doneLabel = "Terunduh",
  compact = false,
  hideIcon = false,
  className = "",
  title,
  ariaLabel,
  onClick,
}: DownloadProgressLinkProps) {
  const [phase, setPhase] = useState<"idle" | "progress" | "done">("idle");
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleClick = () => {
    onClick?.();
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    setPhase("progress");
    const t1 = window.setTimeout(() => setPhase("done"), 520);
    const t2 = window.setTimeout(() => setPhase("idle"), 2100);
    timersRef.current.push(t1, t2);
  };

  return (
    <a
      href={href}
      download={download}
      onClick={handleClick}
      title={title}
      aria-label={ariaLabel}
      className={`relative overflow-hidden select-none ${className}`}
    >
      {/* Subtle Progress Sweep Track */}
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 bg-emerald-500/20 pointer-events-none transition-[width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          phase === "progress"
            ? "w-full opacity-100"
            : phase === "done"
            ? "w-full opacity-75"
            : "w-0 opacity-0"
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute bottom-0 left-0 h-[2px] bg-emerald-500 pointer-events-none transition-[width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          phase === "progress"
            ? "w-full opacity-100"
            : phase === "done"
            ? "w-full opacity-100"
            : "w-0 opacity-0"
        }`}
      />

      {/* Morphing Content Layers inside fixed grid stack (zero layout jump) */}
      <span className="relative z-10 grid place-items-center">
        {/* Idle state */}
        <span
          className={`col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            phase === "idle"
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 -translate-y-2 scale-95 pointer-events-none"
          }`}
        >
          {!hideIcon && <Download className="w-3.5 h-3.5 shrink-0" />}
          <span>{idleLabel}</span>
        </span>

        {/* Progress state */}
        <span
          aria-hidden="true"
          className={`col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            phase === "progress"
              ? "opacity-100 translate-y-0 scale-100"
              : phase === "idle"
              ? "opacity-0 translate-y-2 scale-95 pointer-events-none"
              : "opacity-0 -translate-y-2 scale-95 pointer-events-none"
          }`}
        >
          <span className="w-3 h-3 rounded-full border-2 border-current border-t-transparent animate-spin shrink-0" />
          {!compact && <span className="text-[11px]">{progressLabel}</span>}
        </span>

        {/* Done / Success state */}
        <span
          aria-live="polite"
          className={`col-start-1 row-start-1 inline-flex items-center justify-center gap-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            phase === "done"
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-2 scale-95 pointer-events-none"
          }`}
        >
          <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
          {!compact && <span>{doneLabel}</span>}
        </span>
      </span>
    </a>
  );
}

/**
 * Editorial Figma selection bounding-box highlight with 4 crisp corner anchor handles.
 */
export function FigmaSelectionFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`relative inline-block px-2 py-0.5 mx-0.5 border border-studio-600/75 bg-studio-50/55 hover:bg-studio-50 transition-colors ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute -top-[3px] -left-[3px] w-[5px] h-[5px] bg-white border border-studio-600"
      />
      <span
        aria-hidden="true"
        className="absolute -top-[3px] -right-[3px] w-[5px] h-[5px] bg-white border border-studio-600"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-[3px] -left-[3px] w-[5px] h-[5px] bg-white border border-studio-600"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-[3px] -right-[3px] w-[5px] h-[5px] bg-white border border-studio-600"
      />
      {children}
    </span>
  );
}

export interface HighlightSegment {
  text: string;
  strong?: boolean;
}

/**
 * Word-by-word scroll scrub highlight: turns words from muted ink to solid crisp ink as the user scrolls.
 */
export function ScrollHighlightText({
  segments,
  className = "",
}: {
  segments: HighlightSegment[];
  className?: string;
}) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(1);
  const reducedMotion = usePrefersReducedMotion();

  const words = React.useMemo(() => {
    const tokens: { word: string; strong: boolean }[] = [];
    for (const seg of segments) {
      const split = seg.text.trim().split(/\s+/);
      for (const w of split) {
        if (w) tokens.push({ word: w, strong: !!seg.strong });
      }
    }
    return tokens;
  }, [segments]);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Scrub from when top enters 88% of viewport down to 36% of viewport
      const start = vh * 0.88;
      const end = vh * 0.36;
      const raw = (start - rect.top) / Math.max(1, start - end);
      setProgress(Math.max(0.12, Math.min(1, raw)));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion]);

  const activeCount = reducedMotion ? words.length : Math.ceil(progress * words.length);

  return (
    <p ref={containerRef} className={className}>
      {words.map((token, idx) => {
        const lit = idx < activeCount;
        return (
          <span
            key={`${idx}-${token.word}`}
            className={`transition-opacity duration-200 ${
              token.strong ? "font-semibold" : ""
            } ${lit ? "opacity-100 text-ink-900" : "opacity-30 text-ink-500"}`}
          >
            {token.word}
            {idx < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
}

/**
 * Next.js Image wrapper with light paper shimmer skeleton until loaded.
 */
export function ShimmerImage({
  className = "",
  alt,
  onLoad,
  ...props
}: ImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-paper-100 overflow-hidden"
        >
          <div className="w-full h-full animate-shimmer bg-gradient-to-r from-paper-100 via-white/80 to-paper-100 bg-[length:200%_100%]" />
        </div>
      )}
      <Image
        alt={alt}
        {...props}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        className={`${className} transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}
