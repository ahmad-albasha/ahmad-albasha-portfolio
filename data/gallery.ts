import type { Localized } from "@/lib/i18n";

/**
 * Photos from events, honors, trainings and student activities, shown on /gallery.
 * Shown in this order within each category — strongest shots first.
 *
 * Images live in /public/gallery (resized to at most 1600px). Width and height are the file's
 * real size so the masonry grid reserves space before each photo loads.
 */

export const galleryCategories = ["honors", "talks", "workshops", "activities"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export interface GalleryPhoto {
  src: string;
  width: number;
  height: number;
  category: GalleryCategory;
  /** Only for photos whose occasion is certain (a dated certificate, plaque or banner in the picture). */
  caption?: Localized;
}

export const gallery: GalleryPhoto[] = [
  /* ─────────────── Honors & awards ─────────────── */
  { src: "/gallery/activity-06.jpg", width: 1200, height: 1600, category: "honors", caption: { en: "Judging panel award, RoboGeex AI Challenge, July 2025", ar: "درع لجنة التحكيم، RoboGeex AI Challenge، تموز 2025" } },
  { src: "/gallery/activity-02.jpg", width: 1200, height: 1600, category: "honors" },
  { src: "/gallery/activity-07.jpg", width: 1200, height: 1600, category: "honors", caption: { en: "At the podium", ar: "على المنبر" } },
  { src: "/gallery/activity-03.jpg", width: 1200, height: 1600, category: "honors" },
  { src: "/gallery/activity-04.jpg", width: 1200, height: 1600, category: "honors" },
  { src: "/gallery/activity-05.jpg", width: 1600, height: 1200, category: "honors", caption: { en: "The RoboGeex AI Challenge 2025 on stage", ar: "على منصة RoboGeex AI Challenge 2025" } },
  { src: "/gallery/activity-01.jpg", width: 900, height: 1598, category: "honors" },
  { src: "/gallery/activity-41.jpg", width: 900, height: 1598, category: "honors", caption: { en: "Organising the ninth annual Brunch, May 2024", ar: "تنظيم فعالية Brunch السنوية التاسعة، أيار 2024" } },
  { src: "/gallery/activity-43.jpg", width: 900, height: 1598, category: "honors", caption: { en: "Student debate on the voting age, LIU, May 2024", ar: "مناظرة طلابية حول سن الاقتراع، LIU، أيار 2024" } },
  { src: "/gallery/activity-52.jpg", width: 900, height: 1600, category: "honors", caption: { en: "Second place, LIU Speech Competition, April 2024", ar: "المركز الثاني، مسابقة الخطابة في LIU، نيسان 2024" } },
  { src: "/gallery/activity-44.jpg", width: 1179, height: 1513, category: "honors" },
  { src: "/gallery/activity-54.jpg", width: 900, height: 1600, category: "honors" },
  { src: "/gallery/activity-53.jpg", width: 1600, height: 900, category: "honors" },
  { src: "/gallery/activity-45.jpg", width: 1600, height: 900, category: "honors", caption: { en: "Receiving certificates in the LIU auditorium", ar: "تسلّم الشهادات في قاعة LIU" } },
  { src: "/gallery/activity-39.jpg", width: 1600, height: 1067, category: "honors" },
  { src: "/gallery/activity-30.jpg", width: 1439, height: 960, category: "honors" },
  { src: "/gallery/activity-22.jpg", width: 900, height: 1600, category: "honors" },
  { src: "/gallery/activity-14.jpg", width: 900, height: 1600, category: "honors" },
  { src: "/gallery/activity-16.jpg", width: 900, height: 1600, category: "honors" },
  { src: "/gallery/activity-17.jpg", width: 900, height: 1600, category: "honors" },
  /* ─────────────── Talks, panels & judging ─────────────── */
  { src: "/gallery/activity-46.jpg", width: 1066, height: 1600, category: "talks", caption: { en: "Speaking outdoors on campus, in front of the press microphones", ar: "كلمة في ساحة الجامعة أمام ميكروفونات الصحافة" } },
  { src: "/gallery/activity-42.jpg", width: 1200, height: 1600, category: "talks", caption: { en: "At the lectern in the LIU auditorium", ar: "على منبر قاعة LIU" } },
  { src: "/gallery/activity-47.jpg", width: 1065, height: 1600, category: "talks" },
  { src: "/gallery/activity-48.jpg", width: 1066, height: 1600, category: "talks" },
  { src: "/gallery/activity-49.jpg", width: 1067, height: 1600, category: "talks" },
  { src: "/gallery/activity-38.jpg", width: 1200, height: 1600, category: "talks" },
  { src: "/gallery/activity-40.jpg", width: 900, height: 1598, category: "talks" },
  { src: "/gallery/activity-19.jpg", width: 1066, height: 1599, category: "talks", caption: { en: "Listening, between two questions", ar: "إصغاء بين سؤالين" } },
  { src: "/gallery/activity-20.jpg", width: 1186, height: 1598, category: "talks" },
  { src: "/gallery/activity-18.jpg", width: 1600, height: 1066, category: "talks", caption: { en: "Conferring at the panel table", ar: "تشاور على طاولة الجلسة" } },
  { src: "/gallery/activity-11.jpg", width: 1600, height: 1066, category: "talks", caption: { en: "The panel, seen from the audience", ar: "الجلسة كما يراها الحضور" } },
  { src: "/gallery/activity-23.jpg", width: 1439, height: 960, category: "talks", caption: { en: "On stage in the LIU auditorium, in front of a full hall", ar: "على منصة قاعة LIU أمام حضور ملأ القاعة" } },
  { src: "/gallery/activity-31.jpg", width: 1439, height: 960, category: "talks" },
  { src: "/gallery/activity-32.jpg", width: 900, height: 1600, category: "talks" },
  { src: "/gallery/activity-50.jpg", width: 1439, height: 960, category: "talks" },
  /* ─────────────── Trainings & workshops ─────────────── */
  { src: "/gallery/activity-63.jpg", width: 1115, height: 627, category: "workshops", caption: { en: "Certificates at the Raspberry Pi training, with the robot kits on the table", ar: "شهادات تدريب Raspberry Pi، والروبوتات التعليمية على الطاولة" } },
  { src: "/gallery/activity-68.jpg", width: 1125, height: 633, category: "workshops", caption: { en: "Arduino training, level 1, with the LIU RoboTech Club, November 2022", ar: "تدريب Arduino، المستوى الأول، مع نادي RoboTech في LIU، تشرين الثاني 2022" } },
  { src: "/gallery/activity-69.jpg", width: 1125, height: 633, category: "workshops", caption: { en: "Arduino training, level 1, November 2022", ar: "تدريب Arduino، المستوى الأول، تشرين الثاني 2022" } },
  { src: "/gallery/activity-65.jpg", width: 720, height: 1280, category: "workshops", caption: { en: "Internet of Things training, February 2023", ar: "تدريب إنترنت الأشياء، شباط 2023" } },
  { src: "/gallery/activity-67.jpg", width: 900, height: 1599, category: "workshops" },
  { src: "/gallery/activity-64.jpg", width: 960, height: 540, category: "workshops" },
  { src: "/gallery/activity-24.jpg", width: 1440, height: 1080, category: "workshops" },
  { src: "/gallery/activity-15.jpg", width: 1600, height: 1200, category: "workshops", caption: { en: "A full stage of certificates at LIU", ar: "منصة مليئة بالشهادات في LIU" } },
  { src: "/gallery/activity-13.jpg", width: 1600, height: 1066, category: "workshops" },
  { src: "/gallery/activity-12.jpg", width: 1600, height: 1127, category: "workshops" },
  /* ─────────────── Student activities & volunteering ─────────────── */
  { src: "/gallery/activity-76.jpg", width: 1600, height: 1048, category: "activities" },
  { src: "/gallery/activity-70.jpg", width: 1600, height: 1132, category: "activities", caption: { en: "The EduNation banner at the annual Brunch", ar: "لافتة EduNation في فعالية Brunch السنوية" } },
  { src: "/gallery/activity-75.jpg", width: 1600, height: 1066, category: "activities", caption: { en: "The eighth annual Brunch, with the team", ar: "فعالية Brunch السنوية الثامنة مع الفريق" } },
  { src: "/gallery/activity-28.jpg", width: 1439, height: 960, category: "activities", caption: { en: "Orientation Day at LIU", ar: "اليوم التعريفي في LIU" } },
  { src: "/gallery/activity-29.jpg", width: 1600, height: 1200, category: "activities", caption: { en: "Computer science and IT stand at LIU", ar: "جناح علوم الحاسوب وتكنولوجيا المعلومات في LIU" } },
  { src: "/gallery/activity-21.jpg", width: 1600, height: 1200, category: "activities" },
  { src: "/gallery/activity-25.jpg", width: 960, height: 1280, category: "activities" },
  { src: "/gallery/activity-26.jpg", width: 1600, height: 1200, category: "activities" },
  { src: "/gallery/activity-08.jpg", width: 1600, height: 1090, category: "activities" },
  { src: "/gallery/activity-59.jpg", width: 1600, height: 1200, category: "activities", caption: { en: "With the students in the campus courtyard", ar: "مع الطلاب في باحة الجامعة" } },
  { src: "/gallery/activity-60.jpg", width: 1200, height: 1600, category: "activities", caption: { en: "Putting up the board before an activity", ar: "تجهيز اللوح قبل أحد الأنشطة" } },
  { src: "/gallery/activity-66.jpg", width: 1280, height: 960, category: "activities" },
  { src: "/gallery/activity-73.jpg", width: 1536, height: 1152, category: "activities" },
  { src: "/gallery/activity-77.jpg", width: 1280, height: 960, category: "activities" },
  { src: "/gallery/activity-72.jpg", width: 1200, height: 1600, category: "activities" },
  { src: "/gallery/activity-57.jpg", width: 1600, height: 900, category: "activities", caption: { en: "Behind the book table", ar: "خلف طاولة الكتب" } },
  { src: "/gallery/activity-71.jpg", width: 1280, height: 960, category: "activities" },
  { src: "/gallery/activity-74.jpg", width: 1280, height: 1010, category: "activities" },
  { src: "/gallery/activity-61.jpg", width: 1280, height: 720, category: "activities" },
  { src: "/gallery/activity-37.jpg", width: 1280, height: 960, category: "activities" },
  { src: "/gallery/activity-33.jpg", width: 1600, height: 900, category: "activities" },
  { src: "/gallery/activity-34.jpg", width: 1600, height: 900, category: "activities" },
  { src: "/gallery/activity-35.jpg", width: 1600, height: 1202, category: "activities" },
  { src: "/gallery/activity-55.jpg", width: 1280, height: 834, category: "activities" },
  { src: "/gallery/activity-09.jpg", width: 1280, height: 720, category: "activities" },
  { src: "/gallery/activity-10.jpg", width: 1280, height: 960, category: "activities" },
  { src: "/gallery/activity-36.jpg", width: 1280, height: 960, category: "activities", caption: { en: "Around the table with the team", ar: "حول الطاولة مع الفريق" } },
  { src: "/gallery/activity-51.jpg", width: 960, height: 1280, category: "activities" },
  { src: "/gallery/activity-56.jpg", width: 1280, height: 960, category: "activities" },
  { src: "/gallery/activity-58.jpg", width: 1600, height: 747, category: "activities" },
];
