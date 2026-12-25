import { RedesignSection } from "@/components/redesign/Section";
import { RichContent } from "@/components/redesign/RichContent";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";
import { faqPageSchema, jsonLd } from "@/lib/schema";
import type { RichBlock } from "@/lib/redesign/types";

type FaqItem = { question: string; answer: string };

function SupplementShell({
  kind,
  blocks,
  faq,
}: {
  kind: string;
  blocks: RichBlock[];
  faq: FaqItem[];
}) {
  return (
    <RedesignSection tone="mist" kind={kind} pad="compact">
      <ScrollReveal>
        <RichContent blocks={blocks} />
      </ScrollReveal>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqPageSchema(faq)) }} />
    </RedesignSection>
  );
}

const STORAGE_HUB_FAQ: FaqItem[] = [
  {
    question: "מתי משלבים הובלה עם אחסון תכולה בירושלים?",
    answer:
      "כשיש פער בין יום הפינוי ליום הכניסה, כשיש שיפוץ, או כשחלק מהתכולה לא נכנס לדירה החדשה. במצב כזה מעבירים את התכולה ליעד זמני או למחסן, ומתאמים את ההמשך בנפרד.",
  },
  {
    question: "איך בוחרים בין אחסון קצר לאחסון ארוך?",
    answer:
      "לפי משך הפער והנפח. פער של ימים או שבועות מתאים בדרך כלל לאחסון לטווח קצר. רילוקיישן, שיפוץ ממושך או פינוי מקום מתאימים יותר לאחסון לטווח ארוך.",
  },
  {
    question: "מה משפיע על עלות הובלה ואחסון, בלי מחיר קבוע מראש?",
    answer:
      "נפח התכולה, משך האחסון, מספר שלבי ההובלה, מרחק, קומות וגישה למשאית, ואריזה. הצעה מדויקת ניתנת אחרי פירוט הפריטים והמועדים.",
  },
];

const STORAGE_HUB_BODY: RichBlock[] = [
  {
    kind: "h",
    level: 2,
    html: "הובלה ואחסון בירושלים — מתי זה השילוב הנכון",
    as: 2,
  },
  {
    kind: "p",
    html: "<p>העמוד הזה הוא נקודת הכניסה ל<strong>אחסון תכולה בירושלים</strong>. אם אתם מחפשים <strong>הובלה ואחסון</strong> או <strong>הובלה ואחסנה</strong> באותה עיר, השאלה הראשונה היא לא רק איפה לאחסן, אלא האם צריך להעביר את התכולה פעמיים: מהדירה למחסן, ואחר כך מהמחסן ליעד.</p>",
  },
  {
    kind: "list",
    ordered: false,
    items: [
      "<strong>פינוי מוקדם מהכניסה</strong> — ראו <a href=\"/אחסון-תכולה-לטווח-קצר/\">אחסון לטווח קצר</a> ואת <a href=\"/הדירה-החדשה-לא-מוכנה-הובלה-ואחסון-תכולה-בירושלים/\">מדריך הובלה ואחסון בין דירות</a>.",
      "<strong>אחסון תכולת דירה</strong> כשהדירה החדשה עדיין לא מוכנה — <a href=\"/אחסון-תכולת-דירה/\">אחסון תכולת דירה</a>.",
      "<strong>תקופה ארוכה</strong> — רילוקיישן או שיפוץ ממושך: <a href=\"/אחסון-תכולה-לטווח-ארוך/\">אחסון לטווח ארוך</a>.",
      "<strong>גורמי עלות בלי התחייבות למחיר</strong> — <a href=\"/מחיר-אחסון-תכולה-בירושלים/\">מחיר אחסון תכולה בירושלים</a>.",
    ],
  },
  {
    kind: "h",
    level: 2,
    html: "תהליך הובלה ואחסון בקצרה",
    as: 2,
  },
  {
    kind: "list",
    ordered: true,
    items: [
      "ממיינים מה עובר ליעד, מה נכנס לאחסון, ומה לא עובר בכלל.",
      "אורזים לפי משך האחסון — קרטונים מתויגים וריהוט מוגן.",
      "מתאמים הובלה מהכתובת הנוכחית אל המחסן או אל יעד ביניים.",
      "כשהיעד מוכן, מתאמים את ההובלה השנייה בנפרד.",
    ],
  },
  {
    kind: "h",
    level: 3,
    html: "שאלות נפוצות על הובלה ואחסון בירושלים",
    as: 3,
  },
  {
    kind: "p",
    html: `<p><strong>${STORAGE_HUB_FAQ[0].question}</strong> ${STORAGE_HUB_FAQ[0].answer}</p>`,
  },
  {
    kind: "p",
    html: `<p><strong>${STORAGE_HUB_FAQ[1].question}</strong> ${STORAGE_HUB_FAQ[1].answer}</p>`,
  },
  {
    kind: "p",
    html: `<p><strong>${STORAGE_HUB_FAQ[2].question}</strong> ${STORAGE_HUB_FAQ[2].answer}</p>`,
  },
  {
    kind: "p",
    html: `<p>לתיאום הובלה ואחסון בירושלים: <a href="/הצעת-מחיר/">טופס הצעת מחיר</a> או <a href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a>. להובלת דירה עצמה: <a href="/הובלת-דירה-בירושלים/">הובלת דירה בירושלים</a>.</p>`,
  },
];

