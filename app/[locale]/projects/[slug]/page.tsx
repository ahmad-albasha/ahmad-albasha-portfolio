import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section } from "@/components/ui/Section";
import { Closing } from "@/components/ui/Closing";
import { SectionDrawing } from "@/components/projects/SectionDrawing";
import { EvidenceGate } from "@/components/projects/EvidenceGate";
import { ProjectClip } from "@/components/projects/ProjectClip";
import { ScreenWalk } from "@/components/projects/ScreenWalk";
import { ButtonLink } from "@/components/ui/Button";
import { caseStudies, getCaseStudy } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Props = PageProps<"/[locale]/projects/[slug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => caseStudies.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) return {};
  return pageMetadata({ locale: locale as Locale, path: `/projects/${slug}`, title: project.title, description: project.tagline[locale as Locale] });
}

export default async function ProjectPage({ params }: Props) {
  const { slug, locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);
  const project = getCaseStudy(slug);
  if (!project) notFound();

  const [t, filters] = await Promise.all([getTranslations("projectDetail"), getTranslations("projects.filters")]);
  const next = caseStudies[(caseStudies.indexOf(project) + 1) % caseStudies.length];
  const separator = locale === "ar" ? "، " : ", ";

  return (
    <article>
      <Section as="header" floor={project.floor}>
        <div className="mx-auto max-w-site px-gutter pt-28 pb-14 md:pb-20 xl:pt-24">
          <Link href="/projects" className="link inline-block py-2">
            {t("back")}
          </Link>
          <h1 className="mt-12 text-[clamp(3.25rem,1rem+10.5vw,11rem)] leading-[0.9] tracking-[-0.045em] md:mt-16" dir="ltr" style={{ textAlign: locale === "ar" ? "right" : "left" }}>
            {project.title}
          </h1>
          <div className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-[1.5fr_1fr]">
            <div>
              <p className="max-w-[24ch] font-display text-passage leading-tight font-medium rtl:leading-normal">{project.tagline[locale]}</p>
              {project.liveUrl && (
                <ButtonLink href={project.liveUrl} external className="mt-8">
                  {t("live")}
                </ButtonLink>
              )}
            </div>
            <dl className="grid content-start gap-4">
              {[
                [t("role"), project.role[locale]],
                [t("category"), `${project.categories.map((c) => filters(c)).join(separator)}`],
                [t("year"), project.year],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-note text-soft">{label}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      {project.clip && (
        <div data-tone={project.floor === "ink" ? "dark" : "light"} className={`floor-${project.floor}`}>
          <div className="mx-auto max-w-site md:px-gutter">
            <ProjectClip name={project.clip} title={project.title} priority sizes="(min-width: 100rem) 74rem, 100vw" />
          </div>
        </div>
      )}

      <Section floor="film">
        <div className="mx-auto grid max-w-site gap-x-16 gap-y-14 px-gutter py-room md:grid-cols-2">
          <div>
            <h2 className="text-title text-accent">{t("problem")}</h2>
            <p className="mt-4 max-w-[36rem] text-lead">{project.problem[locale]}</p>
          </div>
          <div className="md:mt-24">
            <h2 className="text-title text-accent">{t("idea")}</h2>
            <p className="mt-4 max-w-[36rem] font-display text-passage leading-snug font-medium rtl:leading-relaxed">{project.idea[locale]}</p>
          </div>
        </div>
      </Section>

      <div data-tone="light" className="floor-white">
        <div className="mx-auto max-w-site px-gutter py-room">
          <h2 className="text-statement">{t("challenges")}</h2>
          <ol className="mt-10">
            {project.challenges.map(({ problem, answer }) => (
              <li key={problem.en} className="grid gap-x-16 gap-y-3 border-t border-line py-8 md:grid-cols-[1fr_1.35fr]">
                <h3 className="max-w-[26ch] text-title">{problem[locale]}</h3>
                <p className="max-w-[42rem] text-soft">{answer[locale]}</p>
              </li>
            ))}
          </ol>

          {project.section && (
            <div className="mt-16 grid gap-x-16 gap-y-8 lg:mt-24 lg:grid-cols-[1fr_1.9fr]">
              <h2 className="text-statement">{t("section", { title: project.title })}</h2>
              <SectionDrawing caption={t("sectionNote")} storeys={project.section.map((s) => ({ name: s.name[locale], note: s.note[locale] }))} />
            </div>
          )}

          {slug === "faqih" && (
            <div className="mt-16 lg:mt-24">
              <EvidenceGate />
            </div>
          )}

          {project.media.length > 0 && (
            <section className="mt-16 lg:mt-28">
              <h2 className="mb-8 text-statement">{t("screens")}</h2>
              <ScreenWalk screens={project.media.map((m) => ({ src: m.src, alt: m.alt[locale], caption: (m.caption ?? m.alt)[locale] }))} />
            </section>
          )}
        </div>
      </div>

      <Section floor="ink">
        <div className="mx-auto grid max-w-site gap-x-16 gap-y-12 px-gutter py-room md:grid-cols-[1.9fr_1fr]">
          {project.result && (
            <div>
              <h2 className="text-title text-accent">{t("result")}</h2>
              <p className="mt-4 max-w-[44rem] font-display text-passage leading-snug font-medium rtl:leading-relaxed">{project.result[locale]}</p>
            </div>
          )}
          <div>
            <h2 className="text-title text-accent">{t("tech")}</h2>
            <ul dir="ltr" className="mt-4 rtl:text-right">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
          <nav aria-label={t("next")} className="md:col-span-2">
            <Link href={`/projects/${next.slug}`} className="group block border-t border-line pt-6">
              <span className="text-soft">{t("next")}</span>
              <span className="link block font-display text-statement font-semibold no-underline group-hover:underline">
                <bdi>{next.title}</bdi>
              </span>
            </Link>
          </nav>
        </div>
      </Section>

      <Closing />
    </article>
  );
}
