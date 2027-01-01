import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Stop } from "@/components/ui/Stop";
import { getCaseStudy } from "@/data/projects";
import { Link } from "@/i18n/navigation";

/** Issue titles exactly as printed on the magazine. */
const issues = [
  { title: "LIU", lang: "en" },
  { title: "Palestine", lang: "en" },
  { title: "Mental Health", lang: "en" },
  { title: "Multiple Worlds, One Self", lang: "en" },
  { title: "نبضٌ بطيء في زمن سريع", lang: "ar" },
];

/** The two things he founded: the magazine and the AI Club. */
export async function Started() {
  const [t, club] = await Promise.all([getTranslations("home.edunation"), getTranslations("home.club")]);

  return (
    <>
      <Section id="edunation" floor="film" labelledBy="edunation-title">
        <div className="mx-auto max-w-site px-gutter py-room">
          <h2 id="edunation-title" className="text-center text-room">
            <Stop>EduNation.</Stop>
          </h2>
          <p className="mx-auto mt-7 max-w-[40rem] text-center text-lead">{t("body")}</p>
          <ul aria-label={t("coversLabel")} className="-mx-gutter mt-14 flex snap-x scroll-px-gutter gap-4 overflow-x-auto px-gutter pb-3 md:mx-0 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible md:px-0">
            {issues.map(({ title, lang }, i) => (
              <li key={title} className="w-[46vw] max-w-[13rem] shrink-0 snap-start md:w-auto md:max-w-none">
                <Image src={`/projects/edunation-cover-0${i + 1}.png`} alt="" width={225} height={301} className="h-auto w-full" />
                <p className="mt-3 text-note text-soft">{t("issue", { n: i + 1 })}</p>
                <p lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="leading-snug font-medium ltr:text-left rtl:text-right">
                  {title}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            <ButtonLink href={getCaseStudy("edunation-magazine")!.liveUrl!} external>
              {t("visit")}
            </ButtonLink>
            <Link href="/projects/edunation-magazine" className="link py-2 font-medium">
              {t("case")}
            </Link>
          </div>
        </div>
      </Section>

      <Section id="club" floor="white" labelledBy="club-title">
        <div className="mx-auto flex min-h-[90svh] max-w-site flex-col items-center justify-center px-gutter py-room text-center">
          <h2 id="club-title" className="max-w-[14ch] text-room rtl:max-w-[11em]">
            <Stop>{club("statement")}</Stop>
          </h2>
          <p className="mt-8 max-w-[40rem] text-lead">{club("body")}</p>
        </div>
      </Section>
    </>
  );
}
