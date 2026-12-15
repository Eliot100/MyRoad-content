# מאגר פריטים שמורים: אנגלית 04

**status: planning.** תאריך: 2026-12-04. מחכה לסקירה של אליוט.

מסמך תכנון בלבד, באותו מבנה של [pilot-reserved-items-english-03.md](./pilot-reserved-items-english-03.md). אין כאן JSON של דרך, ואין שינוי ל `adult/path_english_bagrut5_04_accuracy.json`. המעמיס קורא רק קבצי `*.json`, לכן הקובץ לא נטען כדרך. לא למזג ל main בלי אישור מפורש של אליוט, ובלי מיזוג אוטומטי.

הפריטים שמורים למדידה לפי מסמך 12 בריפו הפלטפורמה: שלושה פריטי לפני ואחרי, ועוד שישה פריטים איזומורפיים לחימום שמירה (שניים אחרי יום, שניים אחרי שלושה ימים, ושניים אחרי שבוע). הם לא יופיעו בהסבר, בתרגול או בבדיקת הסיום. ההוראות והמשוב בעברית, גוף השלב באנגלית, וכל הפריטים מקוריים.

## כיסוי ההבטחה

הבטחת הדרך: מילות יידוע, זמן סגור מול זמן פתוח, תנאי ראשון, סדר מילים, for ו since.

| פריט לפני ואחרי | מה נבדק | נושא בדרך |
|---|---|---|
| `en04_ba_perf` | זמן פתוח עם So far ו V3 (has written) | `t_perf` |
| `en04_ba_if` | הווה פשוט אחרי if בתנאי ראשון (If the bus is late) | `t_if` |
| `en04_ba_for` | for מול since מול ago (for ten years) | `t_for` |

מילות יידוע (a, an, the) וסדר מילים לא נכנסו לשלושת הפריטים, כדי לשמור על שלוש משימות קצרות. נבחרו שלושת הנושאים שבהם הטעות של דוברי עברית עקבית במיוחד: will אחרי if, זמן סגור במקום פתוח, ו since במקום for. אם אליוט ירצה, אפשר להוסיף פריט רביעי למילות יידוע בלי לשנות את המבנה.

בדיקת חפיפה נעשתה מול כל דרכי האנגלית 00 עד 08 ב main ומול המאגרים של 01 עד 03: אין גזע (`body_content`) זהה, ואין משפט ממולא זהה לפריט קיים. מקום התשובה הנכונה מתחלף בין a, b ו c. בתרגול של הדרך עצמה התשובה הנכונה היא תמיד a, ולכן כאן חשוב במיוחד לגוון.

## דרך 04, דיוק (`path_english_bagrut5_04_accuracy`)

### לפני ואחרי

### en04_ba_perf
- שימוש: לפני ואחרי.
- `can_do`: לבחור זמן פתוח (have או has עם V3) כשאין זמן סגור
- פער / חלק: `t_perf`
- הוראה (עברית): השלימו את המשפט.
- תוכן (אנגלית): `So far, Tom ___ four short stories this year.`
- אפשרויות:
  - `a` `wrote`: wrote הוא זמן סגור. So far ו this year עוד לא נגמרו.
  - `b` `has wrote`: אחרי has בא V3. הצורה של write היא written.
  - `c` `has written` **(נכונה)**
- מפתח: `c`
- משוב הצלחה: So far, Tom has written four short stories this year.
- משוב ניסיון: So far אומר עד עכשיו, והשנה עוד לא נגמרה. לכן זמן פתוח: has ואחריו V3, written.
- רמז: האם השנה כבר נגמרה? ומה בא אחרי has?
- שיטת פתרון:
  So far ו this year הן מילים של זמן שעוד פתוח.
  Tom הוא יחיד, לכן has.
  אחרי has בא V3: write, wrote, written.
  התשובה: has written.
- הערת מסיחים: a בודק בלבול בין זמן סגור לפתוח. b בודק את הטעות של V2 אחרי has.

### en04_ba_if
- שימוש: לפני ואחרי.
- `can_do`: לכתוב הווה פשוט אחרי if בתנאי ראשון
- פער / חלק: `t_if`
- הוראה (עברית): השלימו את המשפט.
- תוכן (אנגלית): `If the bus ___ late, I will take a taxi.`
- אפשרויות:
  - `a` `will be`: אחרי if בתנאי ראשון לא כותבים will. will נמצא בחלק השני.
  - `b` `is` **(נכונה)**
  - `c` `was`: was הוא עבר, והמשפט מדבר על עתיד אפשרי.
