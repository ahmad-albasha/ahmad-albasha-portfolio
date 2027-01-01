"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const target = useLocale() === "en" ? "ar" : "en";

  return (
    <Link href={pathname} locale={target} hrefLang={target} lang={target} aria-label={`${t("language")}: ${t("switchTo")}`} className={cn("link inline-flex items-center no-underline hover:underline", className ?? "min-h-12 px-3")}>
      {t("switchTo")}
    </Link>
  );
}
