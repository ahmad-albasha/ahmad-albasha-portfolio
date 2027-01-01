"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "@/lib/cn";

/** Text from the two recorded sessions shown in the project's screenshots. */
const sessions = {
  in: {
    question: "ما حكم المسح على الخفين؟",
    reply: "المسح على الخفين جائز (رخصة) في المذاهب الأربعة للوضوء، ولا يجوز إذا كان الوضوء مستلزمًا الغسل (الجنابة)",
  },
  out: {
    question: "ما هي عاصمة اليابان؟",
    reply: "يبدو أن هذا السؤال خارج نطاق «فقيه»؛ فهو يجيب عن المسائل الفقهية اعتماداً على كتاب «الفقه الإسلامي وأدلته» للدكتور وهبة الزحيلي، ولم أجد في الكتاب ما يتعلق بسؤالك.",
  },
} as const;

/** Faqih's evidence gate: one question passes to the answer side, the other is stopped before any model is called. */
export function EvidenceGate() {
  const t = useTranslations("home.gate");
  const english = useLocale() === "en";
  const [choice, setChoice] = useState<keyof typeof sessions>("in");
  const open = choice === "in";
  const session = sessions[choice];

  const reply = (
    <div key={choice} className="appear">
      <p lang="ar" dir="rtl" className="font-[family-name:var(--font-plex-arabic),var(--font-plex),sans-serif] text-lead leading-[1.85]">
        {session.reply}
        {open && <span className="ms-2 inline-grid size-6 place-items-center bg-red align-middle text-note leading-none text-white">1</span>}
      </p>
      {(open || english) && <p className="mt-4 text-note text-soft">{t(open ? "answerGloss" : "refusalGloss")}</p>}
    </div>
  );

  return (
    <div>
      <div role="group" aria-label={t("label")} className="flex flex-col gap-3 sm:flex-row">
        {(["in", "out"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={choice === key}
            onClick={() => setChoice(key)}
            className={cn(
              "min-h-14 grow border-2 px-5 py-3 text-start transition-colors duration-200 sm:basis-0",
              choice === key ? "border-text bg-text text-floor" : "border-line hover:border-text",
            )}
          >
            <span lang="ar" dir="rtl" className="block text-start font-[family-name:var(--font-plex-arabic),sans-serif] text-lg">
              {sessions[key].question}
            </span>
            {english && <span className="mt-0.5 block text-note opacity-80">{t(key === "in" ? "inScope" : "outScope")}</span>}
          </button>
        ))}
      </div>

      <div className="mt-6 grid border-2 border-line md:grid-cols-2" aria-live="polite">
        <div className="flex flex-col gap-6 p-5 md:min-h-[21rem] md:p-8">
          <div>
            <h3 className="font-display text-lg font-semibold">{t("weighs")}</h3>
            <ul className="mt-3 flex flex-col gap-1.5 text-soft">
              {(["check1", "check2", "check3", "check4"] as const).map((key) => (
                <li key={key} className="flex gap-3">
                  <span aria-hidden className="mt-[0.62em] size-2 shrink-0 bg-accent" />
                  {t(key)}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-auto font-medium text-accent">{t(open ? "open" : "shut")}</p>
          {!open && reply}
        </div>

        <div
          data-open={open}
          className={cn(
            "border-t-4 p-5 transition-colors duration-500 md:border-s-4 md:border-t-0 md:p-8",
            open ? "border-accent" : "ground-hatch min-h-24 border-line text-line",
          )}
        >
          {open && (
            <>
              <h3 className="mb-3 font-display text-lg font-semibold">{t("answerSide")}</h3>
              {reply}
            </>
          )}
        </div>
      </div>
      <p className="mt-3 text-note text-soft">{t("note")}</p>
    </div>
  );
}
