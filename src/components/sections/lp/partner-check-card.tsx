"use client";

import { useEffect, useRef, useState } from "react";

import styles from "@/components/sections/lp/partner-check-hero-section.module.css";
import { TextArrowLink } from "@/components/ui/text-arrow-link";
import type { PartnerCheckItemContent } from "@/content/shopify-plus-experts-new-york";
import { cn } from "@/lib/class-names";

export type PartnerCheckCardProps = {
  headerLeft: string;
  headerRight: string;
  checks: readonly PartnerCheckItemContent[];
  scrollTargetId?: string;
};

function CheckMarkIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={cn("h-5 w-5", className)}
      fill="none"
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={3}
      viewBox="0 0 24 24"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function getElementAbsTop(el: HTMLElement): number {
  let absTop = 0;
  let cursor: HTMLElement | null = el;
  while (cursor) {
    absTop += cursor.offsetTop;
    cursor = cursor.offsetParent as HTMLElement | null;
  }
  return absTop;
}

function smoothScrollToTarget(targetId: string) {
  const target = document.getElementById(targetId);
  if (!target) return;

  target.querySelectorAll("[data-aos]").forEach((el) => {
    el.classList.add("aos-animate");
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    target.scrollIntoView({ behavior: "auto" });
    return;
  }

  const startY = window.scrollY;
  const dist = Math.max(0, getElementAbsTop(target)) - startY;
  if (Math.abs(dist) < 2) return;

  const duration = Math.min(1500, Math.max(800, Math.abs(dist) * 0.55));
  const root = document.documentElement;
  const prevScrollBehavior = root.style.scrollBehavior;
  const prevOverflowAnchor = root.style.overflowAnchor;
  root.style.scrollBehavior = "auto";
  root.style.overflowAnchor = "none";

  let stopped = false;
  const cancelEvents = ["wheel", "touchmove", "keydown"] as const;
  const finish = () => {
    if (stopped) return;
    stopped = true;
    root.style.scrollBehavior = prevScrollBehavior;
    root.style.overflowAnchor = prevOverflowAnchor;
    cancelEvents.forEach((ev) => window.removeEventListener(ev, finish));
  };
  cancelEvents.forEach((ev) => window.addEventListener(ev, finish, { passive: true }));

  let t0: number | null = null;
  const step = (ts: number) => {
    if (stopped) return;
    if (t0 === null) {
      t0 = ts;
      requestAnimationFrame(step);
      return;
    }
    const progress = Math.min((ts - t0) / duration, 1);
    window.scrollTo(0, startY + dist * easeInOutCubic(progress));
    if (progress < 1) {
      requestAnimationFrame(step);
      return;
    }
    const finalTop = Math.max(0, getElementAbsTop(target));
    if (Math.abs(finalTop - window.scrollY) > 2) {
      window.scrollTo(0, finalTop);
    }
    finish();
  };
  requestAnimationFrame(step);
}

export function PartnerCheckCard({
  headerLeft,
  headerRight,
  checks,
  scrollTargetId = "start",
}: PartnerCheckCardProps) {
  const [done, setDone] = useState(false);
  const busyRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleInteractiveCheck = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (busyRef.current) return;
    busyRef.current = true;
    event.currentTarget.blur();
    setDone(true);

    timerRef.current = setTimeout(() => {
      requestAnimationFrame(() => smoothScrollToTarget(scrollTargetId));
    }, 650);
  };

  return (
    <div className="partner_check_box relative z-10 w-full overflow-hidden rounded-[26px] bg-white text-[#282828] shadow-[0_30px_70px_rgba(25,32,25,0.12),0_2px_6px_rgba(25,32,25,0.06)] max-[768px]:rounded-[20px]">
      <div className="partner_check_header flex flex-wrap items-center justify-between gap-3 px-[26px] py-5 max-[768px]:px-4 max-[768px]:py-[18px]">
        <p className="m-0 text-[12px] font-bold tracking-[0.12em] text-[#282828] uppercase">
          {headerLeft}
        </p>
        <p className="m-0 text-[12px] font-semibold text-[#6b6b62]">
          {headerRight}
        </p>
      </div>

      <div className="partner_check_list">
        {checks.map((item, idx) => {
          const isInteractive = Boolean(item.interactive);
          const isDone = isInteractive && done;

          return (
            <div
              key={`${item.eyebrow}-${idx}`}
              className={cn(
                "partner_check_item flex items-start gap-[18px] border-t border-dashed border-[#d9d3c0] px-[26px] py-6 transition-colors duration-400 [transition-timing-function:ease] max-[768px]:gap-3 max-[768px]:px-4 max-[768px]:py-5",
                isInteractive && !isDone && "active bg-[#fbf3f3]",
                isDone && "active done bg-[#eef6ee]",
              )}
            >
              {isInteractive ? (
                <button
                  type="button"
                  aria-label={item.ariaLabel || item.linkLabel}
                  aria-pressed={isDone}
                  onClick={handleInteractiveCheck}
                  className={cn(
                    "check_box flex h-[34px] w-[34px] flex-none cursor-pointer items-center justify-center rounded-[10px] border-2 transition-[background-color,border-color] duration-400 [transition-timing-function:ease]",
                    isDone
                      ? "border-solid border-[#2f7a3d] bg-[#2f7a3d]"
                      : "border-dashed border-[#ad5151] bg-white",
                  )}
                >
                  <CheckMarkIcon
                    className={cn(
                      "transition-opacity duration-300 [transition-timing-function:ease]",
                      isDone ? "opacity-100" : "opacity-0",
                    )}
                  />
                </button>
              ) : (
                <span
                  className={cn(
                    "check_box flex h-[34px] w-[34px] flex-none items-center justify-center rounded-[10px] bg-[#2f7a3d]",
                    idx === 0 ? styles.tickIn1 : styles.tickIn2,
                  )}
                >
                  <CheckMarkIcon />
                </span>
              )}

              <div className="partner_check_content min-w-0">
                <p
                  className={cn(
                    "m-0 mb-1 text-[12px] font-bold tracking-[0.08em] uppercase",
                    isInteractive ? "text-[#ad5151]" : "text-[#6b6b62]",
                  )}
                >
                  {item.eyebrow}
                  {item.badge ? (
                    <span
                      className={cn(
                        "ml-2 inline-block rounded-[20px] bg-[#ad5151] leading-[14px] px-2.5 py-1 text-[11px] text-white transition-opacity duration-300 [transition-timing-function:ease] max-[768px]:my-[7px_3px] max-[768px]:ml-0 max-[768px]:px-2.5 max-[768px]:py-[3px]",
                        styles.nudgeBadge,
                        isDone && "opacity-0",
                      )}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </p>

                <h3 className="m-0 mb-1.5 font-montreal-medium text-[21px] leading-[1.3] font-normal text-[#192019] max-[768px]:text-[18px]">
                  {item.titlePrefix}
                  {item.titleAccent ? (
                    <>
                      {" "}
                      <span className="text-[#ad5151]">{item.titleAccent}</span>
                    </>
                  ) : null}
                  {item.titleSuffix ?? null}
                </h3>

                <TextArrowLink
                  href={item.href}
                  lineHeight="snug"
                  className={isInteractive ? "[&_svg]:rotate-[131deg]" : undefined}
                >
                  {item.linkLabel}
                </TextArrowLink>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
