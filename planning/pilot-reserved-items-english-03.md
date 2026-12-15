# מאגר פריטים שמורים: אנגלית 03

**status: planning.** תאריך: 2026-12-03. מחכה לסקירה של אליוט.

מסמך תכנון בלבד, באותו מבנה של [pilot-reserved-items-english-01-02.md](./pilot-reserved-items-english-01-02.md). אין כאן JSON של דרך, ואין שינוי ל `adult/path_english_bagrut5_03_time.json`. המעמיס קורא רק קבצי `*.json`, לכן הקובץ לא נטען כדרך. לא למזג ל main בלי אישור מפורש של אליוט, ובלי מיזוג אוטומטי.

הפריטים שמורים למדידה לפי מסמך 12 בריפו הפלטפורמה: שלושה פריטי לפני ואחרי, ועוד שישה פריטים איזומורפיים לחימום שמירה (שניים אחרי יום, שניים אחרי שלושה ימים, ושניים אחרי שבוע). הם לא יופיעו בהסבר, בתרגול או בבדיקת הסיום. ההוראות והמשוב בעברית, גוף השלב באנגלית, וכל הפריטים מקוריים.

## כיסוי ההבטחה

הבטחת הדרך: עבר, עתיד, וקטע קצר עם רעיון מרכזי והסקה.

| פריט לפני ואחרי | מה נבדק | נושא בדרך |
|---|---|---|
| `en03_ba_past` | פועל חריג בעבר לפי מילת זמן (bought) | `t_irreg` |
| `en03_ba_future` | will ופועל בסיסי (will move) | `t_fut` |
| `en03_ba_story` | הסקה מרמזים בקטע חדש של שלושה משפטים | `t_story` |

ago, שאלות who ו where, ו did not לא נכנסו לשלושת הפריטים, כדי לשמור על שלוש משימות קצרות. הסקה נבחרה על פני פרט, כי היא החלק הקשה יותר בהבטחה. שלושת הקטעים (מאיה, בן, דנה) חדשים ולא קשורים לסיפור של Jonah בדרך, כדי שהמדידה לא תבדוק זיכרון של הסיפור.

בדיקת חפיפה נעשתה מול כל דרכי האנגלית 00 עד 08 ב main ומול מאגר 01 ו 02: אין גזע (`body_content`) זהה, ואין משפט ממולא זהה לפריט קיים. מקום התשובה הנכונה מתחלף בין a, b ו c.

## דרך 03, זמן וסיפור (`path_english_bagrut5_03_time`)

### לפני ואחרי

### en03_ba_past
- שימוש: לפני ואחרי.
- `can_do`: לבחור פועל חריג בעבר לפי מילת זמן
- פער / חלק: `t_irreg`
- הוראה (עברית): השלימו את המשפט.
- תוכן (אנגלית): `Last week Noa ___ a new phone.`
- אפשרויות:
  - `a` `bought` **(נכונה)**
  - `b` `buys`: buys היא הווה. Last week אומר שזה כבר קרה.
  - `c` `will buy`: will buy הוא עתיד, ו last week הוא עבר.
- מפתח: `a`
- משוב הצלחה: Last week Noa bought a new phone.
- משוב ניסיון: Last week היא מילת זמן של עבר. buy בעבר הוא bought.
- רמז: חפשו את מילת הזמן. מתי זה קרה?
- שיטת פתרון:
  מוצאים את מילת הזמן: last week, כלומר עבר.
  buy הוא פועל חריג, ובעבר הוא bought.
  התשובה: bought.
- הערת מסיחים: b הוא הווה רגיל עם s, c הוא עתיד. שתי הטעויות מתעלמות ממילת הזמן, הטעות המרכזית בדרך.

