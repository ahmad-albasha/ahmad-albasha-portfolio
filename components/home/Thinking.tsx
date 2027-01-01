import { getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/Section";
import { Stop } from "@/components/ui/Stop";

/** What architecture left him with, on the red that rises over the hall. */
export async function Thinking() {
  const t = await getTranslations("home.think");

  return (
    <Section floor="red" labelledBy="think-title" className="arch">
      <div className="mx-auto max-w-site px-gutter py-room">
        <h2 id="think-title" className="mx-auto max-w-[18ch] text-center text-room">
          <Stop>{t("title")}</Stop>
        </h2>
        <p className="mt-8 text-center text-lead">{t("intro")}</p>
        <ul className="mt-16 lg:mt-28">
          {(["load", "visible", "edge"] as const).map((key) => (
            <li key={key} className="grid gap-x-12 gap-y-3 border-t-2 border-white/40 py-9 lg:grid-cols-[1.2fr_1fr] lg:py-14">
              <h3 className="max-w-[16ch] text-statement">{t(`habits.${key}.title`)}</h3>
              <p className="max-w-[34rem] text-lead lg:pt-2">{t(`habits.${key}.body`)}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
