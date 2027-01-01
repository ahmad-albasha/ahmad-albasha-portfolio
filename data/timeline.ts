import type { Localized } from "@/lib/i18n";

/**
 * The years shown on the home page, newest first. Every entry is backed by a
 * degree, a certificate, a photograph in /public/gallery or a project in data/projects.ts.
 */
export const timeline: { year: string; events: Localized[] }[] = [
  {
    year: "2026",
    events: [
      { en: "Built EmergencyX, triage software with an admission-risk model", ar: "بنيتُ EmergencyX، برنامج فرز للطوارئ مع نموذج لتقدير احتمال الدخول" },
      { en: "Published the fifth issue of EduNation", ar: "صدر العدد الخامس من EduNation" },
    ],
  },
  {
    year: "2025",
    events: [
      { en: "BSc in Computer Science, Lebanese International University", ar: "بكالوريوس في علوم الحاسوب، الجامعة اللبنانية الدولية" },
      { en: "Judged the RoboGeex AI Challenge", ar: "حَكَم في RoboGeex AI Challenge" },
      { en: "Built Faqih. Completed Codecademy’s Machine Learning/AI Engineer path", ar: "بنيتُ «فقيه»، وأتممتُ مسار مهندس تعلّم الآلة والذكاء الاصطناعي في Codecademy" },
    ],
  },
  {
    year: "2024",
    events: [
      { en: "Second place in the LIU Speech Competition", ar: "المركز الثاني في مسابقة الخطابة في LIU" },
      { en: "Helped plan and organise the ninth annual Brunch on the Bekaa campus", ar: "شاركتُ في التخطيط لفعالية Brunch السنوية التاسعة وتنظيمها في حرم البقاع" },
      { en: "Cisco CyberOps Associate and two CCNA courses", ar: "دورة CyberOps Associate ودورتا CCNA من Cisco" },
    ],
  },
  {
    year: "2022",
    events: [
      { en: "Began computer science at LIU", ar: "بدأتُ دراسة علوم الحاسوب في LIU" },
      { en: "Arduino training with the RoboTech Club, then IoT and Raspberry Pi in early 2023", ar: "تدريب Arduino مع نادي RoboTech، ثم إنترنت الأشياء وRaspberry Pi مطلع 2023" },
    ],
  },
  {
    year: "2020",
    events: [{ en: "Licence Technique in organisational management, Rafik Hariri Technical Institute", ar: "إجازة فنية في إدارة المنظمات، معهد رفيق الحريري الفني" }],
  },
  {
    year: "2018",
    events: [{ en: "Technicien Supérieur in architectural and building technology, Rafik Hariri Technical Institute", ar: "امتياز فني في علوم وتكنولوجيا العمارة والبناء، معهد رفيق الحريري الفني" }],
  },
];

/** Degrees, in the order they were taken. Shown on the About page. */
export const degrees: { year: string; field: Localized; place: Localized }[] = [
  { year: "2018", field: { en: "Architectural and building technology", ar: "علوم وتكنولوجيا العمارة والبناء" }, place: { en: "Technicien Supérieur, Rafik Hariri Technical Institute", ar: "امتياز فني، معهد رفيق الحريري الفني" } },
  { year: "2020", field: { en: "Organisational management", ar: "إدارة المنظمات" }, place: { en: "Licence Technique, Rafik Hariri Technical Institute", ar: "إجازة فنية، معهد رفيق الحريري الفني" } },
  { year: "2025", field: { en: "Computer science", ar: "علوم الحاسوب" }, place: { en: "BSc, Lebanese International University", ar: "بكالوريوس، الجامعة اللبنانية الدولية" } },
];

/** Tools used in the projects and trainings shown on this site. */
export const skills = {
  ai: ["Python", "RAG", "LLMs", "Transformers", "ChromaDB", "LightGBM", "scikit-learn"],
  software: ["FastAPI", "React", "Next.js", "TypeScript", "PostgreSQL", "SQL Server", "Docker"],
  mobile: ["Flutter", "Dart", "Firebase", "C# / .NET"],
  hardware: ["Arduino", "Raspberry Pi", "IoT", "C++"],
} as const;