### en03_ba_future
- שימוש: לפני ואחרי.
- `can_do`: לכתוב will ופועל בסיסי לעתיד
- פער / חלק: `t_fut`
- הוראה (עברית): השלימו את המשפט.
- תוכן (אנגלית): `Next month they ___ to Haifa.`
- אפשרויות:
  - `a` `moved`: moved היא עבר, ו next month עוד לא הגיע.
  - `b` `will move` **(נכונה)**
  - `c` `will moved`: אחרי will בא פועל בסיסי, בלי ed.
- מפתח: `b`
- משוב הצלחה: Next month they will move to Haifa.
- משוב ניסיון: Next month הוא עתיד. בעתיד כותבים will ואחריו הפועל הבסיסי: will move.
- רמז: מה בא אחרי will, פועל בסיסי או פועל בעבר?
- שיטת פתרון:
  next month אומר עתיד, לכן will.
  אחרי will כותבים את הפועל בלי שינוי: move.
  התשובה: will move.
- הערת מסיחים: a בודק בלבול בין עבר לעתיד. c בודק את הטעות של ed אחרי will.

### en03_ba_story
- שימוש: לפני ואחרי.
- `can_do`: להסיק מה קרה מרמזים בקטע קצר
- פער / חלק: `t_story`
- הוראה (עברית): קראו את הקטע. מה אפשר להבין ממנו?
- תוכן (אנגלית): `Maya forgot her umbrella at home. When she reached the office, her hair and coat were wet. She laughed and asked a friend for a towel.`
- אפשרויות:
  - `a` `It rained on the way to work.` **(נכונה)**
  - `b` `Maya never goes to the office.`: הקטע מספר שמאיה הגיעה למשרד.
  - `c` `The friend forgot the towel.`: הקטע לא אומר שהחבר שכח משהו. מאיה שכחה מטרייה.
- מפתח: `a`
- משוב הצלחה: It rained on the way to work.
- משוב ניסיון: הקטע לא כותב rain, אבל יש רמזים: מאיה שכחה מטרייה, והשיער והמעיל רטובים. מכאן שירד גשם בדרך.
- רמז: אילו שני פרטים בקטע מסבירים למה מאיה רטובה?
- שיטת פתרון:
  מחפשים רמזים: forgot her umbrella, וגם hair and coat were wet.
  שני הרמזים יחד אומרים שירד גשם בדרך לעבודה.
  התשובה: It rained on the way to work.
- הערת מסיחים: b סותר את הקטע. c מעביר את פרט השכחה לדמות אחרת. התשובה הנכונה לא כתובה במילים, ולכן היא בודקת הסקה ולא רק פרט.

### חימום שמירה

סדר מומלץ בסשן כמו ב 01 ו 02: אחרי יום, שני הפריטים הראשונים; אחרי שלושה ימים, השניים הבאים; אחרי שבוע, השניים האחרונים.

#### מרווח: יום אחד

### en03_w1_past
- שימוש: חימום שמירה (מרווח: יום אחד). איזומורפי ל-`en03_ba_past`.
- `can_do`: לבחור פועל חריג בעבר לפי מילת זמן
- פער / חלק: `t_irreg`
- הוראה (עברית): מה חסר במשפט?
- תוכן (אנגלית): `Two days ago we ___ an old friend.`
- אפשרויות:
  - `a` `met` **(נכונה)**
  - `b` `meet`: meet היא הווה. two days ago אומר עבר.
  - `c` `will meet`: will meet הוא עתיד, ו ago הוא תמיד עבר.
- מפתח: `a`
- משוב הצלחה: Two days ago we met an old friend.
- משוב ניסיון: ago אומר שזה כבר קרה. meet בעבר הוא met.
- רמז: מה אומרת המילה ago על הזמן?
- שיטת פתרון:
  two days ago הוא עבר.
  meet הוא פועל חריג, ובעבר הוא met.
  התשובה: met.
- הערת מסיחים: אותן שתי טעויות כמו בפריט הלפני ואחרי, עם מילת זמן אחרת ופועל חריג אחר.

