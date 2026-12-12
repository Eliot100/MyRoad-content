# מאגר פריטים שמורים: אזרחות

**status: planning.** תאריך: 2026-12-09.

מסמך תכנון בלבד. אין כאן JSON של דרך. הפריטים שמורים למדידה: שלושה פריטי לפני ואחרי, ועוד שישה פריטים איזומורפיים לחימום שמירה. הם לא יופיעו בהסבר, בתרגול או בבדיקת הסיום. ההוראות והמשוב בעברית. כל החומר מקורי.

## הנחות

- אין עדיין path JSON לדרך civics-bagrut-from-zero-adult. משתמשים במזהה הדרך שניתן.
- הנושאים נלקחו משלבים מוקדמים של המתאר (עקרונות דמוקרטיים, זכויות וחובות, רשויות).
- לא ממציאים קודים, משקלות או עובדות שהמתאר מסמן כלא מאומתות.
- אין שימוש בפריטים לדוגמה שצוינו כלא לשימוש חוזר.

## כיסוי

| פריט לפני ואחרי | מה נבדק | פער |
|---|---|---|
| civics_ba_principle | עיקרון דמוקרטי בסיסי | foundations_principles |
| civics_ba_rights | זכויות וחובות | stage1_rights |
| civics_ba_authority | איזו רשות עושה מה בתרחיש קצר | stage3_authorities |

## לפני ואחרי

### civics_ba_principle
- שימוש: לפני ואחרי.
- `can_do`: לזהות עיקרון דמוקרטי בסיסי
- פער: foundations_principles
- הוראה (עברית): איזה עיקרון דמוקרטי מתואר בתרחיש?
- תוכן: A court cancels a government decision because it contradicts a basic law.
- אפשרויות:
  - `a` Separation of powers. **(נכונה)**
  - `b` Majority rule without limits.: בית המשפט מגביל את הממשלה.
  - `c` Direct democracy only.: לא מדובר בהצבעה ישירה.
- מפתח: a
- משוב הצלחה: Separation of powers.
- משוב ניסיון: בית המשפט בודק את הממשלה, וזו הפרדת רשויות.
- רמז: מי בודק את מי?
- שיטת פתרון:
  בית משפט מבטל החלטת ממשלה.
  זו ביקורת של רשות אחת על אחרת.
  התשובה: a.
- הערת מסיחים: b ו c לא מתאימים לתרחיש.

### civics_ba_rights
- שימוש: לפני ואחרי.
- `can_do`: להבחין בין זכות לחובה
- פער: stage1_rights
- הוראה (עברית): מה מתואר בתרחיש, זכות או חובה?
- תוכן: A citizen pays taxes every year as required by law.
- אפשרויות:
  - `a` A basic right that can be refused.: תשלום מס הוא חובה.
  - `b` A duty of the citizen. **(נכונה)**
  - `c` A privilege given only to some groups.: המס חל על כלל האזרחים.
- מפתח: b
- משוב הצלחה: A duty of the citizen.
- משוב ניסיון: תשלום מסים הוא חובה על פי חוק, לא זכות.
- רמז: האם האזרח יכול לבחור לא לעשות זאת?
- שיטת פתרון:
  החוק מחייב תשלום.
  זו חובה.
  התשובה: b.
- הערת מסיחים: a ו c מתייחסים לזכות או להטבה.

### civics_ba_authority
- שימוש: לפני ואחרי.
- `can_do`: לזהות איזו רשות אחראית בתרחיש
- פער: stage3_authorities
- הוראה (עברית): מי אחראי בעיקר בתרחיש?
- תוכן: The Knesset votes on a new law that sets the state budget.
- אפשרויות:
  - `a` The courts write the budget.: בתי המשפט לא כותבים חוקים.
  - `b` The government alone decides without a vote.: הכנסת מצביעה.
  - `c` The Knesset as the legislative authority. **(נכונה)**
- מפתח: c
- משוב הצלחה: The Knesset as the legislative authority.
- משוב ניסיון: חקיקת חוק תקציב היא תפקיד הכנסת.
- רמז: מי מצביע על החוק?
- שיטת פתרון:
  הכנסת מצביעה על חוק.
  זו רשות מחוקקת.
  התשובה: c.
- הערת מסיחים: a ו b מבלבלים בין רשויות.

## חימום שמירה

סדר מומלץ: אחרי יום שני הפריטים הראשונים, אחרי שלושה ימים השניים הבאים, אחרי שבוע השניים האחרונים.

