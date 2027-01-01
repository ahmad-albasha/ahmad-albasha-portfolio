import { setRequestLocale } from "next-intl/server";
import { Beyond } from "@/components/home/Beyond";
import { Opening } from "@/components/home/Opening";
import { Started } from "@/components/home/Started";
import { Thinking } from "@/components/home/Thinking";
import { Work } from "@/components/home/Work";
import { Years } from "@/components/home/Years";
import { Closing } from "@/components/ui/Closing";
import type { Locale } from "@/i18n/routing";

/** Who he is, how he thinks, how he got here, what he builds, what he starts, how to reach him. */
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  return (
    <>
      <Opening />
      <Thinking />
      <Years />
      <Work />
      <Started />
      <Beyond />
      <Closing />
    </>
  );
}