### en03_w1_future
- שימוש: חימום שמירה (מרווח: יום אחד). איזומורפי ל-`en03_ba_future`.
- `can_do`: לכתוב will ופועל בסיסי לעתיד
- פער / חלק: `t_fut`
- הוראה (עברית): השלימו את המשפט.
- תוכן (אנגלית): `On Sunday I ___ you the file.`
- אפשרויות:
  - `a` `will send` **(נכונה)**
  - `b` `sent`: sent היא עבר. כאן מדברים על יום ראשון הקרוב.
  - `c` `will sent`: אחרי will בא פועל בסיסי: send.
- מפתח: `a`
- משוב הצלחה: On Sunday I will send you the file.
- משוב ניסיון: זו תוכנית ליום ראשון הקרוב. בעתיד כותבים will ואחריו send, בלי שינוי.
- רמז: אחרי will, הפועל משתנה או נשאר בסיסי?
- שיטת פתרון:
  On Sunday כאן הוא יום שעוד לא הגיע, לכן will.
  אחרי will כותבים send.
  התשובה: will send.
- הערת מסיחים: c הוא אותה טעות של עבר אחרי will, על פועל חריג הפעם.

#### מרווח: שלושה ימים

### en03_w3_past
- שימוש: חימום שמירה (מרווח: שלושה ימים). איזומורפי ל-`en03_ba_past`.
- `can_do`: לבחור פועל חריג בעבר לפי מילת זמן
- פער / חלק: `t_irreg`
- הוראה (עברית): בחרו את הפועל המתאים.
- תוכן (אנגלית): `Last summer Tom ___ a long letter to his sister.`
- אפשרויות:
  - `a` `writes`: writes היא הווה. last summer כבר עבר.
  - `b` `will write`: will write הוא עתיד.
  - `c` `wrote` **(נכונה)**
- מפתח: `c`
- משוב הצלחה: Last summer Tom wrote a long letter to his sister.
- משוב ניסיון: Last summer הוא עבר. write בעבר הוא wrote.
- רמז: מתי זה קרה? חפשו את מילת הזמן בתחילת המשפט.
- שיטת פתרון:
  last summer הוא עבר.
  write הוא פועל חריג, ובעבר הוא wrote.
  התשובה: wrote.
- הערת מסיחים: התשובה הנכונה במקום אחר כדי שלא ילמדו את המיקום. אותן טעויות זמן.

### en03_w3_story
- שימוש: חימום שמירה (מרווח: שלושה ימים). איזומורפי ל-`en03_ba_story`.
- `can_do`: להסיק מה קרה מרמזים בקטע קצר
- פער / חלק: `t_story`
- הוראה (עברית): קראו את הקטע. למה בן הלך לישון מוקדם?
- תוכן (אנגלית): `Ben set two alarms and put his shoes by the door. He went to bed at nine, much earlier than usual.`
- אפשרויות:
  - `a` `He lost his shoes.`: הנעליים ליד הדלת, הן לא אבדו.
  - `b` `He has to get up early tomorrow.` **(נכונה)**
  - `c` `He does not own an alarm.`: בן כיוון שני שעונים מעוררים.
- מפתח: `b`
- משוב הצלחה: He has to get up early tomorrow.
- משוב ניסיון: הקטע לא אומר למה, אבל יש רמזים: שני שעונים מעוררים, נעליים מוכנות ליד הדלת, ושינה מוקדמת מהרגיל. מכאן שהוא צריך לקום מוקדם.
- רמז: אילו דברים בן הכין לבוקר?
- שיטת פתרון:
  מחפשים רמזים: two alarms, shoes by the door, earlier than usual.
  כולם מכינים לבוקר מוקדם.
  התשובה: He has to get up early tomorrow.
- הערת מסיחים: a ו c סותרים פרט כתוב בקטע. רק b דורש לחבר כמה רמזים, כמו בפריט הלפני ואחרי.

#### מרווח: שבוע

