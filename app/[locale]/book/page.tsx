import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BookingPanel } from "@/components/contact/BookingPanel";
import { ContactChannels } from "@/components/contact/ContactChannels";
import { Section } from "@/components/ui/Section";
import { site } from "@/data/site";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/book">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/book", title: t("bookTitle"), description: t("bookDescription") });
}

export default async function BookPage({ params }: PageProps<"/[locale]/book">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("book");

  return (
    <Section as="div" floor="film">
      <div className="mx-auto grid max-w-site gap-x-20 gap-y-14 px-gutter pt-20 pb-room md:pt-28 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <h1 className="text-room">{t("title")}</h1>
          <p className="mt-7 max-w-[30rem] text-lead">{t("intro")}</p>
          <h2 className="mt-12 text-title max-lg:hidden">{t("directTitle")}</h2>
          <div className="mt-4 max-lg:hidden">
            <ContactChannels />
          </div>
        </div>
        <BookingPanel calLink={site.calLink} />
        <div className="lg:hidden">
          <h2 className="text-title">{t("directTitle")}</h2>
          <div className="mt-4">
            <ContactChannels />
          </div>
        </div>
      </div>
    </Section>
  );
}
