import type { Localized } from "@/lib/i18n";
import type { Floor } from "@/components/ui/Section";

/**
 * Portfolio content. Add, remove or reorder projects here; components read from this file only.
 *
 * - `CaseStudy` entries get their own page at /projects/<slug>.
 * - `SmallProject` entries appear as short items (the hardware ones in the home page workshop too).
 * - `result` is optional on purpose: leave it out until there is a real outcome to report.
 *
 * Images: drop files into /public/projects and reference them as "/projects/<file>".
 */

export const projectCategories = ["ai", "web", "mobile", "hardware"] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export interface ProjectMedia {
  src: string;
  alt: Localized;
  /** Explanation shown beside the screenshot. Falls back to `alt`. */
  caption?: Localized;
}

/** One storey of a system's section drawing, listed from the top (what people see) to the ground. */
export interface Storey {
  name: Localized;
  note: Localized;
}

export interface CaseStudy {
  slug: string;
  /** Brand names are kept identical in every language. */
  title: string;
  year: string;
  categories: ProjectCategory[];
  tags: string[];
  /** Ground colour of the top of the case page. */
  floor: Floor;
  liveUrl?: string;
  /** Name of the short recording and its first frame in /public/clips (.mp4 and .webp). */
  clip?: string;
  tagline: Localized;
  role: Localized;
  problem: Localized;
  idea: Localized;
  /** What was hard, and what was done about it. */
  challenges: { problem: Localized; answer: Localized }[];
  section?: Storey[];
  result?: Localized;
  media: ProjectMedia[];
}

