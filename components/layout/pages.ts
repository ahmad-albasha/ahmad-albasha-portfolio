import { site } from "@/data/site";

type PageKey = "projects" | "about" | "services" | "gallery" | "blog" | "book";

/** Primary navigation. The blog appears only when enabled in data/site.ts. */
export const pages: { href: string; key: PageKey }[] = [
  { href: "/projects", key: "projects" },
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/gallery", key: "gallery" },
  ...(site.features.blog ? [{ href: "/blog", key: "blog" as const }] : []),
  { href: "/book", key: "book" },
];
