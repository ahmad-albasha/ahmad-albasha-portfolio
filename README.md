# Ahmad Albasha — Portfolio

Bilingual (English / Arabic RTL) portfolio of an AI-focused software engineer. Three colours (paper, ink, vermilion), very large centred headlines that end in a red dot, and a home page that opens like a film: a photograph grows to full screen, a red arch rises over it, and the years move sideways.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · next-intl · Cal.com embed · MDX

---

## Getting started

Requires Node.js 20.9+.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000 → redirects to /en or /ar
```

| Script              | What it does                     |
| ------------------- | -------------------------------- |
| `npm run dev`       | Start the dev server (Turbopack) |
| `npm run build`     | Production build                 |
| `npm run start`     | Serve the production build       |
| `npm run lint`      | ESLint                           |
| `npm run typecheck` | TypeScript, no emit              |

### Environment variables

| Variable               | Purpose                                                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Production URL. Used for canonical URLs, hreflang, sitemap and Open Graph.                  |
| `NEXT_PUBLIC_CAL_LINK` | Cal.com link as `username/event-slug`. If empty, the Book page shows WhatsApp/email instead. |
| `RESEND_API_KEY`       | Optional. Emails contact-form leads via [Resend](https://resend.com). Without it, leads are logged on the server. |
| `CONTACT_TO_EMAIL`     | Where leads are sent (defaults to the email in `data/site.ts`).                              |
| `CONTACT_FROM_EMAIL`   | Verified sender address in Resend.                                                          |

---

## Editing content

All content lives in `/data` and `/messages`. You never need to touch components to update the site.

| File                     | What's in it                                                                              |
| ------------------------ | ----------------------------------------------------------------------------------------- |
| `data/site.ts`           | Name, role, email, **WhatsApp number**, social links, feature flags |
| `data/projects.ts` | `caseStudies` (each has a page), `smallProjects` and `hardwareProjects` |
| `data/timeline.ts` | The years and the skills on the About page |
| `data/certifications.ts` | Certificates. One without a `group` is kept but not shown |
| `data/gallery.ts` | Photos. Add a `caption` only when the occasion is certain |
| `data/services.ts` | The four kinds of work on the services page |
| `data/process.ts` | The four steps of a project |
| `data/posts.ts`          | Blog index                                                                                 |
| `messages/en.json`, `messages/ar.json` | All interface text (headings, buttons, form labels, SEO titles)               |

Content fields that differ by language use `{ en: "…", ar: "…" }`.

### Projects

A case study in `data/projects.ts` tells the problem, the idea, what was hard and how it was solved, a section drawing of the system, screenshots, and where it stands. Leave `media` or `result` out when there is nothing real to show; the page adapts. Images go in `public/projects/`.

### Portrait

`public/images/profile.jpg`, with a square crop for the header in `public/images/avatar.webp`.

### Blog

The blog is scaffolded but hidden (not in the navigation or the sitemap, and marked `noindex`).

1. Write `content/blog/<slug>.mdx`.
2. Register it in `data/posts.ts`.
3. Set `features.blog: true` in `data/site.ts` to publish.

---

## Project structure

```
app/
  [locale]/            Pages (home, projects, projects/[slug], services, about, book, blog)
  api/contact/         Contact form endpoint (validation, honeypot, rate limit, Resend)
  sitemap.ts robots.ts SEO routes (with hreflang alternates)
components/
  ui/                  Section, PageTop, Closing, Stop (headline dot), Button, FilterBar
  layout/              Header, Footer, LanguageSwitcher
  home/                One component per scene of the home page
  projects/            Project list, evidence gate demo, screenshots
  about/ gallery/ contact/
data/                  Editable content
messages/              UI translations
i18n/                  next-intl routing and request config
proxy.ts               Locale detection and redirects
```

### Design tokens

Defined once in `app/globals.css` under `@theme`:

- **Floors:** `floor-film`, `floor-white`, `floor-ink`, `floor-red`. Each sets the `text`, `soft`, `line` and `accent` colours used inside it, so components never pick colours themselves. `Section` sets the ground and a `data-tone` that tells the fixed header which colour to take over it.
- **Type:** Funnel Display and IBM Plex Sans; Readex Pro (headlines) and IBM Plex Sans Arabic. Sizes: `text-room`, `text-statement`, `text-title`, `text-passage`, `text-lead`, `text-note`
- **Spacing:** `room`, `gutter`, `max-w-site`

### RTL

`<html dir="rtl">` is set for Arabic. Layout uses logical properties (`ms-`, `pe-`, `start-`, `border-s`…) so it mirrors automatically. The years on the home page travel in the reading direction.

### Motion

The opening photograph, the sideways years and the progress rail follow the scroll (CSS scroll-driven animation). Browsers without it, and visitors who prefer reduced motion, get the same content in a normal layout. All motion is CSS and stops with `prefers-reduced-motion`. Menu and photo viewer are native `<dialog>` elements.

### Project recordings

`clip` in `data/projects.ts` names a pair of files in `public/clips`: `name.mp4` (silent, 16:10, 1280×800, about 10 seconds) and `name.webp` (its first frame). They load only when on screen, can be paused, and stay still when reduced motion is preferred. A project without a clip shows its description instead.

### Security headers

Set for every route in `next.config.ts` (content policy, HSTS, no framing, no MIME sniffing, referrer and permissions policies). A new external script, frame or image host has to be added to the content policy there, or the browser will block it.

### A note on next-intl's plugin

`next.config.ts` sets the `next-intl/config` alias directly instead of using `next-intl/plugin`. The plugin loads `@swc/core`'s native binary, which refuses to start on some Windows machines (an `ERR_SWC_NATIVE_CACHE` error about directory permissions). The alias is all the plugin does for this project.

---

## Deploying to Vercel

1. Push the repository to GitHub.
2. In Vercel, **Add New → Project**, import the repo (framework preset: Next.js).
3. Add the environment variables from `.env.example`, and set `NEXT_PUBLIC_SITE_URL` to your domain.
4. Deploy, then add your custom domain under **Settings → Domains**.
5. Submit `https://<your-domain>/sitemap.xml` in Google Search Console.

All pages and the Open Graph image are generated at build time. Only `/api/contact` runs on demand.