export interface SmallProject {
  slug: string;
  title: string;
  year: string;
  categories: ProjectCategory[];
  tags: string[];
  tagline: Localized;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "faqih",
    title: "Faqih",
    year: "2025",
    categories: ["ai", "web"],
    floor: "ink",
    clip: "faqih",
    tags: ["Python", "FastAPI", "RAG", "ChromaDB", "BM25", "Llama 3.3 (Groq)", "React", "PostgreSQL", "Docker"],
    tagline: {
      en: "An Arabic fiqh assistant that answers from one book, shows the page, and says so when the book has no answer.",
      ar: "مساعد فقهي بالعربية يجيب من كتاب واحد، ويُريك الصفحة، ويقولها بوضوح حين لا يجد الجواب في الكتاب.",
    },
    role: { en: "Architecture, AI pipeline, backend and frontend", ar: "المعمارية، ومسار الذكاء الاصطناعي، والواجهتان الخلفية والأمامية" },
    problem: {
      en: "Reliable fiqh rulings are spread across thousands of pages. General chatbots answer religious questions with confidence and no source, or with sources they made up. For a question like this, an answer you cannot check is worse than no answer.",
      ar: "الأحكام الفقهية الموثوقة موزّعة على آلاف الصفحات، والمساعدات العامة تجيب عن الأسئلة الشرعية بثقة دون مصدر، أو بمصادر مختلَقة. وفي سؤال كهذا، الجواب الذي لا يمكن التحقق منه أسوأ من غياب الجواب.",
    },
    idea: {
      en: "Give the assistant one trusted source, the eight volumes of Dr. Wahbah al-Zuhayli’s “Al-Fiqh al-Islami wa Adillatuh”, and let it speak only when it can point to the passage.",
      ar: "أن يكون للمساعد مصدر واحد موثوق، هو المجلدات الثمانية من «الفقه الإسلامي وأدلته» للدكتور وهبة الزحيلي، وألا يتكلم إلا حين يستطيع أن يشير إلى النص.",
    },
    challenges: [
      {
        problem: { en: "The same Arabic word can be typed several ways, and a question rarely uses the book’s wording.", ar: "تُكتب الكلمة العربية نفسها بأكثر من شكل، ونادراً ما يستخدم السائل ألفاظ الكتاب." },
        answer: {
          en: "Every question is searched twice: by meaning, with multilingual-e5 vectors, and by word, with a BM25 index that normalises Arabic spelling. Reciprocal Rank Fusion merges the two lists and a cross-encoder re-ranks them.",
          ar: "يُبحث عن كل سؤال مرتين: بالمعنى عبر متجهات multilingual-e5، وباللفظ عبر فهرس BM25 يوحّد الكتابة العربية. ثم تُدمج القائمتان بخوارزمية RRF ويُعاد ترتيبهما بنموذج cross-encoder.",
        },
      },
      {
        problem: { en: "A language model will always say something, even with nothing to go on.", ar: "النموذج اللغوي سيقول شيئاً دائماً، حتى لو لم يكن لديه ما يستند إليه." },
        answer: {
          en: "An evidence gate stands before the model. It weighs score strength, the gap between results, how many of the question’s terms are covered, and whether the topic belongs to the book. If the evidence is thin, no model is called.",
          ar: "تقف «بوابة أدلة» قبل النموذج، تزن قوة النتائج، والفارق بينها، ومقدار ما غطّته من ألفاظ السؤال، وهل الموضوع من مجال الكتاب أصلاً. فإن ضعف الدليل، لا يُستدعى أي نموذج.",
        },
      },
      {
        problem: { en: "People ask follow-ups such as “and for travellers?”, which mean nothing on their own.", ar: "يسأل الناس أسئلة متابِعة مثل «وللمسافر؟»، وهي بلا معنى وحدها." },
        answer: {
          en: "Each message is first rewritten into a complete question using the conversation so far, then searched.",
          ar: "تُعاد صياغة كل رسالة إلى سؤال كامل بالاستفادة من المحادثة السابقة، ثم يبدأ البحث.",
        },
      },
    ],
    section: [
      { name: { en: "The chat", ar: "المحادثة" }, note: { en: "An Arabic, right-to-left React interface. Each source opens to its original excerpt.", ar: "واجهة React عربية، يُفتح فيها كل مصدر على نصه الأصلي." } },
      { name: { en: "The writer", ar: "الكاتب" }, note: { en: "Llama 3.3 writes only from the chosen passages and numbers its citations.", ar: "يكتب Llama 3.3 من المقاطع المختارة فقط، ويرقّم إحالاته." } },
      { name: { en: "The evidence gate", ar: "بوابة الأدلة" }, note: { en: "Decides whether the book really answers the question.", ar: "تقرّر هل في الكتاب جواب فعلاً." } },
      { name: { en: "Two searches", ar: "بحثان" }, note: { en: "By meaning and by word, merged and re-ranked.", ar: "بالمعنى وباللفظ، ثم دمج وإعادة ترتيب." } },
      { name: { en: "The book", ar: "الكتاب" }, note: { en: "Eight volumes in 6,235 passages, each with its volume and page.", ar: "ثمانية مجلدات في 6,235 مقطعاً، لكل منها مجلده وصفحته." } },
    ],
    result: {
      en: "A working assistant, packaged to deploy with Docker Compose. Every answer links to the volume and page it came from, follow-ups keep their context, and questions outside the book are declined. The backend is covered by 36 automated tests.",
      ar: "مساعد يعمل، وجاهز للنشر عبر Docker Compose. كل جواب مربوط بمجلده وصفحته، والأسئلة المتابِعة تحفظ سياقها، والأسئلة الخارجة عن الكتاب يُعتذر عنها. وتغطي الواجهة الخلفية 36 اختباراً آلياً.",
    },
    media: [
      {
        src: "/projects/faqiah-answer.png",
        alt: { en: "Answer about wiping over leather socks, with numbered citations", ar: "جواب عن المسح على الخفين مع إحالات مرقّمة" },
        caption: { en: "The ruling, the agreed conditions and the duration, each marked with the passage it came from.", ar: "الحكم والشروط المتفق عليها ومدة المسح، وكلٌّ منها مربوط برقم المقطع الذي أُخذ منه." },
      },
      {
        src: "/projects/faqiah-sources.png",
        alt: { en: "Follow-up question with an expanded source card", ar: "سؤال متابِع مع بطاقة مصدر مفتوحة" },
        caption: { en: "A follow-up understood from context. Opening a source shows the exact excerpt from the book.", ar: "سؤال متابِع يُفهم من السياق، وبفتح المصدر يظهر النص الأصلي من الكتاب." },
      },
      {
        src: "/projects/faqiah-refusal.png",
        alt: { en: "Out-of-scope question declined", ar: "الاعتذار عن سؤال خارج النطاق" },
        caption: { en: "A question outside the book, declined before any model is called.", ar: "سؤال خارج الكتاب، يُعتذر عنه قبل استدعاء أي نموذج." },
      },
      {
        src: "/projects/faqiah-home.png",
        alt: { en: "Welcome screen with suggested questions", ar: "شاشة الترحيب مع أسئلة مقترحة" },
        caption: { en: "The start screen, with a reminder to consult scholars before acting on a ruling.", ar: "شاشة البداية، وفيها تنبيه بمراجعة أهل العلم قبل العمل بالحكم." },
      },
    ],
  },
  {
    slug: "emergencyx",
    title: "EmergencyX",
    year: "2026",
    categories: ["ai"],
    floor: "film",
    clip: "emergencyx",
    tags: ["C#", ".NET / WinForms", "SQL Server", "Python", "LightGBM", "scikit-learn"],
    tagline: {
      en: "Emergency triage software that estimates how likely a patient is to be admitted, and is open about its limits.",
      ar: "برنامج فرز لقسم الطوارئ يقدّر احتمال دخول المريض إلى المستشفى، ويصرّح بحدوده.",
    },
    role: { en: "Desktop app, database and machine-learning integration", ar: "التطبيق المكتبي وقاعدة البيانات ودمج نموذج تعلّم الآلة" },
    problem: {
      en: "In a crowded emergency department, knowing early who is likely to be admitted helps staff plan beds and order care. But triage notes are often on paper or in free text, so no model can learn from them, and what finally happened is rarely linked to what was known at the door.",
      ar: "في قسم طوارئ مزدحم، تساعد معرفة المرضى المرجّح دخولهم مبكراً على تجهيز الأسرّة وترتيب الرعاية. لكن ملاحظات الفرز تُكتب غالباً على الورق أو كنص حر، فلا يستفيد منها أي نموذج، ونادراً ما تُربط النتيجة النهائية بما كان معروفاً عند الباب.",
    },
    idea: {
      en: "Make the record structured from the first question. The nurse fills in six short steps, and the model reads the same record the clinician sees.",
      ar: "أن يكون السجل منظّماً من السؤال الأول: يملأ الممرض ست خطوات قصيرة، ويقرأ النموذج السجل نفسه الذي يراه الطبيب.",
    },
    challenges: [
      {
        problem: { en: "Free text cannot feed a model, but nurses need to work fast.", ar: "النص الحر لا يصلح مدخلاً للنموذج، والممرض يحتاج إلى السرعة." },
        answer: {
          en: "Complaints are picked from the official NHAMCS list of 837 reasons for visit. Twenty-two chronic conditions are recorded as yes, no or unknown, so “not asked” is never mistaken for “no”.",
          ar: "تُختار الشكوى من قائمة NHAMCS الرسمية التي تضم 837 سبباً للزيارة، وتُسجَّل 22 حالة مزمنة بنعم أو لا أو غير معروف، فلا يختلط «لم يُسأل» مع «لا».",
        },
      },
      {
        problem: { en: "The app is in C#, the model is in Python.", ar: "التطبيق بلغة C#، والنموذج بلغة Python." },
        answer: {
          en: "A Python bridge turns each visit into the model’s 55 features, checks that the model files are intact, and returns a calibrated probability with a low, medium or high group.",
          ar: "يحوّل جسر بلغة Python كل زيارة إلى متغيرات النموذج الـ55، ويتحقق من سلامة ملفاته، ثم يعيد احتمالاً معايَراً مع فئة خطر منخفضة أو متوسطة أو عالية.",
        },
      },
      {
        problem: { en: "A model trained on American data may not hold elsewhere.", ar: "النموذج المدرَّب على بيانات أمريكية قد لا يصمد في مكان آخر." },
        answer: {
          en: "It was tested on 1,267 visits from a Korean dataset. The ranking held, with a ROC-AUC of 0.77. The calibration did not, and has to be redone locally before any real use.",
          ar: "اختُبر على 1,267 زيارة من بيانات كورية. صمد الترتيب بقيمة ROC-AUC بلغت 0.77، ولم تصمد المعايرة، ويجب أن تُعاد محلياً قبل أي استخدام فعلي.",
        },
      },
    ],
    section: [
      { name: { en: "The clinician decides", ar: "القرار للطبيب" }, note: { en: "Every result screen says it is decision support only.", ar: "تذكّر كل شاشة نتيجة بأنها أداة لدعم القرار فقط." } },
      { name: { en: "The estimate", ar: "التقدير" }, note: { en: "A calibrated probability and a risk group.", ar: "احتمال معايَر وفئة خطر." } },
      { name: { en: "The bridge", ar: "الجسر" }, note: { en: "Python, 55 features and an integrity check.", ar: "Python و55 متغيراً وتحقق من السلامة." } },
      { name: { en: "The record", ar: "السجل" }, note: { en: "SQL Server keeps each prediction with its exact input, and the real outcome beside it.", ar: "يحفظ SQL Server كل تنبؤ مع مدخلاته بالضبط، وإلى جانبه النتيجة الفعلية." } },
      { name: { en: "Six steps at triage", ar: "ست خطوات عند الفرز" }, note: { en: "Registration, arrival, complaint, vital signs, history, review.", ar: "التسجيل، والوصول، والشكوى، والعلامات الحيوية، والتاريخ المرضي، والمراجعة." } },
    ],
    result: {
      en: "A complete system that runs from triage to the recorded outcome, covered by an end-to-end test and 39 unit tests. It is a research model, not validated for clinical use, and the app says so on every result.",
      ar: "نظام متكامل يعمل من الفرز حتى تسجيل النتيجة، ويغطيه اختبار شامل و39 اختبار وحدة. وهو نموذج بحثي غير معتمد للاستخدام السريري، ويصرّح التطبيق بذلك مع كل نتيجة.",
    },
    media: [
      { src: "/projects/emergencyx-complaint.png", alt: { en: "Chief complaint, coded from the NHAMCS reason-for-visit list", ar: "الشكوى الرئيسية مرمّزة من قائمة أسباب الزيارة في NHAMCS" } },
      { src: "/projects/emergencyx-triage.png", alt: { en: "Triage step: acuity and first vital signs", ar: "خطوة الفرز: درجة الأولوية والعلامات الحيوية الأولى" } },
      { src: "/projects/emergencyx-history.png", alt: { en: "Medical history: each condition is yes, no or unknown", ar: "التاريخ المرضي: كل حالة بنعم أو لا أو غير معروف" } },
      { src: "/projects/emergencyx-ai-risk.png", alt: { en: "The estimate, with its warnings, for a test patient", ar: "التقدير مع تنبيهاته، لمريض تجريبي" } },
      { src: "/projects/emergencyx-risk-history.png", alt: { en: "Every earlier prediction stays on record", ar: "كل تنبؤ سابق يبقى في السجل" } },
    ],
  },
  {
    slug: "edunation-magazine",
    title: "EduNation",
    year: "2024",
    categories: ["web"],
    floor: "film",
    liveUrl: "https://edunationmagazine.com",
    clip: "edunation",
    tags: ["WordPress", "Editorial design", "UI/UX", "Arabic / RTL", "SEO"],
    tagline: {
      en: "A student magazine I founded and edit, and the bilingual website I designed and built for it.",
      ar: "مجلة طلابية أسستُها وأحرّرها، وموقعها ثنائي اللغة الذي صممته وطوّرته.",
    },
    role: { en: "Founder and editor. Design and development of the website.", ar: "المؤسس والمحرر، ومصمم الموقع ومطوّره." },
    problem: {
      en: "EduNation is written, edited and designed by students of the School of Education at LIU. Each issue has a theme, but there was no single place online to read the issues, find the writers or share an article.",
      ar: "يكتب EduNation ويحرّرها ويصمّمها طلاب كلية التربية في جامعة LIU، ولكل عدد ثيمة. لكن لم يكن هناك مكان واحد على الإنترنت لقراءة الأعداد أو معرفة الكتّاب أو مشاركة مقال.",
    },
    idea: {
      en: "Build the site the way a magazine is built: the issue comes first, and every article belongs to one.",
      ar: "أن يُبنى الموقع كما تُبنى المجلة: العدد أولاً، وكل مقال ينتمي إلى عدد.",
    },
    challenges: [
      {
        problem: { en: "Articles arrive in Arabic and in English, often in the same issue.", ar: "تصل المقالات بالعربية والإنجليزية، وغالباً في العدد نفسه." },
        answer: { en: "Layouts work in both directions, so an English review can sit beside an Arabic editorial without either looking translated.", ar: "تعمل التخطيطات في الاتجاهين، فتجاور مراجعة إنجليزية افتتاحيةً عربية دون أن تبدو إحداهما مترجمة." },
      },
      {
        problem: { en: "Student teams change, and the next editor has to be able to publish.", ar: "تتغير الفرق الطلابية، ويجب أن يستطيع المحرر التالي النشر." },
        answer: { en: "Each issue follows the same structure: cover, theme, articles, writers. The team can publish a new one without touching code.", ar: "يتبع كل عدد البنية نفسها: غلاف وثيمة ومقالات وكتّاب، فيستطيع الفريق نشر عدد جديد دون لمس الكود." },
      },
      {
        problem: { en: "Student writers deserve credit for their work.", ar: "يستحق الكتّاب الطلاب أن يُنسب إليهم عملهم." },
        answer: { en: "Every article carries its writer, issue and reading time, with pages for the team and for new contributors.", ar: "يحمل كل مقال اسم كاتبه وعدده ومدة قراءته، مع صفحات للفريق وللمساهمين الجدد." },
      },
    ],
    result: {
      en: "Five issues are online with their articles, from “LIU” and “Palestine” to “Mental Health”, “Multiple Worlds, One Self” and the January 2026 issue.",
      ar: "خمسة أعداد منشورة على الإنترنت بمقالاتها، من «LIU» و«Palestine» إلى «Mental Health» و«Multiple Worlds, One Self» وعدد يناير 2026.",
    },
    media: [
      { src: "/projects/edunation-issue.png", alt: { en: "Issue 05: “A slow pulse in a fast time”", ar: "العدد الخامس: «نبضٌ بطيء في زمن سريع»" } },
      { src: "/projects/edunation-articles.png", alt: { en: "Articles from the latest issue, in both languages", ar: "مقالات العدد الأحدث باللغتين" } },
      { src: "/projects/edunation-issues.png", alt: { en: "The archive of all five issues", ar: "أرشيف الأعداد الخمسة" } },
      { src: "/projects/edunation-article.png", alt: { en: "An article page, credited to its writer", ar: "صفحة مقال منسوبة إلى كاتبتها" } },
    ],
  },
  {
    slug: "mikeandkals",
    title: "Mike & Kals",
    year: "2026",
    categories: ["web"],
    floor: "ink",
    liveUrl: "https://mikeandkals.com",
    clip: "mikeandkals",
    tags: ["Web design", "UI/UX", "Animation", "English / Arabic", "SEO"],
    tagline: {
      en: "A one-page website that explains eleven salon services without overwhelming anyone.",
      ar: "موقع من صفحة واحدة يشرح إحدى عشرة خدمة لصالون تجميل دون أن يُربك الزائرة.",
    },
    role: { en: "Design and development of the website", ar: "تصميم الموقع وتطويره" },
    problem: {
      en: "The salon’s online presence was a social feed and a phone number. Clients had no way to see the full range of services or understand the pricing before they called.",
      ar: "كان حضور الصالون على الإنترنت حسابات تواصل ورقم هاتف، فلم تكن العميلات قادرات على رؤية الخدمات كاملة أو فهم الأسعار قبل الاتصال.",
    },
    idea: {
      en: "Treat the service list as a book. Eleven chapters, one line each, and you open only the one you came for.",
      ar: "أن تُعامَل قائمة الخدمات ككتاب: أحد عشر فصلاً، سطر لكل فصل، ولا تفتح الزائرة إلا ما جاءت من أجله.",
    },
    challenges: [
      {
        problem: { en: "Eleven disciplines, from cuts to bridal work, on one page.", ar: "أحد عشر تخصصاً، من القص إلى تجهيز العرائس، في صفحة واحدة." },
        answer: { en: "Each service opens into its own detail view with a booking button, and the page itself stays short.", ar: "تُفتح كل خدمة في نافذة تفاصيل خاصة مع زر حجز، وتبقى الصفحة نفسها قصيرة." },
      },
      {
        problem: { en: "Clients keep asking the same questions, in two languages.", ar: "تتكرر أسئلة العميلات نفسها، وبلغتين." },
        answer: { en: "A question section with an English / Arabic switch answers what people really ask, including why some prices start with “from”.", ar: "قسم أسئلة بزر تبديل بين العربية والإنجليزية يجيب عمّا يُسأل فعلاً، ومنه لماذا تبدأ بعض الأسعار بكلمة «من»." },
      },
    ],
    result: {
      en: "The site is live. Clients can browse every service, read the answers in Arabic or English, and reach the team on WhatsApp in one tap.",
      ar: "الموقع منشور ويعمل. تتصفح العميلة كل الخدمات، وتقرأ الإجابات بالعربية أو الإنجليزية، وتصل إلى الفريق عبر واتساب بلمسة واحدة.",
    },
    media: [
      { src: "/projects/mikeandkals-services.png", alt: { en: "The service list, set like a table of contents", ar: "قائمة الخدمات مصفوفة كفهرس كتاب" } },
      { src: "/projects/mikeandkals-faq.png", alt: { en: "Questions and answers, with a language switch", ar: "الأسئلة والأجوبة مع زر تبديل اللغة" } },
      { src: "/projects/mikeandkals-location.png", alt: { en: "Location, parking and contact", ar: "الموقع والمواقف والتواصل" } },
    ],
  },
  {
    slug: "mikai",
    title: "MIKAI",
    year: "2025",
    categories: ["mobile", "ai"],
    floor: "ink",
    tags: ["Flutter", "Dart", "FastAPI", "Firebase", "GPT-4o"],
    tagline: {
      en: "A salon booking app with an assistant that suggests treatments from a client’s own history.",
      ar: "تطبيق حجز لصالون، فيه مساعد يقترح العلاجات بناءً على سجل العميلة نفسها.",
    },
    role: { en: "Product design, mobile app and backend", ar: "تصميم المنتج وتطبيق الجوال والواجهة الخلفية" },
    problem: {
      en: "Clients booked by phone and direct message, and staff kept the schedule by hand.",
      ar: "كانت العميلات يحجزن بالهاتف والرسائل، وكان الفريق يدير المواعيد يدوياً.",
    },
    idea: {
      en: "Put booking, services and loyalty in one app, and let the assistant work from what the salon already knows about the client.",
      ar: "أن يجتمع الحجز والخدمات وبرنامج الولاء في تطبيق واحد، وأن يعمل المساعد ممّا يعرفه الصالون عن العميلة أصلاً.",
    },
    challenges: [
      {
        problem: { en: "A free slot on screen has to be free in reality.", ar: "الموعد الظاهر متاحاً على الشاشة يجب أن يكون متاحاً فعلاً." },
        answer: { en: "Availability is read in real time from Firebase, and notifications confirm each change.", ar: "تُقرأ المواعيد المتاحة لحظياً من Firebase، وتؤكد الإشعارات كل تغيير." },
      },
      {
        problem: { en: "Generic suggestions are easy to ignore.", ar: "الاقتراحات العامة يسهل تجاهلها." },
        answer: { en: "A FastAPI service gives GPT-4o the client’s history and preferences, so a suggestion starts from what they have already chosen.", ar: "تزوّد خدمة FastAPI نموذج GPT-4o بسجل العميلة وتفضيلاتها، فينطلق الاقتراح ممّا اختارته من قبل." },
      },
    ],
    media: [],
  },
];

export const smallProjects: SmallProject[] = [
  {
    slug: "events-invitation",
    title: "Events Invitation",
    year: "2024",
    categories: ["web", "mobile"],
    tagline: { en: "Digital invitations with RSVP", ar: "دعوات رقمية مع تأكيد الحضور" },
    tags: ["Web app", "RSVP"],
  },
  {
    slug: "modern-laptop-stand",
    title: "Modern Laptop Stand",
    year: "2023",
    categories: ["hardware"],
    tagline: { en: "A motorised, ergonomic laptop stand", ar: "حامل حاسوب مريح يعمل بمحركات" },
    tags: ["Arduino", "C++", "3D printing"],
  },
  {
    slug: "modern-plants-environment",
    title: "Modern Plants Environment",
    year: "2023",
    categories: ["hardware"],
    tagline: { en: "A smart system that looks after plants", ar: "نظام ذكي للعناية بالنباتات" },
    tags: ["Arduino", "Sensors", "IoT"],
  },
];

export const hardwareProjects = smallProjects.filter((p) => p.categories.includes("hardware"));

export function getCaseStudy(slug: string) {
  return caseStudies.find((p) => p.slug === slug);
}