- מפתח: `b`
- משוב הצלחה: If the bus is late, I will take a taxi.
- משוב ניסיון: בתנאי ראשון החלק של if בהווה פשוט, ו will נמצא רק בחלק השני: If the bus is late, I will take a taxi.
- רמז: באיזה חלק של המשפט נמצא will?
- שיטת פתרון:
  יש will בחלק השני, לכן זה תנאי ראשון.
  בחלק של if כותבים הווה פשוט: the bus is.
  התשובה: is.
- הערת מסיחים: a היא הטעות המרכזית של דוברי עברית (אם יאחר). c בודק בלבול עם עבר.

### en04_ba_for
- שימוש: לפני ואחרי.
- `can_do`: לבחור for למשך זמן ו since לנקודת התחלה
- פער / חלק: `t_for`
- הוראה (עברית): השלימו את המשפט.
- תוכן (אנגלית): `Rina has taught at this school ___ ten years.`
- אפשרויות:
  - `a` `for` **(נכונה)**
  - `b` `since`: since בא לפני נקודת התחלה, כמו 2016. ten years הוא משך.
  - `c` `ago`: ago בא עם זמן סגור, למשל ten years ago, ולא עם has taught.
- מפתח: `a`
- משוב הצלחה: Rina has taught at this school for ten years.
- משוב ניסיון: ten years הוא משך זמן, לכן for.
- רמז: האם ten years הוא משך או נקודה בזמן?
- שיטת פתרון:
  בודקים מה בא אחרי החסר: ten years.
  זה משך זמן, ולא תאריך או רגע.
  למשך כותבים for.
  התשובה: for.
- הערת מסיחים: b בודק בלבול בין משך לנקודת התחלה. c בודק ago, ששייך לזמן סגור.

### חימום שמירה

סדר מומלץ בסשן כמו ב 01 עד 03: אחרי יום, שני הפריטים הראשונים; אחרי שלושה ימים, השניים הבאים; אחרי שבוע, השניים האחרונים.

#### מרווח: יום אחד

### en04_w1_perf
- שימוש: חימום שמירה (מרווח: יום אחד). איזומורפי ל `en04_ba_perf`.
- `can_do`: לבחור זמן פתוח (have או has עם V3) כשאין זמן סגור
- פער / חלק: `t_perf`
- הוראה (עברית): בחרו את המילים החסרות.
- תוכן (אנגלית): `Up to now, the team ___ three games this season.`
- אפשרויות:
  - `a` `has won` **(נכונה)**
  - `b` `won`: won הוא זמן סגור. Up to now אומר עד עכשיו.
  - `c` `have win`: team הוא יחיד, ואחרי have בא V3.
- מפתח: `a`
- משוב הצלחה: Up to now, the team has won three games this season.
- משוב ניסיון: Up to now ו this season אומרים שהזמן עוד פתוח. team יחיד, לכן has won.
- רמז: מה המשמעות של Up to now?
- שיטת פתרון:
  Up to now אומר עד עכשיו, זמן פתוח.
  the team יחיד, לכן has.
  win בצורת V3 היא won.
  התשובה: has won.
- הערת מסיחים: b בודק זמן סגור במקום פתוח. c בודק גם התאמה ליחיד וגם V3.

### en04_w1_if
- שימוש: חימום שמירה (מרווח: יום אחד). איזומורפי ל `en04_ba_if`.
- `can_do`: לכתוב הווה פשוט אחרי if בתנאי ראשון
- פער / חלק: `t_if`
- הוראה (עברית): מה חסר במשפט?
- תוכן (אנגלית): `If we ___ now, we will catch the train.`
- אפשרויות:
  - `a` `will leave`: אחרי if לא כותבים will בתנאי ראשון.
  - `b` `left`: left הוא עבר, והרכבת עוד לפנינו.
  - `c` `leave` **(נכונה)**
- מפתח: `c`
- משוב הצלחה: If we leave now, we will catch the train.
- משוב ניסיון: בחלק של if כותבים הווה פשוט: we leave. will מופיע רק בחלק השני.
- רמז: איפה כבר מופיע will במשפט?
- שיטת פתרון:
  will נמצא בחלק השני, לכן זה תנאי ראשון.
  בחלק של if כותבים הווה פשוט: we leave.
  התשובה: leave.
- הערת מסיחים: a הוא אותה טעות כמו בפריט הלפני ואחרי. b בודק עבר במקום הווה.

