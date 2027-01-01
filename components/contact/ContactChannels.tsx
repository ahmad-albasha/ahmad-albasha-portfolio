import { Mail } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { BrandIcon, type Brand } from "@/components/icons/BrandIcons";
import { site, whatsappHref } from "@/data/site";

/** Every way to reach Ahmad, as a plain list of named links. */
export async function ContactChannels() {
  const [t, locale] = await Promise.all([getTranslations("channels"), getLocale()]);
  const channels: { key: Brand | "email"; href: string }[] = [
    { key: "whatsapp", href: whatsappHref(site.contact.whatsappMessage[locale]) },
    { key: "email", href: `mailto:${site.contact.email}` },
    { key: "linkedin", href: site.socials.linkedin },
    { key: "github", href: site.socials.github },
    { key: "instagram", href: site.socials.instagram },
    { key: "facebook", href: site.socials.facebook },
  ];

  return (
    <ul className="grid grid-cols-2 gap-x-6 md:grid-cols-1">
      {channels.map(({ key, href }) => (
        <li key={key}>
          <a
            href={href}
            {...(key === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
            className="link inline-flex items-center gap-3 py-1.5 no-underline hover:underline"
          >
            {key === "email" ? <Mail className="size-4" aria-hidden /> : <BrandIcon name={key} />}
            {t(key)}
          </a>
        </li>
      ))}
    </ul>
  );
}