#### מרווח: יום אחד

### civics_w1_principle
- שימוש: חימום שמירה (מרווח: יום אחד). איזומורפי ל civics_ba_principle.
- `can_do`: לזהות עיקרון דמוקרטי בסיסי
- פער: foundations_principles
- הוראה (עברית): איזה עיקרון מתואר?
- תוכן: Elections are held every four years and every adult citizen can vote.
- אפשרויות:
  - `a` Rule of law only.: זה יותר על השתתפות.
  - `b` Popular sovereignty through elections. **(נכונה)**
  - `c` Separation of powers.: לא מדובר בחלוקת רשויות.
- מפתח: b
- משוב הצלחה: Popular sovereignty through elections.
- משוב ניסיון: בחירות תקופתיות מבטאות ריבונות העם.
- רמז: מי בוחר את הנציגים?
- שיטת פתרון:
  בחירות לכל האזרחים.
  זו ריבונות העם.
  התשובה: b.
- הערת מסיחים: a ו c לא מתמקדים בבחירות.

### civics_w1_rights
- שימוש: חימום שמירה (מרווח: יום אחד). איזומורפי ל civics_ba_rights.
- `can_do`: להבחין בין זכות לחובה
- פער: stage1_rights
- הוראה (עברית): מה מתואר, זכות או חובה?
- תוכן: A person speaks freely in a public square about a political issue.
- אפשרויות:
  - `a` Freedom of expression, a basic right. **(נכונה)**
  - `b` A legal duty to speak.: אין חובה לדבר.
  - `c` A privilege only for elected officials.: הזכות כללית.
- מפתח: a
- משוב הצלחה: Freedom of expression, a basic right.
- משוב ניסיון: חופש הביטוי הוא זכות, לא חובה.
- רמז: האם החוק מחייב את הדיבור?
- שיטת פתרון:
  דיבור חופשי במרחב ציבורי.
  זו זכות.
  התשובה: a.
- הערת מסיחים: b ו c לא מדויקים.

#### מרווח: שלושה ימים

### civics_w3_authority
- שימוש: חימום שמירה (מרווח: שלושה ימים). איזומורפי ל civics_ba_authority.
- `can_do`: לזהות איזו רשות אחראית בתרחיש
- פער: stage3_authorities
- הוראה (עברית): מי אחראי בעיקר?
- תוכן: A government minister signs an order that implements an existing law.
- אפשרויות:
  - `a` The courts create the order.: בתי המשפט לא מוציאים צווים ממשלתיים.
  - `b` The executive authority. **(נכונה)**
  - `c` The Knesset must vote again on every order.: הצו מיישם חוק קיים.
- מפתח: b
- משוב הצלחה: The executive authority.
- משוב ניסיון: שר חותם על צו, זו פעולה של הרשות המבצעת.
- רמז: מי חותם על הצו?
- שיטת פתרון:
  שר פועל ליישום חוק.
  זו רשות מבצעת.
  התשובה: b.
- הערת מסיחים: a ו c מבלבלים תפקידים.

### civics_w3_principle
- שימוש: חימום שמירה (מרווח: שלושה ימים). איזומורפי ל civics_ba_principle.
- `can_do`: לזהות עיקרון דמוקרטי בסיסי
- פער: foundations_principles
- הוראה (עברית): איזה עיקרון מתואר?
- תוכן: A minority group keeps its language and culture even though it is not the majority.
- אפשרויות:
  - `a` Majority rule without minority protection.: התרחיש מראה הגנה.
  - `b` Direct democracy.: לא מדובר בהצבעה.
  - `c` Minority rights alongside majority rule. **(נכונה)**
- מפתח: c
- משוב הצלחה: Minority rights alongside majority rule.
- משוב ניסיון: שמירה על תרבות מיעוט מבטאת זכויות מיעוט.
- רמז: מה קורה לקבוצה שאינה רוב?
- שיטת פתרון:
  מיעוט שומר על זהותו.
  זו זכות מיעוט.
  התשובה: c.
- הערת מסיחים: a ו b לא מתאימים.

#### מרווח: שבוע

### civics_w7_rights
- שימוש: חימום שמירה (מרווח: שבוע). איזומורפי ל civics_ba_rights.
- `can_do`: להבחין בין זכות לחובה
- פער: stage1_rights
- הוראה (עברית): מה מתואר, זכות או חובה?
- תוכן: Every adult must serve in the army or in national service according to the law.
- אפשרויות:
  - `a` A right that can be sold.: זו חובה.
  - `b` A personal privilege.: לא.
  - `c` A duty of citizenship. **(נכונה)**