const SHORT_TERM_FAQ: FaqItem[] = [
  {
    question: "מה נחשב אחסנה לטווח קצר במעבר דירה?",
    answer:
      "אחסון לימים או לשבועות, עד שהדירה החדשה מוכנה או עד סיום שיפוץ קצר. זה פתרון לפער זמנים, לא למחסן קבוע.",
  },
  {
    question: "האם חייבים לאחסן את כל תכולת הדירה?",
    answer:
      "לא. אפשר להעביר חלק מהפריטים ליעד זמני ולאחסן רק את מה שאין לו מקום. מיון מראש מקטין הובלה כפולה.",
  },
  {
    question: "מה כדאי לברר לפני אחסון קצר?",
    answer:
      "משך משוער, נפח, גישה למחסן, האם צריך הובלה בשני שלבים, ואיך מאריכים אם הכניסה נדחית. מחיר מדויק נקבע לפי הפרטים האלה.",
  },
];

const SHORT_TERM_BODY: RichBlock[] = [
  {
    kind: "h",
    level: 2,
    html: "אחסנה לטווח קצר — כשהפינוי מוקדם מהכניסה",
    as: 2,
  },
  {
    kind: "p",
    html: "<p><strong>אחסנה לטווח קצר</strong> מתאימה כשצריך לפנות דירה ואין עדיין כניסה מסודרת. בירושלים זה קורה כשמסירת מפתח נדחית, כשיש שיפוץ, או כשחוזי השכירות לא חופפים.</p>",
  },
  {
    kind: "list",
    ordered: false,
    items: [
      "רשמו את תאריך הפינוי ואת תאריך הכניסה המשוער, והשאירו חלון גמישות.",
      "הפרידו תיק ל־24 השעות הראשונות — מסמכים, תרופות וציוד יומיומי לא נכנסים למחסן.",
      "אם צריך גם הובלה, תאמו אותה יחד עם האחסון: <a href=\"/הובלת-דירה-בירושלים/\">הובלת דירה בירושלים</a>.",
      "אם הפער מתארך מעבר לשבועות, בדקו מעבר ל<a href=\"/אחסון-תכולה-לטווח-ארוך/\">אחסון לטווח ארוך</a>.",
    ],
  },
  {
    kind: "h",
    level: 3,
    html: "שאלות נפוצות על אחסנה לטווח קצר",
    as: 3,
  },
  {
    kind: "p",
    html: `<p><strong>${SHORT_TERM_FAQ[0].question}</strong> ${SHORT_TERM_FAQ[0].answer}</p>`,
  },
  {
    kind: "p",
    html: `<p><strong>${SHORT_TERM_FAQ[1].question}</strong> ${SHORT_TERM_FAQ[1].answer}</p>`,
  },
  {
    kind: "p",
    html: `<p><strong>${SHORT_TERM_FAQ[2].question}</strong> ${SHORT_TERM_FAQ[2].answer}</p>`,
  },
  {
    kind: "p",
    html: `<p>להשוואת מסלולים: <a href="/אחסון-תכולה-בירושלים/">אחסון תכולה בירושלים</a>, <a href="/אחסון-תכולת-דירה/">אחסון תכולת דירה</a>, <a href="/מחיר-אחסון-תכולה-בירושלים/">גורמי מחיר לאחסון</a>. להצעה: <a href="/הצעת-מחיר/">טופס הצעת מחיר</a> או <a href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a>.</p>`,
  },
];

const GUIDE_FAQ: FaqItem[] = [
  {
    question: "מה עושים קודם במעבר דירה בירושלים: הובלה או ארנונה?",
    answer:
      "מתאמים את מועד ההובלה ואת הצעת המחיר מוקדם, ובמקביל בודקים העברת ארנונה, חשמל ומים. ביום המעבר מצלמים מונים ושומרים מסמכים בנפרד.",
  },
  {
    question: "איפה מעבירים ארנונה על שם השוכר או הקונה בירושלים?",
    answer:
      "באתר עיריית ירושלים, בעמוד העברת בעלות ארנונה. שוכרים נרשמים כמחזיקים; קונים ומוכרים מעבירים את החשבון לפי העסקה.",
  },
  {
    question: "מה עושים אם הדירה החדשה לא מוכנה ביום הפינוי?",
    answer:
      "מתכננים הובלה ואחסון זמני במקום לדחוס את כל התכולה לדיור ביניים. פירוט התהליך נמצא במדריך הובלה ואחסון בין דירות.",
  },
];

