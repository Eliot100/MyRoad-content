# מאגר פריטים שמורים: אנגלית 3-4 יחידות

**status: planning.** תאריך: 2026-12-09.

מסמך תכנון בלבד. אין כאן JSON של דרך. המעמיס קורא רק קבצי `*.json`, לכן הקובץ לא נטען כדרך.

הפריטים שמורים למדידה: שלושה פריטי לפני ואחרי, ועוד שישה פריטים איזומורפיים לחימום שמירה (שניים אחרי יום, שניים אחרי שלושה ימים, ושניים אחרי שבוע). הם לא יופיעו בהסבר, בתרגול או בבדיקת הסיום. ההוראות והמשוב בעברית, גוף השלב באנגלית, וכל הקטעים מקוריים.

## הנחות
אין עדיין JSON של דרך. משתמשים ב-id של התכנון: english-bagrut-3-4-units-adult.

## כיסוי ההבטחה

| פריט לפני ואחרי | מה נבדק | נושא בדרך |
|---|---|---|
| `en34_ba_reason` | סיבה עיקרית בקטע מקורי קצר | `t_main_reason` |
| `en34_ba_vocab` | בחירת אוצר מילים בהקשר | `t_vocab_ctx` |
| `en34_ba_detail` | פרט שהקטע תומך בו | `t_detail` |

## דרך english-bagrut-3-4-units-adult

### לפני ואחרי

### en34_ba_reason
- שימוש: לפני ואחרי.
- `can_do`: לבחור את הסיבה העיקרית בקטע מקורי קצר
- פער / חלק: `t_main_reason`
- הוראה (עברית): קראו את הקטע. מה הסיבה העיקרית שאנשים קונים במכולת החדשה?
- תוכן (אנגלית): `A new grocery store opened on the corner last month. It stays open until ten at night and sits close to many apartment buildings. People who finish work late now buy food there instead of driving to the large supermarket across town.`
- אפשרויות:
  - `a` `Late opening hours and a nearby location.` **(נכונה)**
  - `b` `Lower prices than the large supermarket.`: הקטע לא מזכיר מחירים.
  - `c` `A wider choice of organic products.`: הקטע לא מזכיר מוצרים אורגניים.
- מפתח: `a`
- משוב הצלחה: Late opening hours and a nearby location.
- משוב ניסיון: הקטע מציין שעות פתיחה מאוחרות ומיקום קרוב לבתים. אלה הסיבות שאנשים קונים שם.
- רמז: מה משתנה עבור מי שגומרים לעבוד מאוחר?
- שיטת פתרון:
  מוצאים את המידע על שעות: open until ten at night.
  מוצאים את המידע על מיקום: close to many apartment buildings.
  פוסלים מחירים ומוצרים שלא כתובים.
  התשובה: a.
- הערת מסיחים: b ו-c מוסיפים מידע שלא מופיע בקטע.

### en34_ba_vocab
- שימוש: לפני ואחרי.
- `can_do`: לבחור את המשמעות הקרובה ביותר של מילה בהקשר
- פער / חלק: `t_vocab_ctx`
- הוראה (עברית): מה המשמעות של המילה noisy בקטע?
- תוכן (אנגלית): `The waiting room was noisy. Children talked, phones rang, and the television was on.`
- אפשרויות:
  - `a` `quiet`: הקטע מתאר רעשים, לא שקט.
  - `b` `full of sound` **(נכונה)**
  - `c` `empty`: הקטע מתאר נוכחות של ילדים וקולות.
- מפתח: `b`
- משוב הצלחה: full of sound
- משוב ניסיון: הקטע מתאר ילדים מדברים, טלפונים מצלצלים וטלוויזיה דולקת. לכן noisy כאן הוא מלא בקול.
- רמז: אילו קולות מתוארים אחרי המילה?
- שיטת פתרון:
  קוראים את התיאור: Children talked, phones rang, television on.
  מחפשים את המשמעות שמתאימה לרעש.
  פוסלים quiet ו-empty.
  התשובה: b.
- הערת מסיחים: a הפוך, c לא קשור לתיאור.

