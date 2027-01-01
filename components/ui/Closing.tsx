import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { site, whatsappHref } from "@/data/site";
import { Section } from "./Section";
import { Stop } from "./Stop";

/** The end of every page: one large invitation, running straight into the footer. */
export async function Closing() {
  const [t, locale] = await Promise.all([getTranslations("closing"), getLocale()]);

  return (
    <Section id="contact-us" floor="red" labelledBy="contact-us-title">
      <div className="mx-auto flex max-w-site flex-col items-center px-gutter py-room text-center">
        <h2 id="contact-us-title" className="text-[clamp(3rem,1rem+9vw,10rem)] leading-[0.95] tracking-[-0.035em] rtl:text-[clamp(2.75rem,1rem+7.5vw,8.5rem)] rtl:leading-[1.25] rtl:tracking-normal">
          <Stop>{t("title")}</Stop>
        </h2>
        <p className="mt-8 max-w-[34rem] text-lead">{t("body")}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/book">{t("write")}</ButtonLink>
          <ButtonLink href={whatsappHref(site.contact.whatsappMessage[locale])} external variant="outline">
            {t("whatsapp")}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