### en03_w7_future
- שימוש: חימום שמירה (מרווח: שבוע). איזומורפי ל-`en03_ba_future`.
- `can_do`: לכתוב will ופועל בסיסי לעתיד
- פער / חלק: `t_fut`
- הוראה (עברית): מה חסר במשפט?
- תוכן (אנגלית): `Next year my brother ___ at the university.`
- אפשרויות:
  - `a` `studied`: studied היא עבר, ו next year עוד לא הגיעה.
  - `b` `will studies`: אחרי will אין s בסוף הפועל.
  - `c` `will study` **(נכונה)**
- מפתח: `c`
- משוב הצלחה: Next year my brother will study at the university.
- משוב ניסיון: Next year הוא עתיד. כותבים will ואחריו study, בלי s ובלי ed.
- רמז: אחרי will, האם מוסיפים s לפועל?
- שיטת פתרון:
  next year אומר עתיד, לכן will.
  אחרי will הפועל בסיסי גם עם he: will study.
  התשובה: will study.
- הערת מסיחים: b מוסיף את ה s של הווה ליחיד אחרי will, טעות שמערבבת את דרך 02 עם דרך 03.

### en03_w7_story
- שימוש: חימום שמירה (מרווח: שבוע). איזומורפי ל-`en03_ba_story`.
- `can_do`: להסיק מה קרה מרמזים בקטע קצר
- פער / חלק: `t_story`
- הוראה (עברית): קראו את הקטע. למה היה לדנה קשה לקרוא?
- תוכן (אנגלית): `The cafe was full, so Dana took her coffee outside. She sat on a bench and opened her book, but the wind kept turning the pages.`
- אפשרויות:
  - `a` `The wind moved the pages.` **(נכונה)**
  - `b` `The cafe closed early.`: בית הקפה היה מלא, לא סגור.
  - `c` `She forgot her book.`: דנה פתחה את הספר שלה.
- מפתח: `a`
- משוב הצלחה: The wind moved the pages.
- משוב ניסיון: הקטע כותב שהרוח המשיכה להפוך את הדפים. לכן היה קשה לקרוא.
- רמז: מה קרה לדפים של הספר?
- שיטת פתרון:
  מחפשים בקטע מה הפריע לקריאה: the wind kept turning the pages.
  התשובה: The wind moved the pages.
- הערת מסיחים: התשובה הנכונה מנוסחת במילים אחרות מהקטע, כדי לבדוק הבנה ולא התאמת מילים. b ו c סותרים פרט כתוב.

## מפת איזומורפיות

| לפני/אחרי | יום | שלושה ימים | שבוע |
|---|---|---|---|
| `en03_ba_past` | `en03_w1_past` | `en03_w3_past` | |
| `en03_ba_future` | `en03_w1_future` | | `en03_w7_future` |
| `en03_ba_story` | | `en03_w3_story` | `en03_w7_story` |

## בלוק נתונים לבדיקה

הבלוק הבא הוא אותו מאגר, לצורך בדיקת תקינות. הוא לא קובץ JSON בתיקייה, ואינו נטען כדרך.

