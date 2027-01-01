import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { PageTop } from "@/components/ui/PageTop";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <PageTop floor="film" title={t("title")} intro={t("body")}>
      <ButtonLink href="/" className="mt-9">
        {t("back")}
      </ButtonLink>
    </PageTop>
  );
}
