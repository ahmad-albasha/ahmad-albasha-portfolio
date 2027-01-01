"use client";

import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { ContactForm, type Lead } from "./ContactForm";

function CalendarLoading() {
  return <p className="p-8 text-soft">{useTranslations("book")("calendarLoading")}</p>;
}

const CalEmbed = dynamic(() => import("./CalEmbed"), { ssr: false, loading: CalendarLoading });

/** The form, and below it the scheduler when a Cal.com link is configured. Sending the form pre-fills the booking. */
export function BookingPanel({ calLink }: { calLink: string }) {
  const t = useTranslations("book");
  const form = useTranslations("form");
  const [lead, setLead] = useState<Lead | null>(null);

  return (
    <div className="flex flex-col gap-16">
      <section aria-labelledby="form-title">
        <h2 id="form-title" className="text-title">
          {form("title")}
        </h2>
        <p className="mt-1 mb-7 text-soft">{form("intro")}</p>
        <ContactForm onSuccess={setLead} />
      </section>

      {calLink && (
        <section aria-labelledby="calendar-title" id="calendar">
          <h2 id="calendar-title" className="text-title">
            {t("calendarTitle")}
          </h2>
          <p className="mt-1 mb-7 text-soft">{lead ? t("prefilled") : t("calendarIntro")}</p>
          <div className="h-[40rem] bg-white">
            <CalEmbed key={lead?.email ?? "anonymous"} calLink={calLink} name={lead?.name} email={lead?.email} notes={lead?.message} />
          </div>
        </section>
      )}
    </div>
  );
}
