import type { Metadata, Viewport } from "next";
import { Funnel_Display, IBM_Plex_Sans, IBM_Plex_Sans_Arabic, Readex_Pro } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/data/site";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/seo";

const display = Funnel_Display({ subsets: ["latin"], variable: "--font-funnel", display: "swap" });
const sans = IBM_Plex_Sans({ subsets: ["latin"], variable: "--font-plex", display: "swap" });
const arabicDisplay = Readex_Pro({ subsets: ["arabic"], variable: "--font-readex", display: "swap", preload: false });
const arabicSans = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600"], variable: "--font-plex-arabic", display: "swap", preload: false });

export const viewport: Viewport = {
  themeColor: "#eff0ec",
  colorScheme: "light",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    metadataBase: new URL(site.url),
    applicationName: site.name[locale],
    authors: [{ name: site.name.en, url: site.url }],
    creator: site.name.en,
    formatDetection: { telephone: false },
    ...pageMetadata({ locale, title: t("siteTitle"), description: t("siteDescription") }),
    // After the spread so child pages get the "Page — Name" template.
    title: { default: t("siteTitle"), template: `%s · ${site.name[locale]}` },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "nav" });

  return (
    <html
      data-scroll-behavior="smooth"
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={cn(display.variable, sans.variable, locale === "ar" && arabicSans.variable, locale === "ar" && arabicDisplay.variable)}
    >
      <body className="floor-film">
        <a href="#main" className="sr-only z-[60] bg-ink px-4 py-3 text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4">
          {t("skip")}
        </a>
        <NextIntlClientProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </NextIntlClientProvider>
        <JsonLd locale={locale} />
      </body>
    </html>
  );
}
