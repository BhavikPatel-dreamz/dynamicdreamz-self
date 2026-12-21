"use client";

import { useEffect, useRef, useState } from "react";

import type { PartnerTierRowContent } from "@/content/shopify-plus-experts-new-york";
import { cn } from "@/lib/class-names";

export type PartnerTierPyramidProps = {
  rows: readonly PartnerTierRowContent[];
  note: string;
};

const ROW_WIDTH_CLASSES = [
  "w-full",
  "w-[95%]",
  "w-[90%]",
  "w-[85%]",
] as const;

const ROW_DELAY_CLASSES = [
  "",
  "delay-150",
  "delay-300",
  "delay-500",
] as const;

export function PartnerTierPyramid({ rows, note }: PartnerTierPyramidProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [counts, setCounts] = useState<Record<number, number>>(() => {
    const initial: Record<number, number> = {};
    rows.forEach((row, idx) => {
      if (typeof row.countTo === "number") {
        initial[idx] = row.countTo;
      }
    });
    return initial;
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const timers: number[] = [];
    const rafIds: number[] = [];

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      rafIds.push(requestAnimationFrame(() => setRevealed(true)));
      return () => {
        rafIds.forEach((id) => cancelAnimationFrame(id));
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setRevealed(true);
        observer.disconnect();

        let countIndex = 0;
        rows.forEach((row, idx) => {
          if (typeof row.countTo !== "number") return;
          const target = row.countTo;
          const delay = 150 * (countIndex + 1);
          countIndex += 1;

          setCounts((prev) => ({ ...prev, [idx]: 0 }));

          const timeoutId = window.setTimeout(() => {
            const duration = 1200;
            let start: number | null = null;

            const step = (time: number) => {
              if (start === null) start = time;
              const progress = Math.min((time - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.round(target * eased);
              setCounts((prev) => ({ ...prev, [idx]: current }));
              if (progress < 1) {
                rafIds.push(requestAnimationFrame(step));
              }
            };
            rafIds.push(requestAnimationFrame(step));
          }, delay);
          timers.push(timeoutId);
        });
      },
      { threshold: 0.35 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
      rafIds.forEach((id) => cancelAnimationFrame(id));
    };
  }, [rows]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "wr flex flex-[1_1_480px] min-w-0 flex-col items-center gap-[14px] rounded-[32px] bg-[#fbeed5] px-[clamp(18px,3.2vw,20px)] pt-[clamp(22px,3.2vw,46px)] pb-[30px] max-[768px]:rounded-[16px] max-[768px]:px-2.5 max-[768px]:py-5",
        revealed && "in",
      )}
    >
      {rows.map((row, idx) => {
        const widthClass = ROW_WIDTH_CLASSES[idx] ?? "w-[85%]";
        const delayClass = revealed ? (ROW_DELAY_CLASSES[idx] ?? "") : "";
        const motionClass = revealed
          ? "opacity-100 [transform:none]"
          : "opacity-0 [transform:translateX(40px)]";

        if (row.isFeatured) {
          return (
            <div
              key={`${row.featuredName ?? idx}-${idx}`}
              className={cn(
                "row r4 mx-auto flex h-[104px] items-center justify-between gap-[30px] rounded-[20px] bg-[#ad5151] px-7 text-white shadow-[0_18px_40px_rgba(173,81,81,0.28)] [transition-property:opacity,transform] [transition-duration:600ms] [transition-timing-function:ease,cubic-bezier(0.2,0.7,0.2,1)] max-[768px]:gap-0 max-[768px]:rounded-[12px] max-[768px]:px-[15px]",
                widthClass,
                delayClass,
                motionClass,
              )}
            >
              <div className="nm text-[20px] font-semibold max-[768px]:text-[14px] max-[768px]:leading-normal">
                {row.featuredName}
              </div>
              {row.featuredBadge ? (
                <div className="here text-[14px] font-bold tracking-[0.08em] uppercase max-[768px]:text-[12px] max-[768px]:leading-normal">
                  {row.featuredBadge}
                </div>
              ) : null}
            </div>
          );
        }

        const displayMetric =
          typeof row.countTo === "number"
            ? `${row.metricPrefix ?? ""}${counts[idx] ?? row.countTo}${row.metricSuffix ?? ""}`
            : `${row.metricPrefix ?? ""}${row.metricValue ?? ""}${row.metricSuffix ?? ""}`;

        return (
          <div
            key={`${row.label ?? idx}-${idx}`}
            className={cn(
              "row mx-auto flex h-[104px] items-center gap-[30px] rounded-[20px] bg-white px-7 text-[#282828] shadow-[0_14px_34px_rgba(25,32,25,0.08),0_1px_3px_rgba(25,32,25,0.06)] [transition-property:opacity,transform] [transition-duration:600ms] [transition-timing-function:ease,cubic-bezier(0.2,0.7,0.2,1)] max-[768px]:gap-2.5 max-[768px]:rounded-[12px] max-[768px]:px-[15px]",
              widthClass,
              delayClass,
              motionClass,
            )}
          >
            <div
              className={cn(
                "num min-w-[clamp(92px,9vw,128px)] text-[clamp(34px,3.2vw,46px)] leading-normal font-semibold max-[768px]:min-w-[clamp(70px,9vw,128px)] max-[768px]:text-[22px]",
                row.accent ? "text-[#ad5151]" : "text-[#282828]",
              )}
            >
              {displayMetric}
            </div>
            <div className="lab text-[20px] leading-normal font-semibold text-[#535353] max-[768px]:text-[16px]">
              {row.label}
              {row.sublabel ? (
                <small className="mt-0.5 block text-[15px] font-medium text-[#535353] max-[768px]:mt-1.5 max-[768px]:text-[14px]">
                  {row.sublabel}
                </small>
              ) : null}
            </div>
          </div>
        );
      })}

      <div className="note mt-2 text-center text-[14px] text-[#535353]">
        {note}
      </div>
    </div>
  );
}
