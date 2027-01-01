import { getLocale, getTranslations } from "next-intl/server";
import { ContactChannels } from "@/components/contact/ContactChannels";
import { site } from "@/data/site";
import { Link } from "@/i18n/navigation";
import { pages } from "./pages";

/** Who, where, which pages, and every way to write. */
export async function Footer() {
  const [t, nav, locale] = await Promise.all([getTranslations("footer"), getTranslations("nav"), getLocale()]);

  return (
    <footer data-tone="dark" className="floor-ink relative">
      <div className="mx-auto grid max-w-site gap-10 border-t border-line px-gutter py-14 md:grid-cols-[1.5fr_1fr_1fr] md:gap-6">
        <div>
          <p className="font-display text-title font-semibold">{site.name[locale]}</p>
          <p className="mt-1 text-soft">{site.role[locale]}</p>
          <p className="text-soft">{site.location[locale]}</p>
          <p className="mt-8 text-note text-soft">© {new Date().getFullYear()}</p>
        </div>
        <nav aria-label={t("navTitle")}>
          <ul className="grid grid-cols-2 gap-x-6 md:grid-cols-1">
            {pages.map(({ href, key }) => (
              <li key={href}>
                <Link href={href} className="link inline-block py-1.5 no-underline hover:underline">
                  {nav(key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="sr-only">{t("contactTitle")}</h2>
          <ContactChannels />
        </div>
      </div>
    </footer>
  );
}