const GUIDE_BODY: RichBlock[] = [
  {
    kind: "h",
    level: 2,
    html: "תכנון מעבר דירה בירושלים — לפני ואחרי",
    as: 2,
  },
  {
    kind: "p",
    html: "<p>המדריך נשאר מדריך מידע: סידורים רשמיים, תזמון, ורשימת בדיקה. הוא לא מחליף את עמוד השירות של <a href=\"/הובלת-דירה-בירושלים/\">הובלת דירה בירושלים</a>.</p>",
  },
  {
    kind: "h",
    level: 3,
    html: "רשימת בדיקה לפני יום המעבר",
    as: 3,
  },
  {
    kind: "list",
    ordered: true,
    items: [
      "לקבוע תאריך פינוי ותאריך כניסה, ולבדוק אם יש פער שדורש אחסון.",
      "לבקש הצעת מחיר להובלה עם פירוט קומות, מעלית, חניה ופריטים חריגים.",
      "להעביר ארנונה, חשמל ומים לפי סוג המעבר — שכירות או קנייה.",
      "לצלם מוני חשמל ומים ביציאה ובכניסה.",
      "לתייג קרטונים לפי חדר, ולהכין תיק דחוף שלא עולה על המשאית.",
      "לתאם חניה או נקודת פריקה ברחוב, במיוחד בשכונות עם גישה צרה.",
    ],
  },
  {
    kind: "h",
    level: 3,
    html: "רשימת בדיקה אחרי המעבר",
    as: 3,
  },
  {
    kind: "list",
    ordered: true,
    items: [
      "לוודא שהחשבונות נפתחו על שמכם ושהקריאות נקלטו.",
      "לעדכן כתובת במרשם האוכלוסין ובדואר.",
      "לבדוק שהתכולה הגיעה לפי הרשימה, ולתעד פער אם יש.",
      "אם חלק מהתכולה נשאר במחסן — לתאם את ההובלה השנייה מראש.",
    ],
  },
  {
    kind: "h",
    level: 3,
    html: "קישורים רשמיים מעודכנים",
    as: 3,
  },
  {
    kind: "list",
    ordered: false,
    items: [
      "<a href=\"https://www.jerusalem.muni.il/he/residents/arnona/transferownershipoftheproperty/\">עיריית ירושלים — העברת בעלות ארנונה</a>",
      "<a href=\"https://www.iec.co.il/tenant\">חברת החשמל — עדכון חשבון לשוכרים</a>",
      "<a href=\"https://www.iec.co.il/online/pages/services\">חברת החשמל — שירותים מקוונים</a>",
      "<a href=\"https://www.hagihon.co.il/%D7%A9%D7%99%D7%A8%D7%95%D7%AA-%D7%9C%D7%A7%D7%95%D7%97%D7%95%D7%AA/860-2/\">תאגיד הגיחון — שירות לקוחות</a>",
      "<a href=\"https://www.gov.il/he/service/changing_address\">שינוי כתובת במרשם האוכלוסין</a>",
      "<a href=\"https://www.jerusalem.muni.il/he/residents/communityadmin/\">עיריית ירושלים — מינהלים קהילתיים</a>",
    ],
  },
  {
    kind: "h",
    level: 3,
    html: "תשובות קצרות",
    as: 3,
  },
  {
    kind: "p",
    html: `<p><strong>${GUIDE_FAQ[0].question}</strong> ${GUIDE_FAQ[0].answer}</p>`,
  },
  {
    kind: "p",
    html: `<p><strong>${GUIDE_FAQ[1].question}</strong> ${GUIDE_FAQ[1].answer}</p>`,
  },
  {
    kind: "p",
    html: `<p><strong>${GUIDE_FAQ[2].question}</strong> ${GUIDE_FAQ[2].answer}</p>`,
  },
  {
    kind: "p",
    html: "<p>להמשך מעשי: <a href=\"/הובלת-דירה-בירושלים/\">הובלת דירה בירושלים</a>, <a href=\"/חברת-אריזה-והובלה-בירושלים/\">אריזה והובלה</a>, <a href=\"/אחסון-תכולה-בירושלים/\">אחסון תכולה</a>, <a href=\"/מחירי-הובלת-דירות/\">מחירון הובלת דירות</a>, <a href=\"/הצעת-מחיר/\">הצעת מחיר</a>.</p>",
  },
];