### en34_ba_detail
- שימוש: לפני ואחרי.
- `can_do`: לבחור פרט שהקטע תומך בו
- פער / חלק: `t_detail`
- הוראה (עברית): לפי הקטע, מה נכון על תושבי העיר?
- תוכן (אנגלית): `The city library is free for all residents. Visitors from outside the city pay a small fee. The library is closed on Saturdays.`
- אפשרויות:
  - `a` `They pay a small fee.`: זה נכון רק למבקרים מבחוץ.
  - `b` `They can use the library on Saturdays.`: הקטע אומר שהספרייה סגורה בשבת.
  - `c` `They do not pay to use the library.` **(נכונה)**
- מפתח: `c`
- משוב הצלחה: They do not pay to use the library.
- משוב ניסיון: הקטע אומר שהספרייה free for all residents. לכן תושבי העיר לא משלמים.
- רמז: מה כתוב על residents?
- שיטת פתרון:
  מוצאים את המשפט על residents: free for all residents.
  מתרגמים free ל-do not pay.
  פוסלים את a (למבקרים מבחוץ) ואת b (סגורה בשבת).
  התשובה: c.
- הערת מסיחים: a ו-b סותרים את הקטע או מתייחסים למישהו אחר.

### חימום שמירה

סדר מומלץ: אחרי יום שני הפריטים הראשונים; אחרי שלושה ימים השניים הבאים; אחרי שבוע השניים האחרונים.

#### מרווח: יום אחד

### en34_w1_reason
- שימוש: חימום שמירה (מרווח: יום אחד). איזומורפי ל `en34_ba_reason`.
- `can_do`: לבחור את הסיבה העיקרית בקטע מקורי קצר
- פער / חלק: `t_main_reason`
- הוראה (עברית): מה הסיבה העיקרית שעובדים נפגשים יותר בבוקר?
- תוכן (אנגלית): `Last month the office put a coffee machine in the kitchen, and nobody pays for a cup. Workers say they no longer buy coffee outside and they meet more colleagues in the morning.`
- אפשרויות:
  - `a` `The office moved to a new building.`: הקטע לא מזכיר מעבר לבניין חדש.
  - `b` `Employees get their coffee at work at no cost.` **(נכונה)**
  - `c` `The kitchen has new tables.`: הקטע לא מזכיר שולחנות.
- מפתח: `b`
- משוב הצלחה: Employees get their coffee at work at no cost.
- משוב ניסיון: הקטע אומר שאף אחד לא משלם על כוס, כלומר הקפה בלי עלות. זו הסיבה שהעובדים נפגשים יותר.
- רמז: מה חדש במטבח, ומה המחיר של כוס?
- שיטת פתרון:
  מוצאים את השינוי: nobody pays for a cup.
  רואים את התוצאה: meet more colleagues.
  פוסלים מעבר לבניין חדש ושולחנות, כי הם לא כתובים.
  התשובה: b.
- הערת מסיחים: a ו-c מוסיפים פרטים שלא מופיעים בקטע.

### en34_w1_vocab
- שימוש: חימום שמירה (מרווח: יום אחד). איזומורפי ל `en34_ba_vocab`.
- `can_do`: לבחור את המשמעות הקרובה ביותר של מילה בהקשר
- פער / חלק: `t_vocab_ctx`
- הוראה (עברית): מה המשמעות של המילה brief בקטע?
- תוכן (אנגלית): `Her explanation was brief. She used only a few sentences and finished quickly.`
- אפשרויות:
  - `a` `long`: הקטע אומר few sentences ו-quickly.
  - `b` `difficult`: הקטע לא מתאר קושי.
  - `c` `short` **(נכונה)**
- מפתח: `c`
- משוב הצלחה: short
- משוב ניסיון: few sentences ו-finished quickly מצביעים על brief כקצר.
- רמז: כמה משפטים היא השתמשה?
- שיטת פתרון:
  קוראים: only a few sentences, finished quickly.
  מחפשים משמעות של קצר.
  פוסלים long ו-difficult.
  התשובה: c.
- הערת מסיחים: a הפוך, b לא קשור.

#### מרווח: שלושה ימים

### en34_w3_reason
- שימוש: חימום שמירה (מרווח: שלושה ימים). איזומורפי ל `en34_ba_reason`.
- `can_do`: לבחור את הסיבה העיקרית בקטע מקורי קצר
- פער / חלק: `t_main_reason`
- הוראה (עברית): מה הסיבה העיקרית לשימוש בקו החדש?
- תוכן (אנגלית): `Residents started using the new bus line because it runs every ten minutes and stops near the hospital. The old line came only once an hour.`
- אפשרויות:
  - `a` `Frequent service and a stop near the hospital.` **(נכונה)**
  - `b` `The tickets are free.`: הקטע לא מזכיר כרטיסים.
  - `c` `The buses are new and clean.`: הקטע לא מזכיר ניקיון.
