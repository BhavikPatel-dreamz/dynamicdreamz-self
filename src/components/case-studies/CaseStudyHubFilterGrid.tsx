"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { TextArrowLink } from "@/components/ui/text-arrow-link";

import { Container } from "@/components/ui/container";
import { SplitSectionHeading } from "@/components/ui/split-section-heading";
import {
  caseStudiesUiCopy,
  type CaseStudiesListingUiCopy,
} from "@/content/case-studies-ui";
import type { CaseStudyItem } from "@/types/case-study";

type CaseStudiesListingProps = {
  content: {
    filter: { technologies: readonly string[]; industries: readonly string[] };
    items: readonly CaseStudyItem[];
    sectionTitle: { eyebrow?: string; heading: string; description: string };
  };
  ui?: Partial<CaseStudiesListingUiCopy>;
};

const BATCH_SIZE = 10;

export function CaseStudiesListing({ content, ui }: CaseStudiesListingProps) {
  const { filter, items, sectionTitle } = content;
  const labels = { ...caseStudiesUiCopy, ...ui };
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const [openMenu, setOpenMenu] = useState<"technology" | "industry" | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const techId = useId();
  const industryId = useId();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const casestudy = params.get("casestudy")?.trim() ?? "";
    const services = params.get("services")?.trim() ?? "";
    const industries = params.get("industries")?.trim() ?? "";
    if (!casestudy && !services && !industries) return;

    Promise.resolve().then(() => {
      if (casestudy) setSearchQuery(casestudy);
      if (services) {
        const matchedTech = filter.technologies.find(
          (t) => t.toLowerCase() === services.toLowerCase(),
        );
        if (matchedTech) setSelectedTech(matchedTech);
      }
      if (industries) {
        const matchedIndustry = filter.industries.find(
          (i) => i.toLowerCase() === industries.toLowerCase(),
        );
        if (matchedIndustry) setSelectedIndustry(matchedIndustry);
      }
    });
  }, [filter.industries, filter.technologies]);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (!filterRef.current?.contains(event.target as Node)) setOpenMenu(null);
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const normalizedSelectedTech = selectedTech.trim().toLowerCase();
    const normalizedSelectedIndustry = selectedIndustry.trim().toLowerCase();
    const primaryIndustries = new Set([
      "beauty & cosmetics",
      "fashion & apparel",
      "food & beverages",
      "health & nutrition",
      "home & living",
      "jewellery & accessories",
    ]);

    return items.filter((item) => {
      const searchable = [item.title, item.excerpt, item.technology, item.industry, ...item.tags].join(" ").toLowerCase();
      const itemTech = item.technology.trim().toLowerCase();
      const itemIndustry = item.industry.trim().toLowerCase();
      const matchesTechnology = !normalizedSelectedTech ||
        (normalizedSelectedTech === "shopify / shopify plus"
          ? ["shopify / shopify plus", "shopify plus", "shopify"].includes(itemTech) ||
            itemTech.startsWith("shopify (")
          : itemTech === normalizedSelectedTech);
      const matchesIndustry = !normalizedSelectedIndustry ||
        (normalizedSelectedIndustry === "other industries"
          ? !primaryIndustries.has(itemIndustry) ||
            itemIndustry === "other industries"
          : itemIndustry === normalizedSelectedIndustry);
      return (!query || searchable.includes(query)) && matchesTechnology && matchesIndustry;
    });
  }, [items, searchQuery, selectedTech, selectedIndustry]);

  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleItems.length < filteredItems.length;
  const hasFilters = Boolean(searchQuery || selectedTech || selectedIndustry);

  useEffect(() => {
    if (!hasMore) return;

    let ticking = false;
    function checkScroll() {
      if (loadingMore || !hasMore) return;
      const sentinel = sentinelRef.current;
      if (!sentinel) return;
      const rect = sentinel.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 400) {
        setLoadingMore(true);
        window.setTimeout(() => {
          setVisibleCount((count) => Math.min(count + BATCH_SIZE, filteredItems.length));
          setLoadingMore(false);
        }, 200);
      }
    }

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          checkScroll();
          ticking = false;
        });
        ticking = true;
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !loadingMore && hasMore) {
          setLoadingMore(true);
          window.setTimeout(() => {
            setVisibleCount((count) => Math.min(count + BATCH_SIZE, filteredItems.length));
            setLoadingMore(false);
          }, 200);
        }
      },
      { rootMargin: "400px 0px" },
    );

    if (sentinelRef.current) {
      observer.observe(sentinelRef.current);
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [filteredItems.length, hasMore, loadingMore]);

  function clearFilters() {
    setSearchQuery("");
    setSelectedTech("");
    setSelectedIndustry("");
    setVisibleCount(BATCH_SIZE);
    setOpenMenu(null);
    if (typeof window !== "undefined" && window.location.search) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }

  return (
    <section className="cs-listing-sec bg-[#eff4ef]" ref={filterRef}>
      <div id="explore_case_studies" className="cs-main-wrapp bg-[#eff4ef] px-0 pt-[54px] pb-[120px] max-[1200px]:pt-[50px] max-[1200px]:pb-10 max-[992px]:pt-10 max-[992px]:pb-[30px]">
        <Container>
          <div className="cs-filter-main">
            <div className="mx-auto max-w-[1170px] max-[768px]:px-4">
              <div className="cs-filter grid grid-cols-[minmax(260px,1fr)_260px_260px] items-center gap-3 rounded-[20px] border-[1.5px] border-[rgba(18,18,18,0.1)] bg-white p-[13px] shadow-[0_8px_30px_rgba(40,40,40,0.04)] max-[992px]:grid-cols-2 max-[992px]:gap-[13px] max-[768px]:grid-cols-1 max-[768px]:gap-2.5 max-[768px]:p-[15px] max-[768px]:rounded-[10px]">
                <label className="cs-search relative w-full max-[992px]:col-span-2 max-[768px]:col-span-1">
                  <span className="sr-only">{labels.searchLabel}</span>
                  <input value={searchQuery} onChange={(event) => { setSearchQuery(event.target.value); setVisibleCount(BATCH_SIZE); }} type="search" placeholder={labels.searchPlaceholder} className="h-[50px] max-[768px]:h-[44px] w-full rounded-[10px] border border-[rgba(40,40,40,0.12)] bg-[rgba(255,255,255,0.05)] pl-11 pr-4 font-sans text-sm font-medium text-[#282828] outline-none placeholder:text-[#282828]/80 focus:border-[#ad5151]" />
                  <svg aria-hidden="true" viewBox="0 0 20 20" className="pointer-events-none absolute top-1/2 left-[15px] size-5 -translate-y-1/2 text-[#ad5151]" fill="none"><path d="m17.5 17.5-3.62-3.62M15.83 9.17a6.67 6.67 0 1 1-13.33 0 6.67 6.67 0 0 1 13.33 0Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                </label>
                <FilterMenu id={techId} label={labels.allTechnologies} value={selectedTech} options={filter.technologies} open={openMenu === "technology"} onToggle={() => setOpenMenu(openMenu === "technology" ? null : "technology")} onSelect={(value) => { setSelectedTech(value); setVisibleCount(BATCH_SIZE); setOpenMenu(null); }} />
                <FilterMenu id={industryId} label={labels.allIndustries} value={selectedIndustry} options={filter.industries} open={openMenu === "industry"} onToggle={() => setOpenMenu(openMenu === "industry" ? null : "industry")} onSelect={(value) => { setSelectedIndustry(value); setVisibleCount(BATCH_SIZE); setOpenMenu(null); }} />
              </div>
              {hasFilters && (
                <div className="clear_filter text-right">
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-[15px] ml-auto flex w-fit cursor-pointer items-center gap-[5px] text-base font-semibold text-[#ad5151] transition-colors hover:text-[#282828] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ad5151]"
                  >
                    <svg aria-hidden="true" viewBox="0 0 32 32" className="size-5 shrink-0" fill="none"><path d="M5.33333 10.6667C7.204 6.72 11.284 4 16 4C17.5759 4 19.1363 4.31039 20.5922 4.91345C22.0481 5.5165 23.371 6.40042 24.4853 7.51472C25.5996 8.62902 26.4835 9.95189 27.0866 11.4078C27.6896 12.8637 28 14.4241 28 16C28 17.5759 27.6896 19.1363 27.0866 20.5922C26.4835 22.0481 25.5996 23.371 24.4853 24.4853C23.371 25.5996 22.0481 26.4835 20.5922 27.0866C19.1363 27.6896 17.5759 28 16 28C12.8174 28 9.76516 26.7357 7.51472 24.4853C5.26428 22.2348 4 19.1826 4 16M4 4V12H12" stroke="currentColor" strokeWidth="2.66667" /></svg>
                    {labels.clearFilters}
                  </button>
                </div>
              )}
            </div>
          </div>

          {visibleItems.length === 0 ? (
            <>
              <div className="section_title_with_eyebrow cs-section-title mt-[54px] mb-0 border-t border-black/10 pt-[54px] max-[992px]:mt-5 max-[992px]:pt-5" />
              <div className="cs-listing-main m-0 flex flex-wrap justify-between">
                <h2 className="not-found m-0 w-full text-center font-montreal-medium text-[20px] leading-normal font-normal text-[#282828] max-[1200px]:text-[16px]">
                  {labels.empty}
                </h2>
              </div>
            </>
          ) : (
            <>
              <SplitSectionHeading
                className="cs-section-title mt-[54px] border-t border-black/10 pt-[54px] max-[992px]:mt-5 max-[992px]:pt-5"
                pClassName="!font-semibold !text-[16px] !leading-[30.4px] max-[1200px]:!text-[16px] max-[1200px]:!leading-[30.4px] max-[768px]:!text-[16px] max-[768px]:!leading-[30.4px]"
                description={sectionTitle.description}
                eyebrow={sectionTitle.eyebrow}
                heading={sectionTitle.heading}
                titleColumnClassName="w-[44%] max-[1400px]:w-[35%] max-[1200px]:w-[36%] max-[992px]:w-full"
                textColumnClassName="w-[49%] max-[1400px]:w-[56%] max-[1200px]:w-[51%] max-[992px]:w-full"
                variant="left"
              />
              <div className="cs-listing-main -mb-5 flex flex-wrap justify-between max-[992px]:mb-0">
                {visibleItems.map((item) => <CaseStudyCard key={item.slug} item={item} viewLabel={labels.viewCaseStudy} />)}
              </div>
            </>
          )}
          {hasMore && (
            <div
              ref={sentinelRef}
              className={loadingMore ? "flex min-h-14 items-center justify-center pt-8 pb-4" : undefined}
              aria-live="polite"
            >
              {loadingMore && (
                <div className="case-study-loading flex items-center justify-center">
                  <div
                    id="cs-loading"
                    className="size-14 animate-spin rounded-full border-[6px] border-[rgba(173,81,81,0.2)] border-t-[#ad5151]"
                    aria-label={labels.loadingMore}
                  />
                </div>
              )}
            </div>
          )}
        </Container>
      </div>
    </section>
  );
}