- מפתח: c
- משוב הצלחה: A duty of citizenship.
- משוב ניסיון: שירות צבאי או לאומי הוא חובה על פי חוק.
- רמז: האם החוק מחייב?
- שיטת פתרון:
  החוק דורש שירות.
  זו חובה.
  התשובה: c.
- הערת מסיחים: a ו b מתייחסים לזכות.

### civics_w7_authority
- שימוש: חימום שמירה (מרווח: שבוע). איזומורפי ל civics_ba_authority.
- `can_do`: לזהות איזו רשות אחראית בתרחיש
- פער: stage3_authorities
- הוראה (עברית): מי אחראי בעיקר?
- תוכן: A court hears a case and decides if a law was applied correctly.
- אפשרויות:
  - `a` The judicial authority. **(נכונה)**
  - `b` The Knesset rewrites the law during the trial.: הכנסת לא עושה זאת במשפט.
  - `c` The government appoints the judges for this case only.: לא.
- מפתח: a
- משוב הצלחה: The judicial authority.
- משוב ניסיון: בית משפט דן בתיק, זו הרשות השופטת.
- רמז: מי דן בתיק?
- שיטת פתרון:
  בית משפט מחליט על יישום החוק.
  זו רשות שופטת.
  התשובה: a.
- הערת מסיחים: b ו c לא מדויקים.

## מפת איזומורפיות

| לפני/אחרי | יום | שלושה ימים | שבוע |
|---|---|---|---|
| civics_ba_principle | civics_w1_principle | civics_w3_principle | |
| civics_ba_rights | civics_w1_rights | | civics_w7_rights |
| civics_ba_authority | | civics_w3_authority | civics_w7_authority |

## בלוק נתונים לבדיקה

הבלוק הבא הוא אותו מאגר, לצורך בדיקת תקינות. הוא לא קובץ JSON בתיקייה, ואינו נטען כדרך.

