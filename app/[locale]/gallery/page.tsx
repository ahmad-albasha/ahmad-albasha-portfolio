import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { GalleryExplorer } from "@/components/gallery/GalleryExplorer";
import { Closing } from "@/components/ui/Closing";
import { PageTop } from "@/components/ui/PageTop";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/gallery">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/gallery", title: t("galleryTitle"), description: t("galleryDescription") });
}

export default async function GalleryPage({ params }: PageProps<"/[locale]/gallery">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("gallery");

  return (
    <>
      <PageTop floor="film" title={t("title")} intro={t("intro")} />
      <div data-tone="light" className="floor-white">
        <div className="mx-auto max-w-site px-gutter pt-10 pb-room">
          <GalleryExplorer />
        </div>
      </div>
      <Closing />
    </>
  );
}