const APARTMENT_FAQ: FaqItem[] = [
  {
    question: "מה כוללת הובלת דירה בירושלים?",
    answer:
      "העמסה, הובלה ופריקה של תכולת הדירה. אפשר להוסיף אריזה, פירוק והרכבה, מנוף או אחסון — לפי מה שסוכם מראש בהצעה.",
  },
  {
    question: "מה למסור לפני שמקבלים הצעת מחיר להובלת דירה?",
    answer:
      "כתובות מוצא ויעד, מספר חדרים או רשימת פריטים, קומה ומעלית, גישה למשאית, תאריך מבוקש, והאם צריך אריזה או אחסון.",
  },
  {
    question: "מתי הובלת דירה ומתי הובלת פריט בודד?",
    answer:
      "הובלת דירה מתאימה למעבר של תכולת דירה. פריט אחד או כמה פריטים מתאימים יותר להובלת פריט בודד או להובלה קטנה.",
  },
  {
    question: "מה עושים אם יש פער בין יציאה לכניסה?",
    answer:
      "מתכננים הובלה ואחסון: מעבירים את התכולה למחסן ביום הפינוי, וממחסן לדירה כשהיא מוכנה.",
  },
];

const APARTMENT_BODY: RichBlock[] = [
  {
    kind: "h",
    level: 2,
    html: "הובלת דירות בירושלים — מצבים נפוצים",
    as: 2,
  },
  {
    kind: "p",
    html: "<p>עמוד זה מיועד למי שמחפש <strong>הובלת דירה בירושלים</strong> או <strong>הובלת דירות בירושלים</strong>. אלה דוגמאות שימוש, בלי לשנות את המחירון הקיים בעמוד.</p>",
  },
  {
    kind: "list",
    ordered: false,
    items: [
      "<strong>מעבר בתוך העיר</strong> — דירה לדירה, כולל בניין בלי מעלית או רחוב עם חניה מוגבלת.",
      "<strong>יציאה מירושלים</strong> — אם היעד מחוץ לעיר, ציינו זאת כבר בפנייה. ראו גם <a href=\"/הובלת-דירה-מירושלים/\">הובלת דירה מירושלים</a>.",
      "<strong>שיפוץ או דירה לא מוכנה</strong> — משלבים <a href=\"/אחסון-תכולה-לטווח-קצר/\">אחסון לטווח קצר</a> או <a href=\"/אחסון-תכולת-דירה/\">אחסון תכולת דירה</a>.",
      "<strong>אריזה חלקית או מלאה</strong> — <a href=\"/חברת-אריזה-והובלה-בירושלים/\">אריזה והובלה בירושלים</a>.",
      "<strong>פריט אחד בלבד</strong> — לא הובלת דירה מלאה: <a href=\"/הובלת-פריט-בודד-בירושלים/\">הובלת פריט בודד בירושלים</a>.",
    ],
  },
  {
    kind: "h",
    level: 3,
    html: "שאלות לפני הזמנת הובלת דירה",
    as: 3,
  },
  {
    kind: "p",
    html: `<p><strong>${APARTMENT_FAQ[0].question}</strong> ${APARTMENT_FAQ[0].answer}</p>`,
  },
  {
    kind: "p",
    html: `<p><strong>${APARTMENT_FAQ[1].question}</strong> ${APARTMENT_FAQ[1].answer}</p>`,
  },
  {
    kind: "p",
    html: `<p><strong>${APARTMENT_FAQ[2].question}</strong> ${APARTMENT_FAQ[2].answer}</p>`,
  },
  {
    kind: "p",
    html: `<p><strong>${APARTMENT_FAQ[3].question}</strong> ${APARTMENT_FAQ[3].answer}</p>`,
  },
  {
    kind: "p",
    html: `<p>לתכנון הסידורים סביב המעבר: <a href="/מדריך-מעבר-דירה-ירושלים/">מדריך מעבר דירה בירושלים</a>. לאומדן לפי המחירון הקיים: <a href="/מחירי-הובלת-דירות/">מחירי הובלת דירות</a>. להצעה: <a href="/הצעת-מחיר/">טופס הצעת מחיר</a> או <a href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a>.</p>`,
  },
];

export function StorageJerusalemHubSupplement() {
  return <SupplementShell kind="storage-hub-supplement" blocks={STORAGE_HUB_BODY} faq={STORAGE_HUB_FAQ} />;
}

export function ShortTermStorageSupplement() {
  return <SupplementShell kind="short-term-storage-supplement" blocks={SHORT_TERM_BODY} faq={SHORT_TERM_FAQ} />;
}

export function JerusalemMoveGuideSupplement() {
  return <SupplementShell kind="move-guide-supplement" blocks={GUIDE_BODY} faq={GUIDE_FAQ} />;
}

export function ApartmentMoveJerusalemSupplement() {
  return <SupplementShell kind="apartment-move-supplement" blocks={APARTMENT_BODY} faq={APARTMENT_FAQ} />;
}
