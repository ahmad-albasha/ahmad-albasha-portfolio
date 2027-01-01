import { getLocale, getTranslations } from "next-intl/server";
import { certificationGroups, certifications } from "@/data/certifications";
import { monthYear } from "@/lib/i18n";

/** All certificates as a compact index. Each group opens on its own; the first is open. */
export async function Certificates() {
  const [t, locale] = await Promise.all([getTranslations("about"), getLocale()]);

  return (
    <div className="mt-10">
      {certificationGroups.map((group, i) => {
        const items = certifications.filter((c) => c.group === group);
        return (
          <details key={group} open={i === 0} className="group border-t border-line last:border-b">
            <summary className="flex items-baseline justify-between gap-4 py-5 marker:content-none [&::-webkit-details-marker]:hidden">
              <h3 className="link text-title no-underline hover:underline">{t(`certGroups.${group}`)}</h3>
              <span className="flex items-center gap-4 text-soft">
                {items.length}
                <span aria-hidden className="relative size-4 before:absolute before:inset-x-0 before:top-1/2 before:h-0.5 before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 after:bg-current group-open:after:hidden" />
              </span>
            </summary>
            <ul className="pb-8">
              {items.map((c) => (
                <li key={c.title} className="grid gap-x-8 py-3 md:grid-cols-[1fr_14rem_7rem_11rem] md:items-baseline">
                  <p className="font-medium">
                    <bdi lang="en">{c.title}</bdi>
                  </p>
                  <p className="text-soft">
                    <bdi>{c.issuer}</bdi>
                  </p>
                  <p className="text-soft">{c.issued && monthYear(c.issued, locale)}</p>
                  <p className="flex gap-5">
                    {(c.file ?? c.image) && (
                      <a href={c.file ?? c.image} target="_blank" rel="noopener noreferrer" aria-label={t("opensCertificate", { title: c.title })} className="link py-1">
                        {t("view")}
                      </a>
                    )}
                    {c.credentialUrl && (
                      <a href={c.credentialUrl} target="_blank" rel="noopener noreferrer" aria-label={t("verifyLabel", { issuer: c.issuer, title: c.title })} className="link py-1">
                        {t("verify")}
                      </a>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </details>
        );
      })}
    </div>
  );
}
