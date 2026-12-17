import { RedesignSection } from "@/components/redesign/Section";
import { RichContent } from "@/components/redesign/RichContent";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";
import type { RichBlock } from "@/lib/redesign/types";

/** One supplement block — avoids repeating factor lists and service hubs already on the pricing page. */
const BODY: RichBlock[] = [
  {
    kind: "h",
    level: 2,
    html: "אומדן במחירון מול הסכמה לפני יום המעבר",
    as: 2,
  },
  {
    kind: "p",
    html: "<p>הטבלה והמחשבון בעמוד זה נותנים <strong>אומדן בלבד</strong>. המחיר שיחול ביום המעבר נקבע רק אחרי שמסכמים יחד על היקף העבודה — בדרך כלל בשיחה או דרך הטופס — ולא בהכרח כמסמך כתוב נפרד.</p>",
  },
  {
    kind: "list",
    ordered: false,
    items: [
      "לפני אישור: לשאול מה <strong>כלול</strong> במחיר ומה נחשב תוספת (למשל זמן המתנה, מנוף או יעד מחוץ לירושלים).",
      "אם התיאום בטלפון שונה מהאומדן — לעדכן את ההצעה לפני יום המעבר, ולא להסתמך על מספר שלא אושר.",
      "לנושאי אחריות על תכולה וביטוח: לברר מול נציג השירות מה מקובל אצלכם — אין כאן פירוט תנאי כיסוי.",
    ],
  },
  {
    kind: "p",
    html: `<p>יש פער בין פינוי הדירה לכניסה? ראו <a href="/אחסון-תכולה-לטווח-קצר/">אחסון תכולה לטווח קצר</a>. לפרטים מראש: <a href="/הצעת-מחיר/">טופס הצעת מחיר</a> או <a href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a>.</p>`,
  },
];

/** Phase 6 — pricing-page supplement (no new prices; no coverage promises). */
export function PricingPageSupplement() {
  return (
    <RedesignSection tone="mist" kind="pricing-supplement" pad="compact">
      <ScrollReveal>
        <RichContent blocks={BODY} />
      </ScrollReveal>
    </RedesignSection>
  );
}