"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { pages } from "./pages";

/** Is the page dark under the header? Sections say so with `data-tone`; the last one touching the line wins. */
function useDarkBehind(pathname: string) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const zones = [...document.querySelectorAll<HTMLElement>("main [data-tone], footer[data-tone]")];
    const touching = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) touching.add(e.target);
          else touching.delete(e.target);
        }
        const top = zones.filter((z) => touching.has(z)).at(-1);
        if (top) setDark(top.dataset.tone === "dark");
      },
      { rootMargin: "-9% 0px -91% 0px" },
    );
    zones.forEach((z) => observer.observe(z));
    return () => observer.disconnect();
  }, [pathname]);

  return dark;
}

/**
 * Nothing but type over the page. Wide screens: the menu in one margin, the portrait and a line showing
 * how far down the page you are in the other. Small screens: name and menu button.
 */
export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const dark = useDarkBehind(pathname);
  const menu = useRef<HTMLDialogElement>(null);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const close = () => menu.current?.close();

  useEffect(() => close(), [pathname]);

  const [first, ...rest] = pages;
  const linkClass = (href: string) => cn("link inline-block py-1", isActive(href) ? "decoration-red decoration-4" : "no-underline hover:underline");

  return (
    <header className={cn("pointer-events-none fixed inset-x-0 top-0 z-50 transition-colors duration-300 [&_a]:pointer-events-auto [&_button]:pointer-events-auto", dark ? "text-white" : "text-ink")}>
      {/* Small screens: a bar of the page's own ground, so text never runs through the name */}
      <div className={cn("flex h-16 items-center justify-between gap-4 px-gutter transition-colors duration-300 xl:hidden", dark ? "bg-ink" : "bg-film")}>
        <Link href="/" className="flex items-center gap-3 font-display leading-none font-bold">
          <Image src={site.avatar} alt="" width={80} height={80} priority className="size-9 rounded-full" />
          {site.name[locale]}
        </Link>
        <div className="flex items-center">
          <LanguageSwitcher />
          <button type="button" onClick={() => menu.current?.showModal()} aria-haspopup="dialog" className="-me-2 min-h-12 px-2 font-semibold">
            {t("openMenu")}
          </button>
        </div>
      </div>

      <nav aria-label={t("label")} className="absolute start-8 top-8 hidden max-w-32 xl:block 2xl:start-14">
        <Link href={first.href} aria-current={isActive(first.href) ? "page" : undefined} className={cn("link inline-block font-display text-title font-bold", isActive(first.href) ? "decoration-red decoration-4" : "decoration-2")}>
          {t(first.key)}
        </Link>
        <ul className="mt-3 flex flex-col text-[0.9375rem] font-medium">
          {rest.map(({ href, key }) => (
            <li key={href}>
              <Link href={href} aria-current={isActive(href) ? "page" : undefined} className={linkClass(href)}>
                {t(key)}
              </Link>
            </li>
          ))}
          <li className="mt-2">
            <LanguageSwitcher className="min-h-8 px-0" />
          </li>
        </ul>
      </nav>

      <div className="absolute end-8 top-8 hidden flex-col items-center xl:flex 2xl:end-14">
        <Link href="/" aria-label={`${site.name[locale]}, ${t("home")}`} className="block">
          <Image src={site.avatar} alt="" width={160} height={160} priority className="size-20 rounded-full" />
        </Link>
        <span aria-hidden className="relative mt-8 block h-[38svh] w-px bg-current/30">
          <span className="rail-fill absolute inset-x-[-1px] inset-y-0 origin-top bg-current" />
        </span>
      </div>

      <dialog ref={menu} aria-label={t("label")} className="floor-ink pointer-events-auto m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-y-auto open:flex">
        <div className="flex h-16 shrink-0 items-center justify-between px-gutter">
          <Link href="/" onClick={close} className="font-display font-bold">
            {site.name[locale]}
          </Link>
          <button type="button" onClick={close} className="-me-2 min-h-12 px-2 font-semibold">
            {t("closeMenu")}
          </button>
        </div>
        <nav aria-label={t("label")} className="flex grow flex-col justify-center px-gutter py-8">
          <ul>
            {[{ href: "/", key: "home" as const }, ...pages].map(({ href, key }) => (
              <li key={href} className="border-t border-line last:border-b">
                <Link href={href} onClick={close} aria-current={pathname === href ? "page" : undefined} className={cn("block py-3.5 font-display text-statement font-bold", pathname === href && "text-accent")}>
                  {t(key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