function FilterMenu({ id, label, value, options, open, onToggle, onSelect }: { id: string; label: string; value: string; options: readonly string[]; open: boolean; onToggle: () => void; onSelect: (value: string) => void }) {
  return <div className="dropdown_menu relative min-w-[190px]"><button type="button" className="flex h-[50px] max-[768px]:h-[44px] w-full items-center justify-between rounded-[10px] border border-[rgba(40,40,40,0.12)] bg-[rgba(254,254,254,0.93)] px-4 py-3 text-left font-montserrat text-sm font-semibold text-[#282828cc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ad5151]" aria-haspopup="listbox" aria-expanded={open} aria-controls={id} onClick={onToggle}><span className="truncate">{value || label}</span><svg aria-hidden="true" viewBox="0 0 10 6" className={`size-2.5 transition-transform ${open ? "rotate-180" : ""}`} fill="none"><path d="m1 1 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg></button>{open && <ul id={id} role="listbox" className="absolute top-[calc(100%+5px)] left-0 z-30 max-h-[272px] w-full overflow-y-auto rounded-[5px] border border-[#efefef] bg-white py-3 shadow-[2px_6px_19px_rgba(0,0,0,0.08)]">{["", ...options].map((option) => <li key={option || label} role="option" aria-selected={value === option} onClick={() => onSelect(option)} className={`cursor-pointer px-4 py-2.5 text-sm font-medium text-[#282828]/80 transition-colors hover:bg-[#f4f4f4] ${value === option ? "bg-[#f4f4f4] font-semibold" : ""}`}>{option || label}</li>)}</ul>}</div>;
}

function CaseStudyCard({ item, viewLabel }: { item: CaseStudyItem; viewLabel: string }) {
  return (
    <article
      data-aos="fade-up"
      className="cs-listing-row mb-5 flex w-[calc(50%-10px)] flex-col overflow-hidden rounded-[20px] border border-[rgba(40,40,40,0.06)] bg-white transition-shadow duration-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] max-[992px]:mb-5 max-[992px]:w-full"
    >
      <div className="cs-wrapper flex h-full flex-col">
        <div className="cs-col-left w-full">
          <Link
            href={item.href}
            className="cs_list_img relative block overflow-hidden pb-[50%] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#ad5151]"
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 991px) 100vw, (max-width: 1300px) 50vw, 610px"
              className="object-cover transition-transform duration-1000 hover:scale-105"
            />
          </Link>
        </div>
        <div className="cs-col-right flex flex-grow flex-col p-5 max-[768px]:p-[15px]">
          <div className="cs-text flex h-full flex-col justify-between">
            <div className="cs-title">
              <Link
                href={item.href}
                className="group/title block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ad5151]"
              >
                <div className="cs-cate-wrapp mb-2.5 flex items-center">
                  <span className="relative mr-2.5 mb-1 shrink-0 pr-2.5 font-montserrat text-[10px] font-bold uppercase tracking-[0.8px] text-[#ad5151] after:absolute after:top-1/2 after:right-0 after:size-[3px] after:-translate-y-1/2 after:rounded-full after:bg-[#ad5151] after:content-['']">
                    {item.technology}
                  </span>
                  <span className="mb-1 min-w-0 truncate font-montserrat text-[10px] font-bold uppercase tracking-[0.8px] text-[#ad5151]">
                    {item.industry}
                  </span>
                </div>
                <h2 className="h3 mb-2.5 font-montreal-medium text-[24px] font-normal leading-8 tracking-normal text-ink transition-colors max-[768px]:text-[20px] max-[768px]:leading-[28px]">
                  {item.title}
                </h2>
              </Link>
              {item.excerpt
                .split(/\n{2,}/)
                .map((paragraph) => paragraph.trim())
                .filter(Boolean)
                .map((paragraph, index) => (
                  <p
                    key={`${item.slug}-excerpt-${index}`}
                    className="mb-[15px] last:mb-0 font-sans font-normal leading-[1.75] text-[#535353]"
                  >
                    {paragraph}
                  </p>
                ))}
              {item.tags.length > 0 && (
                <div className="cs-meta mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="cs-chip inline-flex items-center rounded-full border border-[rgba(40,40,40,0.08)] bg-white/75 px-[11px] py-[7px] font-montserrat text-[10px] font-semibold uppercase leading-none text-[#565656]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="cs-visit mt-5 border-t border-[rgba(40,40,40,0.08)] pt-5">
              <TextArrowLink
                className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ad5151]"
                href={item.href}
              >
                {viewLabel}
              </TextArrowLink>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
