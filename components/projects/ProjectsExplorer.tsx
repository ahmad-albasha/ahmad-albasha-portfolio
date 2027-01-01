"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { FilterBar } from "@/components/ui/FilterBar";
import { caseStudies, projectCategories, smallProjects, type ProjectCategory } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

type Filter = "all" | ProjectCategory;
const filters: Filter[] = ["all", ...projectCategories];

/** Every project, filterable by type. Wide and narrow entries alternate so screenshots get the room they need. */
export function ProjectsExplorer() {
  const t = useTranslations("projects");
  const locale = useLocale();
  const [filter, setFilter] = useState<Filter>("all");
  const matches = (p: { categories: ProjectCategory[] }) => filter === "all" || p.categories.includes(filter);
  const cases = caseStudies.filter(matches);
  const small = smallProjects.filter(matches);

  return (
    <>
      <FilterBar
        label={t("filterLabel")}
        options={filters.map((f) => ({ value: f, label: t(`filters.${f}`) }))}
        value={filter}
        onChange={setFilter}
        status={t("count", { n: cases.length + small.length })}
      />

      {cases.length > 0 && (
        <ul className="mt-14 flex flex-col gap-y-16 md:mt-20 md:gap-y-28">
          {cases.map((p, i) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}`} className={cn("group grid items-end gap-x-12 gap-y-6", p.clip && (i % 2 ? "md:grid-cols-[1fr_1.35fr]" : "md:grid-cols-[1.9fr_1fr]"))}>
                {p.clip && (
                  <span className={cn("block overflow-hidden", i % 2 === 1 && "md:order-last")}>
                    <Image
                      src={`/clips/${p.clip}.webp`}
                      alt=""
                      width={1440}
                      height={900}
                      priority={i === 0}
                      sizes="(min-width: 48rem) 62vw, 100vw"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.025]"
                    />
                  </span>
                )}
                <span className={cn("block", !p.clip && "border-t-2 border-text pt-6 md:grid md:grid-cols-[1fr_1.35fr] md:items-baseline md:gap-x-12")}>
                  <span className="link block font-display text-statement font-semibold no-underline group-hover:underline">
                    <bdi>{p.title}</bdi>
                  </span>
                  <span className="mt-3 block">
                    <span className="block max-w-[34rem] text-lead">{p.tagline[locale]}</span>
                    <span className="mt-3 block text-note text-soft">
                      {p.categories.map((c) => t(`filters.${c}`)).join(locale === "ar" ? "، " : ", ")} · {p.year}
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {small.length > 0 && (
        <section className="mt-20 md:mt-28">
          <h2 className="text-title">{t("smaller")}</h2>
          <ul className="mt-6 grid gap-x-10 gap-y-8 border-t-2 border-text pt-6 md:grid-cols-3">
            {small.map((p) => (
              <li key={p.slug}>
                <p className="font-display text-title font-semibold">
                  <bdi>{p.title}</bdi>
                </p>
                <p>{p.tagline[locale]}</p>
                <p className="mt-1 text-note text-soft">
                  <bdi>{p.tags.join(", ")}</bdi> · {p.year}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
