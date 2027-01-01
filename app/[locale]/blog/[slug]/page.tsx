import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { posts } from "@/data/posts";
import { site } from "@/data/site";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { fullDate } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = PageProps<"/[locale]/blog/[slug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => posts.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return pageMetadata({
    locale: locale as Locale,
    path: `/blog/${slug}`,
    title: post.title,
    description: post.description,
    noIndex: !site.features.blog,
  });
}

export default async function PostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale as Locale);
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const [{ default: Content }, t] = await Promise.all([import(`@/content/blog/${slug}.mdx`), getTranslations("blog")]);

  return (
    <article className="floor-white">
      <div className="mx-auto max-w-[44rem] px-gutter py-room">
        <Link href="/blog" className="link inline-block py-2">
          {t("back")}
        </Link>
        <header className="mt-8 border-b border-line pb-8">
          <h1 className="text-statement">{post.title}</h1>
          <p className="mt-4 text-lead">{post.description}</p>
          <time dateTime={post.date} className="mt-4 block text-note text-soft">
            {fullDate(post.date, locale)}
          </time>
        </header>
        <Content />
      </div>
    </article>
  );
}
