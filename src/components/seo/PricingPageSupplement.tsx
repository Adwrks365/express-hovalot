import { RedesignSection } from "@/components/redesign/Section";
import { RichContent } from "@/components/redesign/RichContent";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { RichBlock } from "@/lib/redesign/types";

const CHECKLIST_BODY: RichBlock[] = [
  {
    kind: "h",
    level: 2,
    html: "מה כדאי לוודא בהצעת מחיר בכתב?",
    as: 2,
  },
  {
    kind: "p",
    html: "<p>טווחי המחיר בעמוד זה הם אומדן בלבד. לפני יום המעבר, ודאו שההצעה הטלפונית או הכתובה מפרטת את מה שקובע את העלות הסופית — בלי התחייבות למחיר שלא אושר מראש.</p>",
  },
  {
    kind: "list",
    ordered: false,
    items: [
      "גודל הדירה או היקף התכולה, ומספר סבלים וסוג משאית שתוכננו.",
      "קומות, מעלית, גישה לחניה וצורך במנוף — במיוחד בבניינים ישנים בירושלים.",
      "האם כלולים פירוק והרכבה, אריזה, או אחסון זמני בין פינוי לכניסה.",
      "ביטוח תכולה: מה מכוסה ובאילו תנאים (לפני חתימה על טופס מסירה).",
      "תאריך ושעת ההובלה, ומה קורה בשינוי מועד או עיכוב בגישה.",
    ],
  },
  {
    kind: "p",
    html: '<p>רוצים לפרט את המעבר מראש? מלאו את <a href="/הצעת-מחיר/">טופס הצעת המחיר</a> או התקשרו <a href="tel:0525005573">052-500-55-73</a>. שאלות נפוצות על תהליך ההובלה מרוכזות ב<a href="/שאלות-נפוצות/">עמוד השאלות והתשובות</a>.</p>',
  },
];

const RELATED_SERVICES_BODY: RichBlock[] = [
  {
    kind: "h",
    level: 2,
    html: "מחירון דירה לצד משרדים ואחסון",
    as: 2,
  },
  {
    kind: "p",
    html: "<p>לא כל מעבר הוא דירה סטנדרטית. כשיש פער בין יציאה לכניסה, או כשמדובר במעבר משרד, העלות נבנית משילוב שירותים — ולכן שווה לבקש הצעה אחת שמכסה את כל הצרכים.</p>",
  },
  {
    kind: "list",
    ordered: false,
    items: [
      '<a href="/הובלות-משרדים-בירושלים/">הובלות משרדים בירושלים</a> — תכנון מעבר עסקי, ציוד וריהוט משרדי.',
      '<a href="/אחסון-תכולה-לטווח-קצר/">אחסון תכולה לטווח קצר</a> כשהדירה החדשה עדיין לא מוכנה.',
      '<a href="/חברת-אריזה-והובלה-בירושלים/">אריזה והובלה</a> כשצריך לשלב הכנה לפני יום המעבר.',
    ],
  },
];

function SupplementSection({ blocks, tone }: { blocks: RichBlock[]; tone: "white" | "mist" }) {
  return (
    <RedesignSection tone={tone} kind="pricing-supplement" pad="compact">
      <ScrollReveal>
        <RichContent blocks={blocks} />
      </ScrollReveal>
    </RedesignSection>
  );
}

/** Phase 6 — factual pricing-page supplement (no new prices or testimonials). */
export function PricingPageSupplement() {
  return (
    <>
      <SupplementSection blocks={CHECKLIST_BODY} tone="mist" />
      <SupplementSection blocks={RELATED_SERVICES_BODY} tone="white" />
    </>
  );
}