#### מרווח: שלושה ימים

### en04_w3_perf
- שימוש: חימום שמירה (מרווח: שלושה ימים). איזומורפי ל `en04_ba_perf`.
- `can_do`: לבחור זמן פתוח (have או has עם V3) כשאין זמן סגור
- פער / חלק: `t_perf`
- הוראה (עברית): השלימו את המשפט.
- תוכן (אנגלית): `So far today, I ___ three cups of tea.`
- אפשרויות:
  - `a` `drank`: drank הוא זמן סגור, ו today עוד לא נגמר.
  - `b` `have drunk` **(נכונה)**
  - `c` `have drank`: אחרי have בא V3. drink, drank, drunk.
- מפתח: `b`
- משוב הצלחה: So far today, I have drunk three cups of tea.
- משוב ניסיון: So far today אומר שהיום עוד פתוח. לכן have ואחריו V3: drunk.
- רמז: מה הצורה השלישית של drink?
- שיטת פתרון:
  So far today הוא זמן פתוח.
  I הולך עם have.
  drink, drank, drunk, לכן have drunk.
  התשובה: have drunk.
- הערת מסיחים: c בודק את הבלבול בין V2 ל V3, כמו has wrote בפריט הלפני ואחרי.

### en04_w3_for
- שימוש: חימום שמירה (מרווח: שלושה ימים). איזומורפי ל `en04_ba_for`.
- `can_do`: לבחור for למשך זמן ו since לנקודת התחלה
- פער / חלק: `t_for`
- הוראה (עברית): בחרו את המילה החסרה.
- תוכן (אנגלית): `They have lived in Ashdod ___ 2018.`
- אפשרויות:
  - `a` `for`: for בא לפני משך, כמו five years. 2018 היא נקודה בזמן.
  - `b` `ago`: ago בא אחרי משך עם זמן סגור, ולא אחרי שנה.
  - `c` `since` **(נכונה)**
- מפתח: `c`
- משוב הצלחה: They have lived in Ashdod since 2018.
- משוב ניסיון: 2018 היא נקודת ההתחלה, לכן since.
- רמז: האם 2018 הוא משך או נקודת התחלה?
- שיטת פתרון:
  בודקים מה בא אחרי החסר: 2018.
  זו נקודת התחלה, ולא משך.
  לנקודת התחלה כותבים since.
  התשובה: since.
- הערת מסיחים: הפריט הופך את הכיוון של פריט הלפני ואחרי: כאן התשובה since ולא for, כדי לבדוק את הכלל ולא הרגל.

#### מרווח: שבוע

### en04_w7_if
- שימוש: חימום שמירה (מרווח: שבוע). איזומורפי ל `en04_ba_if`.
- `can_do`: לכתוב הווה פשוט אחרי if בתנאי ראשון
- פער / חלק: `t_if`
- הוראה (עברית): השלימו את המשפט.
- תוכן (אנגלית): `If Omer ___ the email today, he will answer it.`
- אפשרויות:
  - `a` `gets` **(נכונה)**
  - `b` `will get`: אחרי if לא כותבים will בתנאי ראשון.
  - `c` `get`: Omer הוא יחיד, ובהווה פשוט מוסיפים s.
- מפתח: `a`
- משוב הצלחה: If Omer gets the email today, he will answer it.
- משוב ניסיון: בחלק של if כותבים הווה פשוט. Omer יחיד, לכן gets.
- רמז: מי עושה את הפעולה, ומה מוסיפים לפועל ביחיד בהווה?
- שיטת פתרון:
  will נמצא בחלק השני, לכן בחלק של if הווה פשוט.
  Omer הוא he, לכן מוסיפים s: gets.
  התשובה: gets.
- הערת מסיחים: b בודק will אחרי if. c מערבב את כלל ה s מדרך 02 עם התנאי.

### en04_w7_for
- שימוש: חימום שמירה (מרווח: שבוע). איזומורפי ל `en04_ba_for`.
- `can_do`: לבחור for למשך זמן ו since לנקודת התחלה
- פער / חלק: `t_for`
- הוראה (עברית): מה חסר במשפט?
- תוכן (אנגלית): `I have studied English ___ three months.`
- אפשרויות:
  - `a` `since`: since בא לפני נקודת התחלה. three months הוא משך.
  - `b` `for` **(נכונה)**
  - `c` `ago`: ago בא עם זמן סגור, ולא עם have studied.