- מפתח: `a`
- משוב הצלחה: Frequent service and a stop near the hospital.
- משוב ניסיון: הקטע מציין every ten minutes ו-stops near the hospital. אלה הסיבות.
- רמז: מה שונה מהקו הישן?
- שיטת פתרון:
  מוצאים: runs every ten minutes, stops near the hospital.
  משווים לישן: once an hour.
  פוסלים free ו-clean.
  התשובה: a.
- הערת מסיחים: b ו-c מוסיפים מידע שלא כתוב.

### en34_w3_detail
- שימוש: חימום שמירה (מרווח: שלושה ימים). איזומורפי ל `en34_ba_detail`.
- `can_do`: לבחור פרט שהקטע תומך בו
- פער / חלק: `t_detail`
- הוראה (עברית): מתי כלבים מורשים בפארק?
- תוכן (אנגלית): `The park is open from six in the morning until ten at night. Dogs are allowed only before eight in the morning and after eight at night. Children can play on the swings all day.`
- אפשרויות:
  - `a` `All day.`: זה נכון לילדים, לא לכלבים.
  - `b` `Early morning and late evening.` **(נכונה)**
  - `c` `Only in the afternoon.`: הקטע לא אומר אחר הצהריים.
- מפתח: `b`
- משוב הצלחה: Early morning and late evening.
- משוב ניסיון: before eight in the morning ו-after eight at night הם בוקר מוקדם וערב מאוחר.
- רמז: מה כתוב אחרי Dogs are allowed?
- שיטת פתרון:
  מוצאים: only before eight in the morning and after eight at night.
  מתרגמים לשעות מוקדמות ומאוחרות.
  פוסלים all day (לילדים) ו-afternoon.
  התשובה: b.
- הערת מסיחים: a מתייחס לילדים, c לא כתוב.

#### מרווח: שבוע

### en34_w7_vocab
- שימוש: חימום שמירה (מרווח: שבוע). איזומורפי ל `en34_ba_vocab`.
- `can_do`: לבחור את המשמעות הקרובה ביותר של מילה בהקשר
- פער / חלק: `t_vocab_ctx`
- הוראה (עברית): מה המשמעות של המילה simple בקטע?
- תוכן (אנגלית): `The instructions were simple. Anyone could follow them without help.`
- אפשרויות:
  - `a` `easy` **(נכונה)**
  - `b` `complicated`: הקטע אומר without help.
  - `c` `long`: הקטע לא מתאר אורך.
- מפתח: `a`
- משוב הצלחה: easy
- משוב ניסיון: Anyone could follow them without help מצביע על simple כקל.
- רמז: האם צריך עזרה?
- שיטת פתרון:
  קוראים: without help.
  מחפשים משמעות של קל.
  פוסלים complicated ו-long.
  התשובה: a.
- הערת מסיחים: b הפוך, c לא קשור.

### en34_w7_detail
- שימוש: חימום שמירה (מרווח: שבוע). איזומורפי ל `en34_ba_detail`.
- `can_do`: לבחור פרט שהקטע תומך בו
- פער / חלק: `t_detail`
- הוראה (עברית): כמה זמן נמשכה הנסיעה?
- תוכן (אנגלית): `The train to Haifa leaves at six thirty. The trip takes an hour and a half. It arrives at eight.`
- אפשרויות:
  - `a` `One hour.`: הקטע אומר an hour and a half.
  - `b` `Two hours.`: זה יותר ממה שכתוב.
  - `c` `Ninety minutes.` **(נכונה)**
- מפתח: `c`
- משוב הצלחה: Ninety minutes.
- משוב ניסיון: an hour and a half שווה ל-ninety minutes.
- רמז: מה כתוב על אורך הנסיעה?
- שיטת פתרון:
  מוצאים: an hour and a half.
  ממירים ל-ninety minutes.
  פוסלים one hour ו-two hours.
  התשובה: c.
- הערת מסיחים: a ו-b לא תואמים את המשפט.

## מפת איזומורפיות

