import type { Localized } from "@/lib/i18n";

/** The kinds of work offered on /services. `id` is the page anchor. */
export interface Service {
  id: string;
  title: Localized;
  description: Localized;
  deliverables: Localized<string[]>;
  idealFor: Localized;
  timeline: Localized;
  stack: string[];
  /** Slug of the case study that shows this kind of work. */
  project: string;
}

export const services: Service[] = [
  {
    id: "ai-systems",
    project: "faqih",
    title: { en: "AI systems", ar: "أنظمة الذكاء الاصطناعي" },
    description: {
      en: "Assistants, search over your own documents, and predictive models. I design them so you can check where an answer came from and see what the system does when it is unsure.",
      ar: "مساعدات، وبحث في مستنداتك، ونماذج تنبؤية. أصمّمها بحيث تستطيع التحقق من مصدر كل جواب، ورؤية ما يفعله النظام حين لا يكون واثقاً.",
    },
    deliverables: {
      en: ["Assistants that answer from your documents, in Arabic and English", "Automation of repetitive steps with language models", "Prediction models trained on your data", "Tests that show how well it works"],
      ar: ["مساعدات تجيب من مستنداتك، بالعربية والإنجليزية", "أتمتة الخطوات المتكررة بالنماذج اللغوية", "نماذج تنبؤ مدرّبة على بياناتك", "اختبارات تُظهر جودة النظام"],
    },
    idealFor: { en: "Teams with documents or data they cannot use well yet", ar: "الفرق التي تملك مستندات أو بيانات لا تستفيد منها كما يجب" },
    timeline: { en: "3 to 8 weeks", ar: "من 3 إلى 8 أسابيع" },
    stack: ["Python", "FastAPI", "OpenAI", "LangChain", "Vector databases"],
  },
  {
    id: "web-development",
    project: "edunation-magazine",
    title: { en: "Websites and web apps", ar: "مواقع وتطبيقات ويب" },
    description: {
      en: "Sites, web apps and dashboards in one language or two. Arabic pages are designed right to left from the start.",
      ar: "مواقع وتطبيقات ويب ولوحات تحكم بلغة أو لغتين. تُصمَّم الصفحات العربية من اليمين إلى اليسار منذ البداية.",
    },
    deliverables: {
      en: ["Websites for organisations and products", "Web apps and dashboards", "Arabic and English versions that both read naturally", "Content you can edit yourself"],
      ar: ["مواقع للمؤسسات والمنتجات", "تطبيقات ويب ولوحات تحكم", "نسختان عربية وإنجليزية تُقرآن بشكل طبيعي", "محتوى تستطيع تعديله بنفسك"],
    },
    idealFor: { en: "Work that deserves a better explanation than it has now", ar: "عمل يستحق أن يُشرح أفضل ممّا هو الآن" },
    timeline: { en: "2 to 6 weeks", ar: "من أسبوعين إلى 6 أسابيع" },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "WordPress"],
  },
  {
    id: "mobile-apps",
    project: "mikai",
    title: { en: "Mobile apps", ar: "تطبيقات الجوال" },
    description: {
      en: "Flutter apps for iOS and Android from one codebase, with the backend they need: accounts, bookings, notifications.",
      ar: "تطبيقات Flutter لنظامي iOS وAndroid من قاعدة كود واحدة، مع الواجهة الخلفية التي تحتاجها: حسابات وحجوزات وإشعارات.",
    },
    deliverables: {
      en: ["An app for iOS and Android", "Backend and admin panel", "Help with publishing to the stores", "Support after release"],
      ar: ["تطبيق لنظامي iOS وAndroid", "واجهة خلفية ولوحة إدارة", "المساعدة في النشر على المتاجر", "دعم بعد الإطلاق"],
    },
    idealFor: { en: "A new product, or a service moving off paper and phone calls", ar: "منتج جديد، أو خدمة تنتقل من الورق والاتصالات" },
    timeline: { en: "6 to 12 weeks", ar: "من 6 إلى 12 أسبوعاً" },
    stack: ["Flutter", "Dart", "Firebase", "FastAPI"],
  },
  {
    id: "custom-software",
    project: "emergencyx",
    title: { en: "Tools and prototypes", ar: "أدوات ونماذج أولية" },
    description: {
      en: "Internal tools, desktop software, connections between systems, and hardware prototypes with Arduino or Raspberry Pi.",
      ar: "أدوات داخلية، وبرامج سطح مكتب، وربط بين الأنظمة، ونماذج عتاد أولية بـ Arduino أو Raspberry Pi.",
    },
    deliverables: {
      en: ["Internal tools and desktop software", "Integrations between systems you already use", "IoT and robotics prototypes"],
      ar: ["أدوات داخلية وبرامج سطح مكتب", "ربط الأنظمة التي تستخدمها أصلاً", "نماذج أولية لإنترنت الأشياء والروبوتات"],
    },
    idealFor: { en: "Teams held together by spreadsheets and copy-paste", ar: "الفرق التي تعتمد على الجداول والنسخ واللصق" },
    timeline: { en: "Depends on the project", ar: "حسب المشروع" },
    stack: ["Python", "C# / .NET", "PostgreSQL", "Arduino"],
  },
];
