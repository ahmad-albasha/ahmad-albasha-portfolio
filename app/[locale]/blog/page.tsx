import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageTop } from "@/components/ui/PageTop";
import { posts } from "@/data/posts";
import { site } from "@/data/site";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { fullDate } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/blog">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/blog", title: t("blogTitle"), description: t("blogDescription"), noIndex: !site.features.blog });
}

export default async function BlogPage({ params }: PageProps<"/[locale]/blog">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("blog");
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageTop floor="film" title={t("title")} intro={t("intro")} />
      <div data-tone="light" className="floor-white">
        <ul className="mx-auto max-w-site px-gutter py-room">
          {sorted.map((post) => (
            <li key={post.slug} className="border-t border-line">
              <Link href={`/blog/${post.slug}`} className="group grid gap-x-8 gap-y-1 py-7 md:grid-cols-[12rem_1fr] md:items-baseline">
                <time dateTime={post.date} className="text-soft">
                  {fullDate(post.date, locale)}
                </time>
                <span>
                  <span className="link block font-display text-title font-semibold no-underline group-hover:underline">{post.title}</span>
                  <span className="mt-1 block text-soft">{post.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
