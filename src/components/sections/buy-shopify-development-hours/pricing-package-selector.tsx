"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

import { ButtonLink } from "@/components/ui/button-link";
import { SmartLink } from "@/components/ui/smart-link";
import { shopifyHoursSectionCopy, type ShopifyHoursPackage } from "@/content/buy-shopify-development-hours";

type PricingPackageSelectorProps = {
  packages: readonly ShopifyHoursPackage[];
  heading: {
    prefix: string;
    accent: string;
    suffix: string;
  };
  quoteLabel: string;
  quoteHref: string;
  initialIndex?: number;
};

export function PricingPackageSelector({
  packages,
  heading,
  quoteLabel,
  quoteHref,
  initialIndex = 2,
}: PricingPackageSelectorProps) {
  const inputId = useId();
  const bubbleMaskId = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(initialIndex);
  const [thumbLeftPx, setThumbLeftPx] = useState<number | null>(null);
  const selectedPackage = packages[selectedIndex];
  const lastIndex = Math.max(packages.length - 1, 1);

  const measureThumbLeft = useCallback(
    (index: number) => {
      const trackEl = trackRef.current;
      if (!trackEl) return null;

      const trackRect = trackEl.getBoundingClientRect();
      if (trackRect.width <= 0) return null;

      const thumbRadius = 8;
      if (index === 0) return thumbRadius;
      if (index === lastIndex) return trackRect.width - thumbRadius;

      const labelEl = labelRefs.current[index];
      if (labelEl) {
        const labelRect = labelEl.getBoundingClientRect();
        return labelRect.left - trackRect.left + labelRect.width / 2;
      }

      const trackSpan = trackRect.width - thumbRadius * 2;
      return (index / lastIndex) * trackSpan + thumbRadius;
    },
    [lastIndex],
  );

  useEffect(() => {
    const syncPosition = () => {
      const next = measureThumbLeft(selectedIndex);
      if (next !== null) setThumbLeftPx(next);
    };

    syncPosition();

    const trackEl = trackRef.current;
    const observer =
      typeof ResizeObserver !== "undefined" && trackEl
        ? new ResizeObserver(syncPosition)
        : null;
    if (observer && trackEl) observer.observe(trackEl);
    window.addEventListener("resize", syncPosition);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", syncPosition);
    };
  }, [measureThumbLeft, selectedIndex]);

  const fallbackLeft =
    selectedIndex === 0
      ? "8px"
      : selectedIndex === lastIndex
        ? "calc(100% - 8px)"
        : `calc(8px + (100% - 16px) * ${selectedIndex / lastIndex})`;
  const thumbLeftStyle = thumbLeftPx !== null ? `${thumbLeftPx}px` : fallbackLeft;

  return (
    <div className="pricing-slider-card rounded-[25px] border-[1.5px] border-black/10 p-[39px_24px_24px] max-[768px]:p-[20px_15px]" data-pricing-selector>
      <h3 className="border-b border-[#dedbd2] px-2.5 pb-[25px] text-center font-display text-xl leading-[28.8px] font-normal tracking-[-0.4px] max-[992px]:text-lg max-[992px]:leading-[26px]">
        {heading.prefix} <span className="text-brand-red">{heading.accent}</span>{" "}
        {heading.suffix}
      </h3>

      <div
        aria-live="polite"
        className="stats-grid mt-[25px] grid grid-cols-3 gap-2.5 max-[1200px]:grid-cols-2 [&>*:last-child]:max-[1200px]:col-span-2"
        data-pricing-stats
      >
        <PricingStat label={shopifyHoursSectionCopy.pricing.hours}>
          <div className="val flex items-center justify-center font-bold">
            {selectedPackage.hours}<span>{shopifyHoursSectionCopy.pricing.durationMinutes}</span>
          </div>
          <div className="sub font-bold">{shopifyHoursSectionCopy.pricing.bulkHours}</div>
        </PricingStat>
        <PricingStat label={shopifyHoursSectionCopy.pricing.rate}>
          <div className="val font-bold">${selectedPackage.rate}{shopifyHoursSectionCopy.pricing.perHour}</div>
          <div className="sub-old font-medium text-brand-red line-through">${selectedPackage.previousRate}{shopifyHoursSectionCopy.pricing.perHour}</div>
        </PricingStat>
        <PricingStat
          label={shopifyHoursSectionCopy.pricing.cost}
        >
          <div className="val font-bold">${selectedPackage.cost}</div>
          <div className="sub-old font-medium text-brand-red line-through">${selectedPackage.previousCost}</div>
        </PricingStat>
      </div>

      <div className="slider-container custom-slider mt-[70px] pb-[35px] max-[768px]:mt-10">
        <label className="sr-only" htmlFor={inputId}>
          {shopifyHoursSectionCopy.pricing.packageLabel}
        </label>
        <div className="range-wrap relative h-1.5 w-full">
          <div
            ref={trackRef}
            className="range-track relative h-1.5 w-full rounded-[10px] bg-[#e5dfd8]"
          >
            <div
              className="range-fill absolute top-0 left-0 h-1.5 rounded-[10px] bg-[#b5524c]"
              style={{ width: thumbLeftStyle }}
            />
            <div
              className="fake-thumb pointer-events-none absolute top-1/2 z-3 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b5524c]"
              data-val={selectedPackage.hours}
              style={{ left: thumbLeftStyle }}
            >
              <output
                className="pointer-events-none absolute bottom-[140%] left-1/2 flex h-8 w-12 -translate-x-1/2 items-start justify-center px-2.5 pt-1 text-center text-[15.86px] leading-[120%] font-semibold tracking-[-0.317px] whitespace-nowrap text-[#282828]"
                data-val={selectedPackage.hours}
                htmlFor={inputId}
              >
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-1 h-8 w-12"
                  fill="none"
                  viewBox="0 0 48 35"
                >
                  <mask id={bubbleMaskId} fill="white">
                    <path d="M33.3057 0C41.189 0 47.5801 6.39107 47.5801 14.2744C47.5799 22.1576 41.1889 28.5479 33.3057 28.5479H31.0241C30.4341 28.5479 29.871 28.7943 29.4707 29.2276L24.815 34.2677C23.9778 35.1741 22.5456 35.1741 21.7083 34.2678L17.0518 29.2275C16.6515 28.7942 16.0884 28.5479 15.4985 28.5479H14.2744C6.39119 28.5479 0.000194316 22.1576 0 14.2744C0 6.39107 6.39107 0 14.2744 0H33.3057Z" />
                  </mask>
                  <path
                    d="M33.3057 0C41.189 0 47.5801 6.39107 47.5801 14.2744C47.5799 22.1576 41.1889 28.5479 33.3057 28.5479H31.0241C30.4341 28.5479 29.871 28.7943 29.4707 29.2276L24.815 34.2677C23.9778 35.1741 22.5456 35.1741 21.7083 34.2678L17.0518 29.2275C16.6515 28.7942 16.0884 28.5479 15.4985 28.5479H14.2744C6.39119 28.5479 0.000194316 22.1576 0 14.2744C0 6.39107 6.39107 0 14.2744 0H33.3057Z"
                    fill="white"
                  />
                  <path
                    d="M47.5801 14.2744L49.0801 14.2745V14.2744H47.5801ZM0 14.2744H-1.5V14.2745L0 14.2744ZM24.815 34.2677L23.7131 33.2499L24.815 34.2677ZM21.7083 34.2678L22.8101 33.25L21.7083 34.2678ZM29.4707 29.2276L30.5725 30.2454L29.4707 29.2276ZM33.3057 0V1.5C40.3606 1.5 46.0801 7.2195 46.0801 14.2744H47.5801H49.0801C49.0801 5.56264 42.0174 -1.5 33.3057 -1.5V0ZM47.5801 14.2744L46.0801 14.2744C46.0799 21.3291 40.3606 27.0479 33.3057 27.0479V28.5479V30.0479C42.0172 30.0479 49.0799 22.9861 49.0801 14.2745L47.5801 14.2744ZM33.3057 28.5479V27.0479H31.0241V28.5479V30.0479H33.3057V28.5479ZM29.4707 29.2276L28.3689 28.2098L23.7131 33.2499L24.815 34.2677L25.9168 35.2855L30.5725 30.2454L29.4707 29.2276ZM21.7083 34.2678L22.8101 33.25L18.1535 28.2096L17.0518 29.2275L15.95 30.2454L20.6066 35.2857L21.7083 34.2678ZM15.4985 28.5479V27.0479H14.2744V28.5479V30.0479H15.4985V28.5479ZM14.2744 28.5479V27.0479C7.21952 27.0479 1.50017 21.3291 1.5 14.2744L0 14.2744L-1.5 14.2745C-1.49979 22.9861 5.56286 30.0479 14.2744 30.0479V28.5479ZM0 14.2744H1.5C1.5 7.2195 7.2195 1.5 14.2744 1.5V0V-1.5C5.56264 -1.5 -1.5 5.56264 -1.5 14.2744H0ZM14.2744 0V1.5H33.3057V0V-1.5H14.2744V0ZM17.0518 29.2275L18.1535 28.2096C17.4693 27.469 16.5068 27.0479 15.4985 27.0479V28.5479V30.0479C15.67 30.0479 15.8336 30.1195 15.95 30.2454L17.0518 29.2275ZM24.815 34.2677L23.7131 33.2499C23.4698 33.5134 23.0535 33.5134 22.8101 33.25L21.7083 34.2678L20.6066 35.2857C22.0378 36.8348 24.4857 36.8348 25.9168 35.2855L24.815 34.2677ZM31.0241 28.5479V27.0479C30.0157 27.0479 29.0531 27.4691 28.3689 28.2098L29.4707 29.2276L30.5725 30.2454C30.6889 30.1195 30.8526 30.0479 31.0241 30.0479V28.5479Z"
                    fill="#282828"
                    fillOpacity="0.14"
                    mask={`url(#${bubbleMaskId})`}
                  />
                </svg>
                {selectedPackage.hours}
              </output>
            </div>
          </div>
          <input
            aria-valuetext={`${selectedPackage.hours} hours at $${selectedPackage.rate} per hour, total cost $${selectedPackage.cost}`}
            className="slider absolute inset-0 z-5 h-1.5 w-full cursor-pointer appearance-none opacity-0"
            id={inputId}
            max={lastIndex}
            min={0}
            onChange={(event) => setSelectedIndex(Number(event.target.value))}
            step={1}
            type="range"
            value={selectedIndex}
          />
        </div>
        <div className="slider-labels mt-[15px] flex justify-between text-sm leading-[16.8px] font-semibold tracking-[-0.28px] text-ink/80">
          {packages.map((item, idx) => (
            <span
              key={item.hours}
              ref={(el) => {
                labelRefs.current[idx] = el;
              }}
            >
              {item.hours} {shopifyHoursSectionCopy.pricing.hoursSuffix}
            </span>
          ))}
        </div>
      </div>

      <ButtonLink
        aria-label={`Buy ${selectedPackage.hours} Shopify development hours for $${selectedPackage.cost}`}
        className="w-full"
        external
        href={selectedPackage.purchaseHref}
        data-purchase-link
      >
        {shopifyHoursSectionCopy.pricing.purchasePrefix}{selectedPackage.cost}
      </ButtonLink>
      <div className="flex text-center">
        <SmartLink
          className="quote-link block w-full pt-5 text-center font-montserrat text-sm leading-[normal] font-bold text-ink uppercase underline decoration-[8.5%] transition-colors duration-500 hover:text-brand-red"
          href={quoteHref}
        >
          {quoteLabel}
        </SmartLink>
      </div>
    </div>
  );
}

function PricingStat({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`stat-box flex min-h-[186px] flex-col items-center rounded-[10px] bg-white/60 px-[15px] py-[30px] text-center max-[768px]:min-h-[135px] max-[768px]:px-2.5 max-[768px]:py-5 ${className}`}
    >
      <span className="label mb-5 w-20 rounded-[20px] border border-[#555] px-2.5 py-[5px] text-[15px] leading-6 font-semibold text-muted max-[768px]:mb-[15px] max-[768px]:w-[75px] max-[768px]:py-[3px] max-[768px]:text-sm">
        {label}
      </span>
      <div className="flex flex-col text-xl leading-8 text-ink max-[768px]:text-base max-[768px]:leading-6 [&_del]:font-medium [&_del]:text-brand-red [&_span]:font-bold [&_strong]:font-bold">
        {children}
      </div>
    </div>
  );
}