- מפתח: `b`
- משוב הצלחה: I have studied English for three months.
- משוב ניסיון: three months הוא משך זמן, לכן for.
- רמז: האם three months הוא משך או נקודה בזמן?
- שיטת פתרון:
  בודקים מה בא אחרי החסר: three months.
  זה משך זמן.
  למשך כותבים for.
  התשובה: for.
- הערת מסיחים: אותו מבנה כמו פריט הלפני ואחרי עם משך אחר ונושא אחר.

## מפת איזומורפיות

| לפני/אחרי | יום | שלושה ימים | שבוע |
|---|---|---|---|
| `en04_ba_perf` | `en04_w1_perf` | `en04_w3_perf` | |
| `en04_ba_if` | `en04_w1_if` | | `en04_w7_if` |
| `en04_ba_for` | | `en04_w3_for` | `en04_w7_for` |

## בלוק נתונים לבדיקה

הבלוק הבא הוא אותו מאגר, לצורך בדיקת תקינות. הוא לא קובץ JSON בתיקייה, ואינו נטען כדרך.

```json
{
  "status": "planning",
  "date": "2026-12-04",
  "title": "Reserved self-assessment item pool for English road 04",
  "schema_note": "Markdown planning only. Not path JSON. Not loaded by the content loader.",
  "source_paths": {
    "path_english_bagrut5_04_accuracy": "adult/path_english_bagrut5_04_accuracy.json (main)"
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
      "id": "en04_ba_perf",
      "road": "path_english_bagrut5_04_accuracy",
      "road_title_he": "דיוק",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לבחור זמן פתוח (have או has עם V3) כשאין זמן סגור",
      "gap": "t_perf",
      "prompt_he": "השלימו את המשפט.",
      "body_content": "So far, Tom ___ four short stories this year.",
      "choices": [
        {
          "id": "a",
          "label": "wrote",
          "feedback": "wrote הוא זמן סגור. So far ו this year עוד לא נגמרו."
        },
        {
          "id": "b",
          "label": "has wrote",
          "feedback": "אחרי has בא V3. הצורה של write היא written."
        },
        {
          "id": "c",
          "label": "has written"
        }
      ],
      "correct": "c",
      "feedback_ok": "So far, Tom has written four short stories this year.",
      "feedback_try": "So far אומר עד עכשיו, והשנה עוד לא נגמרה. לכן זמן פתוח: has ואחריו V3, written.",
      "hint": "האם השנה כבר נגמרה? ומה בא אחרי has?",
      "worked_method": "So far ו this year הן מילים של זמן שעוד פתוח.\nTom הוא יחיד, לכן has.\nאחרי has בא V3: write, wrote, written.\nהתשובה: has written.",
      "distractor_notes": "a בודק בלבול בין זמן סגור לפתוח. b בודק את הטעות של V2 אחרי has."
    },
    {
      "id": "en04_ba_if",
      "road": "path_english_bagrut5_04_accuracy",
      "road_title_he": "דיוק",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לכתוב הווה פשוט אחרי if בתנאי ראשון",
      "gap": "t_if",
      "prompt_he": "השלימו את המשפט.",
      "body_content": "If the bus ___ late, I will take a taxi.",
      "choices": [
        {
          "id": "a",
          "label": "will be",
          "feedback": "אחרי if בתנאי ראשון לא כותבים will. will נמצא בחלק השני."
        },
        {
          "id": "b",
          "label": "is"
        },
        {
          "id": "c",
          "label": "was",
          "feedback": "was הוא עבר, והמשפט מדבר על עתיד אפשרי."
        }
      ],
      "correct": "b",
      "feedback_ok": "If the bus is late, I will take a taxi.",
      "feedback_try": "בתנאי ראשון החלק של if בהווה פשוט, ו will נמצא רק בחלק השני: If the bus is late, I will take a taxi.",
      "hint": "באיזה חלק של המשפט נמצא will?",
      "worked_method": "יש will בחלק השני, לכן זה תנאי ראשון.\nבחלק של if כותבים הווה פשוט: the bus is.\nהתשובה: is.",
      "distractor_notes": "a היא הטעות המרכזית של דוברי עברית (אם יאחר). c בודק בלבול עם עבר."
    },
    {
      "id": "en04_ba_for",
      "road": "path_english_bagrut5_04_accuracy",
      "road_title_he": "דיוק",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לבחור for למשך זמן ו since לנקודת התחלה",
      "gap": "t_for",
      "prompt_he": "השלימו את המשפט.",
      "body_content": "Rina has taught at this school ___ ten years.",
      "choices": [
        {
          "id": "a",
          "label": "for"
        },
        {
          "id": "b",
          "label": "since",
          "feedback": "since בא לפני נקודת התחלה, כמו 2016. ten years הוא משך."
        },
        {
          "id": "c",
          "label": "ago",
          "feedback": "ago בא עם זמן סגור, למשל ten years ago, ולא עם has taught."
        }
      ],
      "correct": "a",
      "feedback_ok": "Rina has taught at this school for ten years.",
      "feedback_try": "ten years הוא משך זמן, לכן for.",
      "hint": "האם ten years הוא משך או נקודה בזמן?",
      "worked_method": "בודקים מה בא אחרי החסר: ten years.\nזה משך זמן, ולא תאריך או רגע.\nלמשך כותבים for.\nהתשובה: for.",
      "distractor_notes": "b בודק בלבול בין משך לנקודת התחלה. c בודק ago, ששייך לזמן סגור."
    },
    {
      "id": "en04_w1_perf",
      "road": "path_english_bagrut5_04_accuracy",
      "road_title_he": "דיוק",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en04_ba_perf",
      "can_do": "לבחור זמן פתוח (have או has עם V3) כשאין זמן סגור",
      "gap": "t_perf",
      "prompt_he": "בחרו את המילים החסרות.",
      "body_content": "Up to now, the team ___ three games this season.",
      "choices": [
        {
          "id": "a",
          "label": "has won"
        },
        {
          "id": "b",
          "label": "won",
          "feedback": "won הוא זמן סגור. Up to now אומר עד עכשיו."
        },
        {
          "id": "c",
          "label": "have win",
          "feedback": "team הוא יחיד, ואחרי have בא V3."
        }
      ],
      "correct": "a",
      "feedback_ok": "Up to now, the team has won three games this season.",
      "feedback_try": "Up to now ו this season אומרים שהזמן עוד פתוח. team יחיד, לכן has won.",
      "hint": "מה המשמעות של Up to now?",
      "worked_method": "Up to now אומר עד עכשיו, זמן פתוח.\nthe team יחיד, לכן has.\nwin בצורת V3 היא won.\nהתשובה: has won.",
      "distractor_notes": "b בודק זמן סגור במקום פתוח. c בודק גם התאמה ליחיד וגם V3."
    },
    {
      "id": "en04_w1_if",
      "road": "path_english_bagrut5_04_accuracy",
      "road_title_he": "דיוק",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en04_ba_if",
      "can_do": "לכתוב הווה פשוט אחרי if בתנאי ראשון",
      "gap": "t_if",
      "prompt_he": "מה חסר במשפט?",
      "body_content": "If we ___ now, we will catch the train.",
      "choices": [
        {
          "id": "a",
          "label": "will leave",
          "feedback": "אחרי if לא כותבים will בתנאי ראשון."
        },
        {
          "id": "b",
          "label": "left",
          "feedback": "left הוא עבר, והרכבת עוד לפנינו."
        },
        {
          "id": "c",
          "label": "leave"
        }
      ],
      "correct": "c",
      "feedback_ok": "If we leave now, we will catch the train.",
      "feedback_try": "בחלק של if כותבים הווה פשוט: we leave. will מופיע רק בחלק השני.",
      "hint": "איפה כבר מופיע will במשפט?",
      "worked_method": "will נמצא בחלק השני, לכן זה תנאי ראשון.\nבחלק של if כותבים הווה פשוט: we leave.\nהתשובה: leave.",
      "distractor_notes": "a הוא אותה טעות כמו בפריט הלפני ואחרי. b בודק עבר במקום הווה."
    },
    {
      "id": "en04_w3_perf",
      "road": "path_english_bagrut5_04_accuracy",
      "road_title_he": "דיוק",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en04_ba_perf",
      "can_do": "לבחור זמן פתוח (have או has עם V3) כשאין זמן סגור",
      "gap": "t_perf",
      "prompt_he": "השלימו את המשפט.",
      "body_content": "So far today, I ___ three cups of tea.",
      "choices": [
        {
          "id": "a",
          "label": "drank",
          "feedback": "drank הוא זמן סגור, ו today עוד לא נגמר."
        },
        {
          "id": "b",
          "label": "have drunk"
        },
        {
          "id": "c",
          "label": "have drank",
          "feedback": "אחרי have בא V3. drink, drank, drunk."
        }
      ],
      "correct": "b",
      "feedback_ok": "So far today, I have drunk three cups of tea.",
      "feedback_try": "So far today אומר שהיום עוד פתוח. לכן have ואחריו V3: drunk.",
      "hint": "מה הצורה השלישית של drink?",
      "worked_method": "So far today הוא זמן פתוח.\nI הולך עם have.\ndrink, drank, drunk, לכן have drunk.\nהתשובה: have drunk.",
      "distractor_notes": "c בודק את הבלבול בין V2 ל V3, כמו has wrote בפריט הלפני ואחרי."
    },
    {
      "id": "en04_w3_for",
      "road": "path_english_bagrut5_04_accuracy",
      "road_title_he": "דיוק",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en04_ba_for",
      "can_do": "לבחור for למשך זמן ו since לנקודת התחלה",
      "gap": "t_for",
      "prompt_he": "בחרו את המילה החסרה.",
      "body_content": "They have lived in Ashdod ___ 2018.",
      "choices": [
        {
          "id": "a",
          "label": "for",
          "feedback": "for בא לפני משך, כמו five years. 2018 היא נקודה בזמן."
        },
        {
          "id": "b",
          "label": "ago",
          "feedback": "ago בא אחרי משך עם זמן סגור, ולא אחרי שנה."
        },
        {
          "id": "c",
          "label": "since"
        }
      ],
      "correct": "c",
      "feedback_ok": "They have lived in Ashdod since 2018.",
      "feedback_try": "2018 היא נקודת ההתחלה, לכן since.",
      "hint": "האם 2018 הוא משך או נקודת התחלה?",
      "worked_method": "בודקים מה בא אחרי החסר: 2018.\nזו נקודת התחלה, ולא משך.\nלנקודת התחלה כותבים since.\nהתשובה: since.",
      "distractor_notes": "הפריט הופך את הכיוון של פריט הלפני ואחרי: כאן התשובה since ולא for, כדי לבדוק את הכלל ולא הרגל."
    },
    {
      "id": "en04_w7_if",
      "road": "path_english_bagrut5_04_accuracy",
      "road_title_he": "דיוק",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en04_ba_if",
      "can_do": "לכתוב הווה פשוט אחרי if בתנאי ראשון",
      "gap": "t_if",
      "prompt_he": "השלימו את המשפט.",
      "body_content": "If Omer ___ the email today, he will answer it.",
      "choices": [
        {
          "id": "a",
          "label": "gets"
        },
        {
          "id": "b",
          "label": "will get",
          "feedback": "אחרי if לא כותבים will בתנאי ראשון."
        },
        {
          "id": "c",
          "label": "get",
          "feedback": "Omer הוא יחיד, ובהווה פשוט מוסיפים s."
        }
      ],
      "correct": "a",
      "feedback_ok": "If Omer gets the email today, he will answer it.",
      "feedback_try": "בחלק של if כותבים הווה פשוט. Omer יחיד, לכן gets.",
      "hint": "מי עושה את הפעולה, ומה מוסיפים לפועל ביחיד בהווה?",
      "worked_method": "will נמצא בחלק השני, לכן בחלק של if הווה פשוט.\nOmer הוא he, לכן מוסיפים s: gets.\nהתשובה: gets.",
      "distractor_notes": "b בודק will אחרי if. c מערבב את כלל ה s מדרך 02 עם התנאי."
    },
    {
      "id": "en04_w7_for",
      "road": "path_english_bagrut5_04_accuracy",
      "road_title_he": "דיוק",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en04_ba_for",
      "can_do": "לבחור for למשך זמן ו since לנקודת התחלה",
      "gap": "t_for",
      "prompt_he": "מה חסר במשפט?",
      "body_content": "I have studied English ___ three months.",
      "choices": [
        {
          "id": "a",
          "label": "since",
          "feedback": "since בא לפני נקודת התחלה. three months הוא משך."
        },
        {
          "id": "b",
          "label": "for"
        },
        {
          "id": "c",
          "label": "ago",
          "feedback": "ago בא עם זמן סגור, ולא עם have studied."
        }
      ],
      "correct": "b",
      "feedback_ok": "I have studied English for three months.",
      "feedback_try": "three months הוא משך זמן, לכן for.",
      "hint": "האם three months הוא משך או נקודה בזמן?",
      "worked_method": "בודקים מה בא אחרי החסר: three months.\nזה משך זמן.\nלמשך כותבים for.\nהתשובה: for.",
      "distractor_notes": "אותו מבנה כמו פריט הלפני ואחרי עם משך אחר ונושא אחר."
    }
  ]
}
```