```json
{
  "status": "planning",
  "date": "2026-12-03",
  "title": "Reserved self-assessment item pool for English road 03",
  "schema_note": "Markdown planning only. Not path JSON. Not loaded by the content loader.",
  "source_paths": {
    "path_english_bagrut5_03_time": "adult/path_english_bagrut5_03_time.json (main)"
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
      "id": "en03_ba_past",
      "road": "path_english_bagrut5_03_time",
      "road_title_he": "זמן וסיפור",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לבחור פועל חריג בעבר לפי מילת זמן",
      "gap": "t_irreg",
      "prompt_he": "השלימו את המשפט.",
      "body_content": "Last week Noa ___ a new phone.",
      "choices": [
        {
          "id": "a",
          "label": "bought"
        },
        {
          "id": "b",
          "label": "buys",
          "feedback": "buys היא הווה. Last week אומר שזה כבר קרה."
        },
        {
          "id": "c",
          "label": "will buy",
          "feedback": "will buy הוא עתיד, ו last week הוא עבר."
        }
      ],
      "correct": "a",
      "feedback_ok": "Last week Noa bought a new phone.",
      "feedback_try": "Last week היא מילת זמן של עבר. buy בעבר הוא bought.",
      "hint": "חפשו את מילת הזמן. מתי זה קרה?",
      "worked_method": "מוצאים את מילת הזמן: last week, כלומר עבר.\nbuy הוא פועל חריג, ובעבר הוא bought.\nהתשובה: bought.",
      "distractor_notes": "b הוא הווה רגיל עם s, c הוא עתיד. שתי הטעויות מתעלמות ממילת הזמן, הטעות המרכזית בדרך."
    },
    {
      "id": "en03_ba_future",
      "road": "path_english_bagrut5_03_time",
      "road_title_he": "זמן וסיפור",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לכתוב will ופועל בסיסי לעתיד",
      "gap": "t_fut",
      "prompt_he": "השלימו את המשפט.",
      "body_content": "Next month they ___ to Haifa.",
      "choices": [
        {
          "id": "a",
          "label": "moved",
          "feedback": "moved היא עבר, ו next month עוד לא הגיע."
        },
        {
          "id": "b",
          "label": "will move"
        },
        {
          "id": "c",
          "label": "will moved",
          "feedback": "אחרי will בא פועל בסיסי, בלי ed."
        }
      ],
      "correct": "b",
      "feedback_ok": "Next month they will move to Haifa.",
      "feedback_try": "Next month הוא עתיד. בעתיד כותבים will ואחריו הפועל הבסיסי: will move.",
      "hint": "מה בא אחרי will, פועל בסיסי או פועל בעבר?",
      "worked_method": "next month אומר עתיד, לכן will.\nאחרי will כותבים את הפועל בלי שינוי: move.\nהתשובה: will move.",
      "distractor_notes": "a בודק בלבול בין עבר לעתיד. c בודק את הטעות של ed אחרי will."
    },
    {
      "id": "en03_ba_story",
      "road": "path_english_bagrut5_03_time",
      "road_title_he": "זמן וסיפור",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "להסיק מה קרה מרמזים בקטע קצר",
      "gap": "t_story",
      "prompt_he": "קראו את הקטע. מה אפשר להבין ממנו?",
      "body_content": "Maya forgot her umbrella at home. When she reached the office, her hair and coat were wet. She laughed and asked a friend for a towel.",
      "choices": [
        {
          "id": "a",
          "label": "It rained on the way to work."
        },
        {
          "id": "b",
          "label": "Maya never goes to the office.",
          "feedback": "הקטע מספר שמאיה הגיעה למשרד."
        },
        {
          "id": "c",
          "label": "The friend forgot the towel.",
          "feedback": "הקטע לא אומר שהחבר שכח משהו. מאיה שכחה מטרייה."
        }
      ],
      "correct": "a",
      "feedback_ok": "It rained on the way to work.",
      "feedback_try": "הקטע לא כותב rain, אבל יש רמזים: מאיה שכחה מטרייה, והשיער והמעיל רטובים. מכאן שירד גשם בדרך.",
      "hint": "אילו שני פרטים בקטע מסבירים למה מאיה רטובה?",
      "worked_method": "מחפשים רמזים: forgot her umbrella, וגם hair and coat were wet.\nשני הרמזים יחד אומרים שירד גשם בדרך לעבודה.\nהתשובה: It rained on the way to work.",
      "distractor_notes": "b סותר את הקטע. c מעביר את פרט השכחה לדמות אחרת. התשובה הנכונה לא כתובה במילים, ולכן היא בודקת הסקה ולא רק פרט."
    },
    {
      "id": "en03_w1_past",
      "road": "path_english_bagrut5_03_time",
      "road_title_he": "זמן וסיפור",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en03_ba_past",
      "can_do": "לבחור פועל חריג בעבר לפי מילת זמן",
      "gap": "t_irreg",
      "prompt_he": "מה חסר במשפט?",
      "body_content": "Two days ago we ___ an old friend.",
      "choices": [
        {
          "id": "a",
          "label": "met"
        },
        {
          "id": "b",
          "label": "meet",
          "feedback": "meet היא הווה. two days ago אומר עבר."
        },
        {
          "id": "c",
          "label": "will meet",
          "feedback": "will meet הוא עתיד, ו ago הוא תמיד עבר."
        }
      ],
      "correct": "a",
      "feedback_ok": "Two days ago we met an old friend.",
      "feedback_try": "ago אומר שזה כבר קרה. meet בעבר הוא met.",
      "hint": "מה אומרת המילה ago על הזמן?",
      "worked_method": "two days ago הוא עבר.\nmeet הוא פועל חריג, ובעבר הוא met.\nהתשובה: met.",
      "distractor_notes": "אותן שתי טעויות כמו בפריט הלפני ואחרי, עם מילת זמן אחרת ופועל חריג אחר."
    },
    {
      "id": "en03_w1_future",
      "road": "path_english_bagrut5_03_time",
      "road_title_he": "זמן וסיפור",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en03_ba_future",
      "can_do": "לכתוב will ופועל בסיסי לעתיד",
      "gap": "t_fut",
      "prompt_he": "השלימו את המשפט.",
      "body_content": "On Sunday I ___ you the file.",
      "choices": [
        {
          "id": "a",
          "label": "will send"
        },
        {
          "id": "b",
          "label": "sent",
          "feedback": "sent היא עבר. כאן מדברים על יום ראשון הקרוב."
        },
        {
          "id": "c",
          "label": "will sent",
          "feedback": "אחרי will בא פועל בסיסי: send."
        }
      ],
      "correct": "a",
      "feedback_ok": "On Sunday I will send you the file.",
      "feedback_try": "זו תוכנית ליום ראשון הקרוב. בעתיד כותבים will ואחריו send, בלי שינוי.",
      "hint": "אחרי will, הפועל משתנה או נשאר בסיסי?",
      "worked_method": "On Sunday כאן הוא יום שעוד לא הגיע, לכן will.\nאחרי will כותבים send.\nהתשובה: will send.",
      "distractor_notes": "c הוא אותה טעות של עבר אחרי will, על פועל חריג הפעם."
    },
    {
      "id": "en03_w3_past",
      "road": "path_english_bagrut5_03_time",
      "road_title_he": "זמן וסיפור",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en03_ba_past",
      "can_do": "לבחור פועל חריג בעבר לפי מילת זמן",
      "gap": "t_irreg",
      "prompt_he": "בחרו את הפועל המתאים.",
      "body_content": "Last summer Tom ___ a long letter to his sister.",
      "choices": [
        {
          "id": "a",
          "label": "writes",
          "feedback": "writes היא הווה. last summer כבר עבר."
        },
        {
          "id": "b",
          "label": "will write",
          "feedback": "will write הוא עתיד."
        },
        {
          "id": "c",
          "label": "wrote"
        }
      ],
      "correct": "c",
      "feedback_ok": "Last summer Tom wrote a long letter to his sister.",
      "feedback_try": "Last summer הוא עבר. write בעבר הוא wrote.",
      "hint": "מתי זה קרה? חפשו את מילת הזמן בתחילת המשפט.",
      "worked_method": "last summer הוא עבר.\nwrite הוא פועל חריג, ובעבר הוא wrote.\nהתשובה: wrote.",
      "distractor_notes": "התשובה הנכונה במקום אחר כדי שלא ילמדו את המיקום. אותן טעויות זמן."
    },
    {
      "id": "en03_w3_story",
      "road": "path_english_bagrut5_03_time",
      "road_title_he": "זמן וסיפור",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en03_ba_story",
      "can_do": "להסיק מה קרה מרמזים בקטע קצר",
      "gap": "t_story",
      "prompt_he": "קראו את הקטע. למה בן הלך לישון מוקדם?",
      "body_content": "Ben set two alarms and put his shoes by the door. He went to bed at nine, much earlier than usual.",
      "choices": [
        {
          "id": "a",
          "label": "He lost his shoes.",
          "feedback": "הנעליים ליד הדלת, הן לא אבדו."
        },
        {
          "id": "b",
          "label": "He has to get up early tomorrow."
        },
        {
          "id": "c",
          "label": "He does not own an alarm.",
          "feedback": "בן כיוון שני שעונים מעוררים."
        }
      ],
      "correct": "b",
      "feedback_ok": "He has to get up early tomorrow.",
      "feedback_try": "הקטע לא אומר למה, אבל יש רמזים: שני שעונים מעוררים, נעליים מוכנות ליד הדלת, ושינה מוקדמת מהרגיל. מכאן שהוא צריך לקום מוקדם.",
      "hint": "אילו דברים בן הכין לבוקר?",
      "worked_method": "מחפשים רמזים: two alarms, shoes by the door, earlier than usual.\nכולם מכינים לבוקר מוקדם.\nהתשובה: He has to get up early tomorrow.",
      "distractor_notes": "a ו c סותרים פרט כתוב בקטע. רק b דורש לחבר כמה רמזים, כמו בפריט הלפני ואחרי."
    },
    {
      "id": "en03_w7_future",
      "road": "path_english_bagrut5_03_time",
      "road_title_he": "זמן וסיפור",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en03_ba_future",
      "can_do": "לכתוב will ופועל בסיסי לעתיד",
      "gap": "t_fut",
      "prompt_he": "מה חסר במשפט?",
      "body_content": "Next year my brother ___ at the university.",
      "choices": [
        {
          "id": "a",
          "label": "studied",
          "feedback": "studied היא עבר, ו next year עוד לא הגיעה."
        },
        {
          "id": "b",
          "label": "will studies",
          "feedback": "אחרי will אין s בסוף הפועל."
        },
        {
          "id": "c",
          "label": "will study"
        }
      ],
      "correct": "c",
      "feedback_ok": "Next year my brother will study at the university.",
      "feedback_try": "Next year הוא עתיד. כותבים will ואחריו study, בלי s ובלי ed.",
      "hint": "אחרי will, האם מוסיפים s לפועל?",
      "worked_method": "next year אומר עתיד, לכן will.\nאחרי will הפועל בסיסי גם עם he: will study.\nהתשובה: will study.",
      "distractor_notes": "b מוסיף את ה s של הווה ליחיד אחרי will, טעות שמערבבת את דרך 02 עם דרך 03."
    },
    {
      "id": "en03_w7_story",
      "road": "path_english_bagrut5_03_time",
      "road_title_he": "זמן וסיפור",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en03_ba_story",
      "can_do": "להסיק מה קרה מרמזים בקטע קצר",
      "gap": "t_story",
      "prompt_he": "קראו את הקטע. למה היה לדנה קשה לקרוא?",
      "body_content": "The cafe was full, so Dana took her coffee outside. She sat on a bench and opened her book, but the wind kept turning the pages.",
      "choices": [
        {
          "id": "a",
          "label": "The wind moved the pages."
        },
        {
          "id": "b",
          "label": "The cafe closed early.",
          "feedback": "בית הקפה היה מלא, לא סגור."
        },
        {
          "id": "c",
          "label": "She forgot her book.",
          "feedback": "דנה פתחה את הספר שלה."
        }
      ],
      "correct": "a",
      "feedback_ok": "The wind moved the pages.",
      "feedback_try": "הקטע כותב שהרוח המשיכה להפוך את הדפים. לכן היה קשה לקרוא.",
      "hint": "מה קרה לדפים של הספר?",
      "worked_method": "מחפשים בקטע מה הפריע לקריאה: the wind kept turning the pages.\nהתשובה: The wind moved the pages.",
      "distractor_notes": "התשובה הנכונה מנוסחת במילים אחרות מהקטע, כדי לבדוק הבנה ולא התאמת מילים. b ו c סותרים פרט כתוב."
    }
  ]
}
```
