import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Closing } from "@/components/ui/Closing";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { PageTop } from "@/components/ui/PageTop";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/projects", title: t("projectsTitle"), description: t("projectsDescription") });
}

export default async function ProjectsPage({ params }: PageProps<"/[locale]/projects">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("projects");

  return (
    <>
      <PageTop floor="ink" title={t("title")} intro={t("intro")} />
      <div data-tone="light" className="floor-white">
        <div className="mx-auto max-w-site px-gutter pt-10 pb-room">
          <ProjectsExplorer />
        </div>
      </div>
      <Closing />
    </>
  );
}