| לפני/אחרי | יום | שלושה ימים | שבוע |
|---|---|---|---|
| `en34_ba_reason` | `en34_w1_reason` | `en34_w3_reason` | |
| `en34_ba_vocab` | `en34_w1_vocab` | | `en34_w7_vocab` |
| `en34_ba_detail` | | `en34_w3_detail` | `en34_w7_detail` |

## בלוק נתונים לבדיקה

הבלוק הבא הוא אותו מאגר, לצורך בדיקת תקינות. הוא לא קובץ JSON בתיקייה, ואינו נטען כדרך.

```json
{
  "status": "planning",
  "date": "2026-12-09",
  "title": "Reserved self-assessment item pool for English 3-4 units",
  "schema_note": "Markdown planning only. Not path JSON. Not loaded by the content loader.",
  "source_paths": {
    "english-bagrut-3-4-units-adult": "planning only, no path JSON yet"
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
      "id": "en34_ba_reason",
      "road": "english-bagrut-3-4-units-adult",
      "road_title_he": "אנגלית 3-4 יחידות",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לבחור את הסיבה העיקרית בקטע מקורי קצר",
      "gap": "t_main_reason",
      "prompt_he": "קראו את הקטע. מה הסיבה העיקרית שאנשים קונים במכולת החדשה?",
      "body_content": "A new grocery store opened on the corner last month. It stays open until ten at night and sits close to many apartment buildings. People who finish work late now buy food there instead of driving to the large supermarket across town.",
      "choices": [
        {"id": "a", "label": "Late opening hours and a nearby location."},
        {"id": "b", "label": "Lower prices than the large supermarket.", "feedback": "הקטע לא מזכיר מחירים."},
        {"id": "c", "label": "A wider choice of organic products.", "feedback": "הקטע לא מזכיר מוצרים אורגניים."}
      ],
      "correct": "a",
      "feedback_ok": "Late opening hours and a nearby location.",
      "feedback_try": "הקטע מציין שעות פתיחה מאוחרות ומיקום קרוב לבתים. אלה הסיבות שאנשים קונים שם.",
      "hint": "מה משתנה עבור מי שגומרים לעבוד מאוחר?",
      "worked_method": "מוצאים את המידע על שעות: open until ten at night.\nמוצאים את המידע על מיקום: close to many apartment buildings.\nפוסלים מחירים ומוצרים שלא כתובים.\nהתשובה: a.",
      "distractor_notes": "b ו-c מוסיפים מידע שלא מופיע בקטע."
    },
    {
      "id": "en34_ba_vocab",
      "road": "english-bagrut-3-4-units-adult",
      "road_title_he": "אנגלית 3-4 יחידות",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לבחור את המשמעות הקרובה ביותר של מילה בהקשר",
      "gap": "t_vocab_ctx",
      "prompt_he": "מה המשמעות של המילה noisy בקטע?",
      "body_content": "The waiting room was noisy. Children talked, phones rang, and the television was on.",
      "choices": [
        {"id": "a", "label": "quiet", "feedback": "הקטע מתאר רעשים, לא שקט."},
        {"id": "b", "label": "full of sound"},
        {"id": "c", "label": "empty", "feedback": "הקטע מתאר נוכחות של ילדים וקולות."}
      ],
      "correct": "b",
      "feedback_ok": "full of sound",
      "feedback_try": "הקטע מתאר ילדים מדברים, טלפונים מצלצלים וטלוויזיה דולקת. לכן noisy כאן הוא מלא בקול.",
      "hint": "אילו קולות מתוארים אחרי המילה?",
      "worked_method": "קוראים את התיאור: Children talked, phones rang, television on.\nמחפשים את המשמעות שמתאימה לרעש.\nפוסלים quiet ו-empty.\nהתשובה: b.",
      "distractor_notes": "a הפוך, c לא קשור לתיאור."
    },
    {
      "id": "en34_ba_detail",
      "road": "english-bagrut-3-4-units-adult",
      "road_title_he": "אנגלית 3-4 יחידות",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לבחור פרט שהקטע תומך בו",
      "gap": "t_detail",
      "prompt_he": "לפי הקטע, מה נכון על תושבי העיר?",
      "body_content": "The city library is free for all residents. Visitors from outside the city pay a small fee. The library is closed on Saturdays.",
      "choices": [
        {"id": "a", "label": "They pay a small fee.", "feedback": "זה נכון רק למבקרים מבחוץ."},
        {"id": "b", "label": "They can use the library on Saturdays.", "feedback": "הקטע אומר שהספרייה סגורה בשבת."},
        {"id": "c", "label": "They do not pay to use the library."}
      ],
      "correct": "c",
      "feedback_ok": "They do not pay to use the library.",
      "feedback_try": "הקטע אומר שהספרייה free for all residents. לכן תושבי העיר לא משלמים.",
      "hint": "מה כתוב על residents?",
      "worked_method": "מוצאים את המשפט על residents: free for all residents.\nמתרגמים free ל-do not pay.\nפוסלים את a (למבקרים מבחוץ) ואת b (סגורה בשבת).\nהתשובה: c.",
      "distractor_notes": "a ו-b סותרים את הקטע או מתייחסים למישהו אחר."
    },
    {
      "id": "en34_w1_reason",
      "road": "english-bagrut-3-4-units-adult",
      "road_title_he": "אנגלית 3-4 יחידות",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en34_ba_reason",
      "can_do": "לבחור את הסיבה העיקרית בקטע מקורי קצר",
      "gap": "t_main_reason",
      "prompt_he": "מה הסיבה העיקרית שעובדים נפגשים יותר בבוקר?",
      "body_content": "Last month the office put a coffee machine in the kitchen, and nobody pays for a cup. Workers say they no longer buy coffee outside and they meet more colleagues in the morning.",
      "choices": [
        {"id": "a", "label": "The office moved to a new building.", "feedback": "הקטע לא מזכיר מעבר לבניין חדש."},
        {"id": "b", "label": "Employees get their coffee at work at no cost."},
        {"id": "c", "label": "The kitchen has new tables.", "feedback": "הקטע לא מזכיר שולחנות."}
      ],
      "correct": "b",
      "feedback_ok": "Employees get their coffee at work at no cost.",
      "feedback_try": "הקטע אומר שאף אחד לא משלם על כוס, כלומר הקפה בלי עלות. זו הסיבה שהעובדים נפגשים יותר.",
      "hint": "מה חדש במטבח, ומה המחיר של כוס?",
      "worked_method": "מוצאים את השינוי: nobody pays for a cup.\nרואים את התוצאה: meet more colleagues.\nפוסלים מעבר לבניין חדש ושולחנות, כי הם לא כתובים.\nהתשובה: b.",
      "distractor_notes": "a ו-c מוסיפים פרטים שלא מופיעים בקטע."
    },
    {
      "id": "en34_w1_vocab",
      "road": "english-bagrut-3-4-units-adult",
      "road_title_he": "אנגלית 3-4 יחידות",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en34_ba_vocab",
      "can_do": "לבחור את המשמעות הקרובה ביותר של מילה בהקשר",
      "gap": "t_vocab_ctx",
      "prompt_he": "מה המשמעות של המילה brief בקטע?",
      "body_content": "Her explanation was brief. She used only a few sentences and finished quickly.",
      "choices": [
        {"id": "a", "label": "long", "feedback": "הקטע אומר few sentences ו-quickly."},
        {"id": "b", "label": "difficult", "feedback": "הקטע לא מתאר קושי."},
        {"id": "c", "label": "short"}
      ],
      "correct": "c",
      "feedback_ok": "short",
      "feedback_try": "few sentences ו-finished quickly מצביעים על brief כקצר.",
      "hint": "כמה משפטים היא השתמשה?",
      "worked_method": "קוראים: only a few sentences, finished quickly.\nמחפשים משמעות של קצר.\nפוסלים long ו-difficult.\nהתשובה: c.",
      "distractor_notes": "a הפוך, b לא קשור."
    },
    {
      "id": "en34_w3_reason",
      "road": "english-bagrut-3-4-units-adult",
      "road_title_he": "אנגלית 3-4 יחידות",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en34_ba_reason",
      "can_do": "לבחור את הסיבה העיקרית בקטע מקורי קצר",
      "gap": "t_main_reason",
      "prompt_he": "מה הסיבה העיקרית לשימוש בקו החדש?",
      "body_content": "Residents started using the new bus line because it runs every ten minutes and stops near the hospital. The old line came only once an hour.",
      "choices": [
        {"id": "a", "label": "Frequent service and a stop near the hospital."},
        {"id": "b", "label": "The tickets are free.", "feedback": "הקטע לא מזכיר כרטיסים."},
        {"id": "c", "label": "The buses are new and clean.", "feedback": "הקטע לא מזכיר ניקיון."}
      ],
      "correct": "a",
      "feedback_ok": "Frequent service and a stop near the hospital.",
      "feedback_try": "הקטע מציין every ten minutes ו-stops near the hospital. אלה הסיבות.",
      "hint": "מה שונה מהקו הישן?",
      "worked_method": "מוצאים: runs every ten minutes, stops near the hospital.\nמשווים לישן: once an hour.\nפוסלים free ו-clean.\nהתשובה: a.",
      "distractor_notes": "b ו-c מוסיפים מידע שלא כתוב."
    },
    {
      "id": "en34_w3_detail",
      "road": "english-bagrut-3-4-units-adult",
      "road_title_he": "אנגלית 3-4 יחידות",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en34_ba_detail",
      "can_do": "לבחור פרט שהקטע תומך בו",
      "gap": "t_detail",
      "prompt_he": "מתי כלבים מורשים בפארק?",
      "body_content": "The park is open from six in the morning until ten at night. Dogs are allowed only before eight in the morning and after eight at night. Children can play on the swings all day.",
      "choices": [
        {"id": "a", "label": "All day.", "feedback": "זה נכון לילדים, לא לכלבים."},
        {"id": "b", "label": "Early morning and late evening."},
        {"id": "c", "label": "Only in the afternoon.", "feedback": "הקטע לא אומר אחר הצהריים."}
      ],
      "correct": "b",
      "feedback_ok": "Early morning and late evening.",
      "feedback_try": "before eight in the morning ו-after eight at night הם בוקר מוקדם וערב מאוחר.",
      "hint": "מה כתוב אחרי Dogs are allowed?",
      "worked_method": "מוצאים: only before eight in the morning and after eight at night.\nמתרגמים לשעות מוקדמות ומאוחרות.\nפוסלים all day (לילדים) ו-afternoon.\nהתשובה: b.",
      "distractor_notes": "a מתייחס לילדים, c לא כתוב."
    },
    {
      "id": "en34_w7_vocab",
      "road": "english-bagrut-3-4-units-adult",
      "road_title_he": "אנגלית 3-4 יחידות",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en34_ba_vocab",
      "can_do": "לבחור את המשמעות הקרובה ביותר של מילה בהקשר",
      "gap": "t_vocab_ctx",
      "prompt_he": "מה המשמעות של המילה simple בקטע?",
      "body_content": "The instructions were simple. Anyone could follow them without help.",
      "choices": [
        {"id": "a", "label": "easy"},
        {"id": "b", "label": "complicated", "feedback": "הקטע אומר without help."},
        {"id": "c", "label": "long", "feedback": "הקטע לא מתאר אורך."}
      ],
      "correct": "a",
      "feedback_ok": "easy",
      "feedback_try": "Anyone could follow them without help מצביע על simple כקל.",
      "hint": "האם צריך עזרה?",
      "worked_method": "קוראים: without help.\nמחפשים משמעות של קל.\nפוסלים complicated ו-long.\nהתשובה: a.",
      "distractor_notes": "b הפוך, c לא קשור."
    },
    {
      "id": "en34_w7_detail",
      "road": "english-bagrut-3-4-units-adult",
      "road_title_he": "אנגלית 3-4 יחידות",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en34_ba_detail",
      "can_do": "לבחור פרט שהקטע תומך בו",
      "gap": "t_detail",
      "prompt_he": "כמה זמן נמשכה הנסיעה?",
      "body_content": "The train to Haifa leaves at six thirty. The trip takes an hour and a half. It arrives at eight.",
      "choices": [
        {"id": "a", "label": "One hour.", "feedback": "הקטע אומר an hour and a half."},
        {"id": "b", "label": "Two hours.", "feedback": "זה יותר ממה שכתוב."},
        {"id": "c", "label": "Ninety minutes."}
      ],
      "correct": "c",
      "feedback_ok": "Ninety minutes.",
      "feedback_try": "an hour and a half שווה ל-ninety minutes.",
      "hint": "מה כתוב על אורך הנסיעה?",
      "worked_method": "מוצאים: an hour and a half.\nממירים ל-ninety minutes.\nפוסלים one hour ו-two hours.\nהתשובה: c.",
      "distractor_notes": "a ו-b לא תואמים את המשפט."
    }
  ]
}
```