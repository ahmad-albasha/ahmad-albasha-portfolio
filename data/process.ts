import type { Localized } from "@/lib/i18n";

/** How a project moves, in order. */
export const processSteps: { title: Localized; description: Localized; duration: Localized }[] = [
  {
    title: { en: "Talk", ar: "نتحدث" },
    description: { en: "A free 30-minute call about what you need, who will use it and what limits you have.", ar: "مكالمة مجانية من 30 دقيقة عمّا تحتاجه، ومن سيستخدمه، وما حدودك." },
    duration: { en: "Day 1", ar: "اليوم الأول" },
  },
  {
    title: { en: "Draw", ar: "نرسم" },
    description: { en: "A written plan: scope, milestones, timeline and price. You can say no at this point.", ar: "خطة مكتوبة: النطاق والمراحل والجدول والسعر. وتستطيع أن تقول لا عند هذه النقطة." },
    duration: { en: "Within 48 hours", ar: "خلال 48 ساعة" },
  },
  {
    title: { en: "Build", ar: "نبني" },
    description: { en: "Short rounds with a live preview link, so you see it grow and can change your mind early.", ar: "جولات قصيرة مع رابط معاينة مباشر، فترى العمل ينمو وتستطيع تغيير رأيك مبكراً." },
    duration: { en: "Weekly updates", ar: "تحديث أسبوعي" },
  },
  {
    title: { en: "Hand over", ar: "نسلّم" },
    description: { en: "Release, documentation and handover, with support once people start using it.", ar: "إطلاق وتوثيق وتسليم، مع دعم حين يبدأ الناس باستخدامه." },
    duration: { en: "Release and after", ar: "الإطلاق وما بعده" },
  },
];
