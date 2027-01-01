"use client";

import { useLocale, useTranslations } from "next-intl";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { budgetRanges, contactFields, MESSAGE_MIN_LENGTH, projectTypes, type ContactField } from "@/lib/contact";
import { cn } from "@/lib/cn";

export type Lead = Record<ContactField, string>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(lead: Lead): ContactField[] {
  const errors: ContactField[] = [];
  if (!lead.name.trim()) errors.push("name");
  if (!EMAIL_PATTERN.test(lead.email)) errors.push("email");
  if (!lead.projectType) errors.push("projectType");
  if (!lead.budget) errors.push("budget");
  if (lead.message.trim().length < MESSAGE_MIN_LENGTH) errors.push("message");
  return errors;
}

const inputClasses =
  "min-h-13 w-full border-2 border-text/45 bg-white px-4 py-3 text-base text-text transition-colors duration-200 hover:border-text focus:border-text aria-[invalid=true]:border-red-deep";

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="-mt-1 text-note text-soft">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="text-note text-red-deep">
          {error}
        </p>
      )}
    </div>
  );
}

/** Qualification / contact form. Posts to /api/contact; motion-free by design. */
export function ContactForm({ onSuccess }: { onSuccess?: (lead: Lead) => void }) {
  const t = useTranslations("form");
  const locale = useLocale();
  const uid = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errors, setErrors] = useState<ContactField[]>([]);

  const id = (field: ContactField) => `${uid}-${field}`;
  const fieldProps = (field: ContactField, hint = false) => {
    const invalid = errors.includes(field);
    return {
      id: id(field),
      name: field,
      "aria-invalid": invalid,
      "aria-describedby": [hint && `${id(field)}-hint`, invalid && `${id(field)}-error`].filter(Boolean).join(" ") || undefined,
    };
  };
  const errorFor = (field: ContactField) => (errors.includes(field) ? t(`errors.${field}`) : undefined);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const lead = Object.fromEntries(contactFields.map((f) => [f, String(data.get(f) ?? "")])) as Lead;

    const invalid = validate(lead);
    setErrors(invalid);
    if (invalid.length > 0) {
      form.querySelector<HTMLElement>(`#${CSS.escape(id(invalid[0]))}`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, locale, company: String(data.get("company") ?? "") }),
      });
      const json = (await res.json()) as { ok: boolean; fields?: ContactField[] };
      if (res.status === 422 && json.fields) {
        setErrors(json.fields.filter((f) => contactFields.includes(f)));
        setStatus("idle");
        return;
      }
      if (!json.ok) throw new Error();
      setStatus("success");
      form.reset();
      onSuccess?.(lead);
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="border-s-4 border-red bg-white px-6 py-5">
        <p className="text-lead">{t("success")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={id("name")} label={t("name")} error={errorFor("name")}>
          <input {...fieldProps("name")} type="text" autoComplete="name" required className={inputClasses} />
        </Field>
        <Field id={id("email")} label={t("email")} error={errorFor("email")}>
          <input {...fieldProps("email")} type="email" autoComplete="email" inputMode="email" dir="ltr" required className={cn(inputClasses, "rtl:text-right")} />
        </Field>
        <Field id={id("projectType")} label={t("projectType")} error={errorFor("projectType")}>
          <select {...fieldProps("projectType")} required defaultValue="" className={inputClasses}>
            <option value="" disabled>
              {t("select")}
            </option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {t(`projectTypes.${type}`)}
              </option>
            ))}
          </select>
        </Field>
        <Field id={id("budget")} label={t("budget")} error={errorFor("budget")}>
          <select {...fieldProps("budget")} required defaultValue="" className={inputClasses}>
            <option value="" disabled>
              {t("select")}
            </option>
            {budgetRanges.map((range) => (
              <option key={range} value={range}>
                {t(`budgets.${range}`)}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field id={id("message")} label={t("message")} error={errorFor("message")} hint={t("messageHint")}>
        <textarea {...fieldProps("message", true)} rows={6} required className={cn(inputClasses, "resize-y")} />
      </Field>

      {/* Honeypot — hidden from people and assistive tech, tempting for bots. */}
      <div aria-hidden className="sr-only">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col items-start gap-3">
        <button type="submit" disabled={status === "sending"} className={buttonClasses({ className: "min-w-40" })}>
          {status === "sending" ? t("sending") : t("submit")}
        </button>
        <p className="text-note text-soft">{t("privacy")}</p>
      </div>
      <p role="alert" className="text-red-deep empty:hidden">
        {status === "error" ? t("error") : ""}
      </p>
    </form>
  );
}