```json
{
  "status": "planning",
  "date": "2026-12-09",
  "title": "Reserved self-assessment item pool for civics-bagrut-from-zero-adult",
  "schema_note": "Markdown planning only. Not path JSON. Not loaded by the content loader.",
  "source_paths": {
    "civics-bagrut-from-zero-adult": "no path JSON yet (planning only)"
  },
  "counts": {
    "roads": 1,
    "before_after_per_road": 3,
    "warmup_per_road": 6,
    "warmup_per_interval": 2,
    "total_items": 9
  },
  "items": [
    {
      "id": "civics_ba_principle",
      "road": "civics-bagrut-from-zero-adult",
      "road_title_he": "אזרחות",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לזהות עיקרון דמוקרטי בסיסי",
      "gap": "foundations_principles",
      "prompt_he": "איזה עיקרון דמוקרטי מתואר בתרחיש?",
      "body_content": "A court cancels a government decision because it contradicts a basic law.",
      "choices": [
        {
          "id": "a",
          "label": "Separation of powers."
        },
        {
          "id": "b",
          "label": "Majority rule without limits.",
          "feedback": "בית המשפט מגביל את הממשלה."
        },
        {
          "id": "c",
          "label": "Direct democracy only.",
          "feedback": "לא מדובר בהצבעה ישירה."
        }
      ],
      "correct": "a",
      "feedback_ok": "Separation of powers.",
      "feedback_try": "בית המשפט בודק את הממשלה, וזו הפרדת רשויות.",
      "hint": "מי בודק את מי?",
      "worked_method": "בית משפט מבטל החלטת ממשלה.\nזו ביקורת של רשות אחת על אחרת.\nהתשובה: a.",
      "distractor_notes": "b ו c לא מתאימים לתרחיש."
    },
    {
      "id": "civics_ba_rights",
      "road": "civics-bagrut-from-zero-adult",
      "road_title_he": "אזרחות",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "להבחין בין זכות לחובה",
      "gap": "stage1_rights",
      "prompt_he": "מה מתואר בתרחיש, זכות או חובה?",
      "body_content": "A citizen pays taxes every year as required by law.",
      "choices": [
        {
          "id": "a",
          "label": "A basic right that can be refused.",
          "feedback": "תשלום מס הוא חובה."
        },
        {
          "id": "b",
          "label": "A duty of the citizen."
        },
        {
          "id": "c",
          "label": "A privilege given only to some groups.",
          "feedback": "המס חל על כלל האזרחים."
        }
      ],
      "correct": "b",
      "feedback_ok": "A duty of the citizen.",
      "feedback_try": "תשלום מסים הוא חובה על פי חוק, לא זכות.",
      "hint": "האם האזרח יכול לבחור לא לעשות זאת?",
      "worked_method": "החוק מחייב תשלום.\nזו חובה.\nהתשובה: b.",
      "distractor_notes": "a ו c מתייחסים לזכות או להטבה."
    },
    {
      "id": "civics_ba_authority",
      "road": "civics-bagrut-from-zero-adult",
      "road_title_he": "אזרחות",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לזהות איזו רשות אחראית בתרחיש",
      "gap": "stage3_authorities",
      "prompt_he": "מי אחראי בעיקר בתרחיש?",
      "body_content": "The Knesset votes on a new law that sets the state budget.",
      "choices": [
        {
          "id": "a",
          "label": "The courts write the budget.",
          "feedback": "בתי המשפט לא כותבים חוקים."
        },
        {
          "id": "b",
          "label": "The government alone decides without a vote.",
          "feedback": "הכנסת מצביעה."
        },
        {
          "id": "c",
          "label": "The Knesset as the legislative authority."
        }
      ],
      "correct": "c",
      "feedback_ok": "The Knesset as the legislative authority.",
      "feedback_try": "חקיקת חוק תקציב היא תפקיד הכנסת.",
      "hint": "מי מצביע על החוק?",
      "worked_method": "הכנסת מצביעה על חוק.\nזו רשות מחוקקת.\nהתשובה: c.",
      "distractor_notes": "a ו b מבלבלים בין רשויות."
    },
    {
      "id": "civics_w1_principle",
      "road": "civics-bagrut-from-zero-adult",
      "road_title_he": "אזרחות",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "civics_ba_principle",
      "can_do": "לזהות עיקרון דמוקרטי בסיסי",
      "gap": "foundations_principles",
      "prompt_he": "איזה עיקרון מתואר?",
      "body_content": "Elections are held every four years and every adult citizen can vote.",
      "choices": [
        {
          "id": "a",
          "label": "Rule of law only.",
          "feedback": "זה יותר על השתתפות."
        },
        {
          "id": "b",
          "label": "Popular sovereignty through elections."
        },
        {
          "id": "c",
          "label": "Separation of powers.",
          "feedback": "לא מדובר בחלוקת רשויות."
        }
      ],
      "correct": "b",
      "feedback_ok": "Popular sovereignty through elections.",
      "feedback_try": "בחירות תקופתיות מבטאות ריבונות העם.",
      "hint": "מי בוחר את הנציגים?",
      "worked_method": "בחירות לכל האזרחים.\nזו ריבונות העם.\nהתשובה: b.",
      "distractor_notes": "a ו c לא מתמקדים בבחירות."
    },
    {
      "id": "civics_w1_rights",
      "road": "civics-bagrut-from-zero-adult",
      "road_title_he": "אזרחות",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "civics_ba_rights",
      "can_do": "להבחין בין זכות לחובה",
      "gap": "stage1_rights",
      "prompt_he": "מה מתואר, זכות או חובה?",
      "body_content": "A person speaks freely in a public square about a political issue.",
      "choices": [
        {
          "id": "a",
          "label": "Freedom of expression, a basic right."
        },
        {
          "id": "b",
          "label": "A legal duty to speak.",
          "feedback": "אין חובה לדבר."
        },
        {
          "id": "c",
          "label": "A privilege only for elected officials.",
          "feedback": "הזכות כללית."
        }
      ],
      "correct": "a",
      "feedback_ok": "Freedom of expression, a basic right.",
      "feedback_try": "חופש הביטוי הוא זכות, לא חובה.",
      "hint": "האם החוק מחייב את הדיבור?",
      "worked_method": "דיבור חופשי במרחב ציבורי.\nזו זכות.\nהתשובה: a.",
      "distractor_notes": "b ו c לא מדויקים."
    },
    {
      "id": "civics_w3_authority",
      "road": "civics-bagrut-from-zero-adult",
      "road_title_he": "אזרחות",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "civics_ba_authority",
      "can_do": "לזהות איזו רשות אחראית בתרחיש",
      "gap": "stage3_authorities",
      "prompt_he": "מי אחראי בעיקר?",
      "body_content": "A government minister signs an order that implements an existing law.",
      "choices": [
        {
          "id": "a",
          "label": "The courts create the order.",
          "feedback": "בתי המשפט לא מוציאים צווים ממשלתיים."
        },
        {
          "id": "b",
          "label": "The executive authority."
        },
        {
          "id": "c",
          "label": "The Knesset must vote again on every order.",
          "feedback": "הצו מיישם חוק קיים."
        }
      ],
      "correct": "b",
      "feedback_ok": "The executive authority.",
      "feedback_try": "שר חותם על צו, זו פעולה של הרשות המבצעת.",
      "hint": "מי חותם על הצו?",
      "worked_method": "שר פועל ליישום חוק.\nזו רשות מבצעת.\nהתשובה: b.",
      "distractor_notes": "a ו c מבלבלים תפקידים."
    },
    {
      "id": "civics_w3_principle",
      "road": "civics-bagrut-from-zero-adult",
      "road_title_he": "אזרחות",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "civics_ba_principle",
      "can_do": "לזהות עיקרון דמוקרטי בסיסי",
      "gap": "foundations_principles",
      "prompt_he": "איזה עיקרון מתואר?",
      "body_content": "A minority group keeps its language and culture even though it is not the majority.",
      "choices": [
        {
          "id": "a",
          "label": "Majority rule without minority protection.",
          "feedback": "התרחיש מראה הגנה."
        },
        {
          "id": "b",
          "label": "Direct democracy.",
          "feedback": "לא מדובר בהצבעה."
        },
        {
          "id": "c",
          "label": "Minority rights alongside majority rule."
        }
      ],
      "correct": "c",
      "feedback_ok": "Minority rights alongside majority rule.",
      "feedback_try": "שמירה על תרבות מיעוט מבטאת זכויות מיעוט.",
      "hint": "מה קורה לקבוצה שאינה רוב?",
      "worked_method": "מיעוט שומר על זהותו.\nזו זכות מיעוט.\nהתשובה: c.",
      "distractor_notes": "a ו b לא מתאימים."
    },
    {
      "id": "civics_w7_rights",
      "road": "civics-bagrut-from-zero-adult",
      "road_title_he": "אזרחות",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "civics_ba_rights",
      "can_do": "להבחין בין זכות לחובה",
      "gap": "stage1_rights",
      "prompt_he": "מה מתואר, זכות או חובה?",
      "body_content": "Every adult must serve in the army or in national service according to the law.",
      "choices": [
        {
          "id": "a",
          "label": "A right that can be sold.",
          "feedback": "זו חובה."
        },
        {
          "id": "b",
          "label": "A personal privilege.",
          "feedback": "לא."
        },
        {
          "id": "c",
          "label": "A duty of citizenship."
        }
      ],
      "correct": "c",
      "feedback_ok": "A duty of citizenship.",
      "feedback_try": "שירות צבאי או לאומי הוא חובה על פי חוק.",
      "hint": "האם החוק מחייב?",
      "worked_method": "החוק דורש שירות.\nזו חובה.\nהתשובה: c.",
      "distractor_notes": "a ו b מתייחסים לזכות."
    },
    {
      "id": "civics_w7_authority",
      "road": "civics-bagrut-from-zero-adult",
      "road_title_he": "אזרחות",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "civics_ba_authority",
      "can_do": "לזהות איזו רשות אחראית בתרחיש",
      "gap": "stage3_authorities",
      "prompt_he": "מי אחראי בעיקר?",
      "body_content": "A court hears a case and decides if a law was applied correctly.",
      "choices": [
        {
          "id": "a",
          "label": "The judicial authority."
        },
        {
          "id": "b",
          "label": "The Knesset rewrites the law during the trial.",
          "feedback": "הכנסת לא עושה זאת במשפט."
        },
        {
          "id": "c",
          "label": "The government appoints the judges for this case only.",
          "feedback": "לא."
        }
      ],
      "correct": "a",
      "feedback_ok": "The judicial authority.",
      "feedback_try": "בית משפט דן בתיק, זו הרשות השופטת.",
      "hint": "מי דן בתיק?",
      "worked_method": "בית משפט מחליט על יישום החוק.\nזו רשות שופטת.\nהתשובה: a.",
      "distractor_notes": "b ו c לא מדויקים."
    }
  ]
}
```
