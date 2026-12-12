# מאגר פריטים שמורים: אנגלית 08

**status: planning.** תאריך: 2026-12-08. מחכה לסקירה של אליוט.

מסמך תכנון בלבד, באותו מבנה של [pilot-reserved-items-english-07.md](./pilot-reserved-items-english-07.md). אין כאן JSON של דרך, ואין שינוי ל `adult/path_english_bagrut5_08_exam.json`. המעמיס קורא רק קבצי `*.json`, לכן הקובץ לא נטען כדרך. לא למזג ל main בלי אישור מפורש של אליוט, ובלי מיזוג אוטומטי.

הפריטים שמורים למדידה לפי מסמך 12 בריפו הפלטפורמה: שלושה פריטי לפני ואחרי, ועוד שישה פריטים איזומורפיים לחימום שמירה (שניים אחרי יום, שניים אחרי שלושה ימים, ושניים אחרי שבוע). הם לא יופיעו בהסבר, בתרגול או בבדיקת הסיום. ההוראות והמשוב בעברית, גוף השלב באנגלית, וכל הקטעים מקוריים.

## כיסוי ההבטחה

הבטחת הדרך: ערבוב של קריאה, אוצר מילים, חיבור ודיבור, בלי נושא חדש, כתרגול לרמה של 100.

| פריט לפני ואחרי | מה נבדק | נושא בדרך |
|---|---|---|
| `en08_ba_idea` | רעיון מרכזי של קטע חדש שבו שינוי אחד עוזר לצד אחד ופוגע בצד אחר (הרחוב שנסגר לרכבים) | `t_mix` |
| `en08_ba_infer` | מסקנה שהקטע תומך בה, מול הכללה עם every וכוונה שלא כתובה | `t_read2` |
| `en08_ba_rules` | איפה הדיוק נספר: כתיב בתשובת קריאה מול דיוק בחיבור, ובדיקת אורך מול טווח | `t_write2` |

שני הפריטים הראשונים חולקים קטע חדש אחד, כמו בבחינה. בחימום כל פריט קריאה בא על קטע קצר חדש משלו. הכללים בפריטי `t_write2` הם רק הכללים שהדרך עצמה מלמדת (הדיוק נספר בחיבור, בקריאה כתיב לבדו לא מוריד, האורך הוא סעיף נפרד), בלי כלל ניקוד חדש.

לא נכנסו: דיבור (`t_oral`), כי אין עדיין שדה אודיו בסכמה; צורת החיבור (`t_write`) ומשפט הסיום (`t_last`), כי מאגר 06 כבר בודק אותם; ואוצר מילים בהקשר, שאפשר להוסיף כפריט רביעי בלי לשנות את המבנה.

בדיקת חפיפה נעשתה מול כל דרכי האנגלית 00 עד 08 ב main ומול המאגרים של 01 עד 07: אין משפט זהה בגוף השלב (`body_content`) או באפשרויות. מקום התשובה הנכונה מתחלף בין a, b ו c.

## דרך 08, בחינה מלאה (`path_english_bagrut5_08_exam`)

### לפני ואחרי

### en08_ba_idea
- שימוש: לפני ואחרי.
- `can_do`: לבחור את הרעיון המרכזי של קטע לא מוכר שבו שינוי אחד עוזר לצד אחד ופוגע בצד אחר
- פער / חלק: `t_mix`
- הוראה (עברית): קראו את הקטע. מה הרעיון המרכזי?
- תוכן (אנגלית): `A small town closed its main street to cars on Fridays. Cafes put tables on the road, and their sales rose by a third. The bakery at the corner tells a different story. Its buyers used to stop the car, run in for bread and drive on. Now they park far away, and many of them go to the supermarket instead. The baker, Yossi, asked the town to open one lane until ten in the morning. The mayor said no, because the street is quiet for the first time in years.`
- אפשרויות:
  - `a` `Cafes sold a third more on Fridays.`: זה פרט נכון מהקטע, אבל הוא רק צד אחד. הרעיון צריך לכסות גם את המאפייה.
  - `b` `Closing the street helped the cafes but hurt the bakery.` **(נכונה)**
  - `c` `Cars should be banned from every town centre.`: הקטע לא אומר את זה. זו דעה רחבה שלא כתובה בו.
- מפתח: `b`
- משוב הצלחה: Closing the street helped the cafes but hurt the bakery.
- משוב ניסיון: הקטע מראה שינוי אחד ושתי תוצאות: בתי הקפה מרוויחים, והמאפייה מאבדת קונים. הרעיון המרכזי מחזיק את שני הצדדים.
- רמז: מי מרוויח מהשינוי, ומי מפסיד?
- שיטת פתרון:
  מוצאים את השינוי: closed its main street to cars.
  מוצאים מי מרוויח: Cafes, sales rose.
  מוצאים מי מפסיד: The bakery, buyers go to the supermarket.
  בוחרים משפט שמחזיק את שני הצדדים.
  התשובה: b.
- הערת מסיחים: a הוא פרט אמיתי שנראה כמו רעיון. c רחב מדי ולא כתוב בקטע. זה אותו מבנה של שאלת הרעיון בדרך, על קטע חדש.

### en08_ba_infer
- שימוש: לפני ואחרי.
- `can_do`: לבחור מסקנה שהקטע תומך בה, ולא מסקנה רחבה מדי או כזו שהקטע סותר
- פער / חלק: `t_read2`
- הוראה (עברית): קראו שוב את הקטע. מה אפשר להסיק ממנו?
- תוכן (אנגלית): `A small town closed its main street to cars on Fridays. Cafes put tables on the road, and their sales rose by a third. The bakery at the corner tells a different story. Its buyers used to stop the car, run in for bread and drive on. Now they park far away, and many of them go to the supermarket instead. The baker, Yossi, asked the town to open one lane until ten in the morning. The mayor said no, because the street is quiet for the first time in years.`
- אפשרויות:
  - `a` `Every shop on the street lost money on Fridays.`: רחב מדי. בתי הקפה דווקא הרוויחו.
  - `b` `The mayor wants the bakery to close.`: הקטע לא תומך בזה. ראש העיר רוצה רחוב שקט, לא לסגור את המאפייה.
  - `c` `Shops that live on quick stops lose out when cars cannot stop.` **(נכונה)**
- מפתח: `c`
- משוב הצלחה: Shops that live on quick stops lose out when cars cannot stop.
- משוב ניסיון: הקונים של המאפייה עצרו לרגע עם הרכב. כשאי אפשר לעצור, הם הולכים למקום אחר. זו מסקנה שנשענת על הקטע.
- רמז: איזו מסקנה אפשר להצביע עליה במשפטים של הקטע?
- שיטת פתרון:
  קוראים מה קרה למאפייה: buyers used to stop the car, now they park far away.
  שואלים: מה זה אומר על חנויות כאלה?
  פוסלים מסקנה עם every שהקטע סותר (a).
  פוסלים כוונה שלא כתובה (b).
  התשובה: c.
- הערת מסיחים: a היא הטעות של הכללה עם every, כמו בדרך. b מייחס לדמות כוונה שאין לה בסיס בקטע.

### en08_ba_rules
- שימוש: לפני ואחרי.
- `can_do`: לדעת איפה הדיוק נספר בבחינה ואיך בודקים את האורך מול הטווח
- פער / חלק: `t_write2`
- הוראה (עברית): בתשובה לשאלת קריאה כתבתם את הרעיון הנכון, עם מילה אחת בכתיב שגוי. מה נכון לפי החוברת?
- תוכן (אנגלית): `Reading answer: The cafes earned more, but the bakry lost buyers.`
- אפשרויות:
  - `a` `The answer keeps its reading points, because spelling alone does not take them away.` **(נכונה)**
  - `b` `The whole paper gets zero because of one spelling mistake.`: לא. לפי מה שלמדנו בדרך, בקריאה כתיב לבדו לא מוריד.
  - `c` `Spelling and grammar do not matter in the essay either.`: לא. בחיבור הדיוק כן נספר.
- מפתח: `a`
- משוב הצלחה: The answer keeps its reading points, because spelling alone does not take them away.
- משוב ניסיון: בקריאה בודקים את ההבנה. כתיב לבדו לא מוריד את הנקודות. בחיבור, לעומת זאת, הדיוק נספר.
- רמז: באיזה חלק של הבחינה נמצאת התשובה הזו?
- שיטת פתרון:
  שואלים: זו תשובת קריאה או חיבור? קריאה.
  בודקים את הרעיון: נכון.
  זוכרים את הכלל מהדרך: בקריאה כתיב לבדו לא מוריד.
  פוסלים את c: בחיבור הדיוק נספר.
  התשובה: a.
- הערת מסיחים: b מגזים בעונש. c מעביר את כלל הקריאה לחיבור, וזו הטעות שהדרך מזהירה ממנה.

### חימום שמירה

סדר מומלץ בסשן כמו ב 01 עד 07: אחרי יום, שני הפריטים הראשונים; אחרי שלושה ימים, השניים הבאים; אחרי שבוע, השניים האחרונים.

#### מרווח: יום אחד

### en08_w1_idea
- שימוש: חימום שמירה (מרווח: יום אחד). איזומורפי ל `en08_ba_idea`.
- `can_do`: לבחור את הרעיון המרכזי של קטע לא מוכר שבו שינוי אחד עוזר לצד אחד ופוגע בצד אחר
- פער / חלק: `t_mix`
- הוראה (עברית): מה הרעיון המרכזי?
- תוכן (אנגלית): `The library moved its books for young children to the top floor to make room for computers. Teenagers now fill the ground floor after school. Parents with small children have to carry pushchairs up two sets of stairs, and the lift is often out of order. The story hour lost half its families in a month.`
- אפשרויות:
  - `a` `The lift in the library is often broken.`: זה פרט שמסביר את הבעיה, לא הרעיון כולו.
  - `b` `Computers are bad for young children.`: הקטע לא אומר את זה.
  - `c` `The move helped teenagers and made life harder for families with small children.` **(נכונה)**
- מפתח: `c`
- משוב הצלחה: The move helped teenagers and made life harder for families with small children.
- משוב ניסיון: שינוי אחד, שתי תוצאות: בני הנוער ממלאים את הקומה, והמשפחות עם ילדים קטנים מפסידות.
- רמז: מי מרוויח מההעברה, ומי מפסיד?
- שיטת פתרון:
  השינוי: books moved to the top floor.
  מרוויחים: Teenagers.
  מפסידים: Parents with small children.
  התשובה: c.
- הערת מסיחים: אותו מבנה כמו פריט הלפני ואחרי: פרט אמיתי (a) ודעה רחבה שלא כתובה (b).

### en08_w1_infer
- שימוש: חימום שמירה (מרווח: יום אחד). איזומורפי ל `en08_ba_infer`.
- `can_do`: לבחור מסקנה שהקטע תומך בה, ולא מסקנה רחבה מדי או כזו שהקטע סותר
- פער / חלק: `t_read2`
- הוראה (עברית): מה אפשר להסיק מהקטע?
- תוכן (אנגלית): `The swimming pool raised its price for adults and kept the price for children the same. Over the summer the number of children stayed the same. The number of adults fell by a quarter, and the kiosk near the pool sold fewer lunches.`
- אפשרויות:
  - `a` `Children stopped coming to the pool.`: הקטע סותר את זה. מספר הילדים לא השתנה.
  - `b` `Some adults stopped coming because of the new price.` **(נכונה)**
  - `c` `The kiosk will close next year.`: רחוק מדי. הקטע רק אומר שהקיוסק מכר פחות.
- מפתח: `b`
- משוב הצלחה: Some adults stopped coming because of the new price.
- משוב ניסיון: רק המחיר למבוגרים עלה, ורק מספר המבוגרים ירד. זו מסקנה שנשענת על הקטע.
- רמז: מה השתנה, ולמי?
- שיטת פתרון:
  המחיר עלה למבוגרים בלבד.
  מספר המבוגרים ירד ברבע.
  מספר הילדים לא השתנה.
  התשובה: b.
- הערת מסיחים: a סותר את הקטע. c הולך רחוק מדי, כמו מסקנה עם every בפריט הלפני ואחרי.

#### מרווח: שלושה ימים

### en08_w3_idea
- שימוש: חימום שמירה (מרווח: שלושה ימים). איזומורפי ל `en08_ba_idea`.
- `can_do`: לבחור את הרעיון המרכזי של קטע לא מוכר שבו שינוי אחד עוזר לצד אחד ופוגע בצד אחר
- פער / חלק: `t_mix`
- הוראה (עברית): מה הרעיון המרכזי?
- תוכן (אנגלית): `A factory started a four-day week last spring. Workers say they sleep better and come in less tired. Orders, however, now wait an extra day, and two old customers moved to a rival. The manager wants to keep the short week and win the customers back.`
- אפשרויות:
  - `a` `The shorter week is good for the workers but costs the factory some customers.` **(נכונה)**
  - `b` `Two customers moved to a rival factory.`: זה פרט אחד, לא הרעיון כולו.
  - `c` `Every factory should work four days a week.`: הקטע לא אומר את זה. זו דעה רחבה.
- מפתח: `a`
- משוב הצלחה: The shorter week is good for the workers but costs the factory some customers.
- משוב ניסיון: שינוי אחד, שתי תוצאות: העובדים נחים יותר, והמפעל מאבד לקוחות.
- רמז: מי מרוויח מהשבוע הקצר, ומי מפסיד?
- שיטת פתרון:
  השינוי: a four-day week.
  מרוויחים: Workers sleep better.
  מפסידים: Orders wait, customers moved.
  התשובה: a.
- הערת מסיחים: b פרט אמיתי, c דעה רחבה. אותן שתי מלכודות כמו בפריט הלפני ואחרי.

### en08_w3_rules
- שימוש: חימום שמירה (מרווח: שלושה ימים). איזומורפי ל `en08_ba_rules`.
- `can_do`: לדעת איפה הדיוק נספר בבחינה ואיך בודקים את האורך מול הטווח
- פער / חלק: `t_write2`
- הוראה (עברית): החיבור צריך להיות באורך 120 עד 140 מילים. מה נכון לגבי החיבור הזה?
- תוכן (אנגלית): `Essay: 112 words. Range: 120 to 140 words.`
- אפשרויות:
  - `a` `It fits inside the range.`: לא. 112 קטן מ 120.
  - `b` `Length does not count at all.`: לא. לפי הדרך, האורך הוא סעיף נפרד שנבדק.
  - `c` `It is a little too short.` **(נכונה)**
- מפתח: `c`
- משוב הצלחה: It is a little too short.
- משוב ניסיון: 112 קטן מ 120, ולכן החיבור קצר מעט מהטווח. האורך נבדק כסעיף נפרד.
- רמז: השוו את המספר לשני קצוות הטווח.
- שיטת פתרון:
  קצה תחתון: 120.
  קצה עליון: 140.
  112 קטן מ 120.
  התשובה: c.
- הערת מסיחים: a בודק קריאה מהירה של המספרים. b מתעלם מכך שהאורך הוא סעיף נפרד.

#### מרווח: שבוע

### en08_w7_infer
- שימוש: חימום שמירה (מרווח: שבוע). איזומורפי ל `en08_ba_infer`.
- `can_do`: לבחור מסקנה שהקטע תומך בה, ולא מסקנה רחבה מדי או כזו שהקטע סותר
- פער / חלק: `t_read2`
- הוראה (עברית): מה אפשר להסיק מהקטע?
- תוכן (אנגלית): `Our building put a box for used batteries next to the lift. In the first month it filled up twice. The box in the shop across the street, which stands behind the counter, filled up once in half a year.`
- אפשרויות:
  - `a` `People use a box more when it is easy to reach.` **(נכונה)**
  - `b` `Nobody on the street uses batteries.`: הקטע סותר את זה. גם הקופסה בחנות התמלאה.
  - `c` `The shop will throw its box away.`: רחוק מדי. זה לא כתוב ולא נובע מהקטע.
- מפתח: `a`
- משוב הצלחה: People use a box more when it is easy to reach.
- משוב ניסיון: הקופסה ליד המעלית התמלאה פעמיים בחודש, והקופסה מאחורי הדלפק פעם אחת בחצי שנה. המסקנה נשענת על ההבדל הזה.
- רמז: מה ההבדל בין שתי הקופסאות?
- שיטת פתרון:
  קופסה אחת: next to the lift, filled twice in a month.
  קופסה שנייה: behind the counter, once in half a year.
  מה שונה? כמה קל להגיע אליה.
  התשובה: a.
- הערת מסיחים: b סותר את הקטע, c הולך רחוק מדי. אותן מלכודות כמו בפריט הלפני ואחרי.

### en08_w7_rules
- שימוש: חימום שמירה (מרווח: שבוע). איזומורפי ל `en08_ba_rules`.
- `can_do`: לדעת איפה הדיוק נספר בבחינה ואיך בודקים את האורך מול הטווח
- פער / חלק: `t_write2`
- הוראה (עברית): איפה טעות דקדוק, למשל he go במקום he goes, מורידה ניקוד?
- תוכן (אנגלית): `Grammar mistake: he go instead of he goes.`
- אפשרויות:
  - `a` `Nowhere on the exam.`: לא. בחיבור הדיוק נספר.
  - `b` `In the essay, where accuracy is part of the score.` **(נכונה)**
  - `c` `Only when the answer is read out loud.`: זה לא כלל שלמדנו בדרך.
- מפתח: `b`
- משוב הצלחה: In the essay, where accuracy is part of the score.
- משוב ניסיון: בחיבור הדיוק נספר, ולכן טעות דקדוק שם משנה. בקריאה בודקים בעיקר את ההבנה.
- רמז: באיזה חלק של הבחינה הדיוק הוא חלק מהציון?
- שיטת פתרון:
  זוכרים את הכלל מהדרך: בחיבור הדיוק נספר.
  פוסלים a: יש מקום שבו זה נספר.
  פוסלים c: זה לא כלל מהדרך.
  התשובה: b.
- הערת מסיחים: a ו c בודקים אם הלומד זוכר את הכלל או מנחש.

## מפת איזומורפיות

| לפני/אחרי | יום | שלושה ימים | שבוע |
|---|---|---|---|
| `en08_ba_idea` | `en08_w1_idea` | `en08_w3_idea` | |
| `en08_ba_infer` | `en08_w1_infer` | | `en08_w7_infer` |
| `en08_ba_rules` | | `en08_w3_rules` | `en08_w7_rules` |

## בלוק נתונים לבדיקה

הבלוק הבא הוא אותו מאגר, לצורך בדיקת תקינות. הוא לא קובץ JSON בתיקייה, ואינו נטען כדרך.

```json
{
  "status": "planning",
  "date": "2026-12-08",
  "title": "Reserved self-assessment item pool for English road 08",
  "schema_note": "Markdown planning only. Not path JSON. Not loaded by the content loader.",
  "source_paths": {
    "path_english_bagrut5_08_exam": "adult/path_english_bagrut5_08_exam.json (main)"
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
      "id": "en08_ba_idea",
      "road": "path_english_bagrut5_08_exam",
      "road_title_he": "בחינה מלאה",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לבחור את הרעיון המרכזי של קטע לא מוכר שבו שינוי אחד עוזר לצד אחד ופוגע בצד אחר",
      "gap": "t_mix",
      "prompt_he": "קראו את הקטע. מה הרעיון המרכזי?",
      "body_content": "A small town closed its main street to cars on Fridays. Cafes put tables on the road, and their sales rose by a third. The bakery at the corner tells a different story. Its buyers used to stop the car, run in for bread and drive on. Now they park far away, and many of them go to the supermarket instead. The baker, Yossi, asked the town to open one lane until ten in the morning. The mayor said no, because the street is quiet for the first time in years.",
      "choices": [
        {
          "id": "a",
          "label": "Cafes sold a third more on Fridays.",
          "feedback": "זה פרט נכון מהקטע, אבל הוא רק צד אחד. הרעיון צריך לכסות גם את המאפייה."
        },
        {
          "id": "b",
          "label": "Closing the street helped the cafes but hurt the bakery."
        },
        {
          "id": "c",
          "label": "Cars should be banned from every town centre.",
          "feedback": "הקטע לא אומר את זה. זו דעה רחבה שלא כתובה בו."
        }
      ],
      "correct": "b",
      "feedback_ok": "Closing the street helped the cafes but hurt the bakery.",
      "feedback_try": "הקטע מראה שינוי אחד ושתי תוצאות: בתי הקפה מרוויחים, והמאפייה מאבדת קונים. הרעיון המרכזי מחזיק את שני הצדדים.",
      "hint": "מי מרוויח מהשינוי, ומי מפסיד?",
      "worked_method": "מוצאים את השינוי: closed its main street to cars.\nמוצאים מי מרוויח: Cafes, sales rose.\nמוצאים מי מפסיד: The bakery, buyers go to the supermarket.\nבוחרים משפט שמחזיק את שני הצדדים.\nהתשובה: b.",
      "distractor_notes": "a הוא פרט אמיתי שנראה כמו רעיון. c רחב מדי ולא כתוב בקטע. זה אותו מבנה של שאלת הרעיון בדרך, על קטע חדש."
    },
    {
      "id": "en08_ba_infer",
      "road": "path_english_bagrut5_08_exam",
      "road_title_he": "בחינה מלאה",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לבחור מסקנה שהקטע תומך בה, ולא מסקנה רחבה מדי או כזו שהקטע סותר",
      "gap": "t_read2",
      "prompt_he": "קראו שוב את הקטע. מה אפשר להסיק ממנו?",
      "body_content": "A small town closed its main street to cars on Fridays. Cafes put tables on the road, and their sales rose by a third. The bakery at the corner tells a different story. Its buyers used to stop the car, run in for bread and drive on. Now they park far away, and many of them go to the supermarket instead. The baker, Yossi, asked the town to open one lane until ten in the morning. The mayor said no, because the street is quiet for the first time in years.",
      "choices": [
        {
          "id": "a",
          "label": "Every shop on the street lost money on Fridays.",
          "feedback": "רחב מדי. בתי הקפה דווקא הרוויחו."
        },
        {
          "id": "b",
          "label": "The mayor wants the bakery to close.",
          "feedback": "הקטע לא תומך בזה. ראש העיר רוצה רחוב שקט, לא לסגור את המאפייה."
        },
        {
          "id": "c",
          "label": "Shops that live on quick stops lose out when cars cannot stop."
        }
      ],
      "correct": "c",
      "feedback_ok": "Shops that live on quick stops lose out when cars cannot stop.",
      "feedback_try": "הקונים של המאפייה עצרו לרגע עם הרכב. כשאי אפשר לעצור, הם הולכים למקום אחר. זו מסקנה שנשענת על הקטע.",
      "hint": "איזו מסקנה אפשר להצביע עליה במשפטים של הקטע?",
      "worked_method": "קוראים מה קרה למאפייה: buyers used to stop the car, now they park far away.\nשואלים: מה זה אומר על חנויות כאלה?\nפוסלים מסקנה עם every שהקטע סותר (a).\nפוסלים כוונה שלא כתובה (b).\nהתשובה: c.",
      "distractor_notes": "a היא הטעות של הכללה עם every, כמו בדרך. b מייחס לדמות כוונה שאין לה בסיס בקטע."
    },
    {
      "id": "en08_ba_rules",
      "road": "path_english_bagrut5_08_exam",
      "road_title_he": "בחינה מלאה",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לדעת איפה הדיוק נספר בבחינה ואיך בודקים את האורך מול הטווח",
      "gap": "t_write2",
      "prompt_he": "בתשובה לשאלת קריאה כתבתם את הרעיון הנכון, עם מילה אחת בכתיב שגוי. מה נכון לפי החוברת?",
      "body_content": "Reading answer: The cafes earned more, but the bakry lost buyers.",
      "choices": [
        {
          "id": "a",
          "label": "The answer keeps its reading points, because spelling alone does not take them away."
        },
        {
          "id": "b",
          "label": "The whole paper gets zero because of one spelling mistake.",
          "feedback": "לא. לפי מה שלמדנו בדרך, בקריאה כתיב לבדו לא מוריד."
        },
        {
          "id": "c",
          "label": "Spelling and grammar do not matter in the essay either.",
          "feedback": "לא. בחיבור הדיוק כן נספר."
        }
      ],
      "correct": "a",
      "feedback_ok": "The answer keeps its reading points, because spelling alone does not take them away.",
      "feedback_try": "בקריאה בודקים את ההבנה. כתיב לבדו לא מוריד את הנקודות. בחיבור, לעומת זאת, הדיוק נספר.",
      "hint": "באיזה חלק של הבחינה נמצאת התשובה הזו?",
      "worked_method": "שואלים: זו תשובת קריאה או חיבור? קריאה.\nבודקים את הרעיון: נכון.\nזוכרים את הכלל מהדרך: בקריאה כתיב לבדו לא מוריד.\nפוסלים את c: בחיבור הדיוק נספר.\nהתשובה: a.",
      "distractor_notes": "b מגזים בעונש. c מעביר את כלל הקריאה לחיבור, וזו הטעות שהדרך מזהירה ממנה."
    },
    {
      "id": "en08_w1_idea",
      "road": "path_english_bagrut5_08_exam",
      "road_title_he": "בחינה מלאה",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en08_ba_idea",
      "can_do": "לבחור את הרעיון המרכזי של קטע לא מוכר שבו שינוי אחד עוזר לצד אחד ופוגע בצד אחר",
      "gap": "t_mix",
      "prompt_he": "מה הרעיון המרכזי?",
      "body_content": "The library moved its books for young children to the top floor to make room for computers. Teenagers now fill the ground floor after school. Parents with small children have to carry pushchairs up two sets of stairs, and the lift is often out of order. The story hour lost half its families in a month.",
      "choices": [
        {
          "id": "a",
          "label": "The lift in the library is often broken.",
          "feedback": "זה פרט שמסביר את הבעיה, לא הרעיון כולו."
        },
        {
          "id": "b",
          "label": "Computers are bad for young children.",
          "feedback": "הקטע לא אומר את זה."
        },
        {
          "id": "c",
          "label": "The move helped teenagers and made life harder for families with small children."
        }
      ],
      "correct": "c",
      "feedback_ok": "The move helped teenagers and made life harder for families with small children.",
      "feedback_try": "שינוי אחד, שתי תוצאות: בני הנוער ממלאים את הקומה, והמשפחות עם ילדים קטנים מפסידות.",
      "hint": "מי מרוויח מההעברה, ומי מפסיד?",
      "worked_method": "השינוי: books moved to the top floor.\nמרוויחים: Teenagers.\nמפסידים: Parents with small children.\nהתשובה: c.",
      "distractor_notes": "אותו מבנה כמו פריט הלפני ואחרי: פרט אמיתי (a) ודעה רחבה שלא כתובה (b)."
    },
    {
      "id": "en08_w1_infer",
      "road": "path_english_bagrut5_08_exam",
      "road_title_he": "בחינה מלאה",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en08_ba_infer",
      "can_do": "לבחור מסקנה שהקטע תומך בה, ולא מסקנה רחבה מדי או כזו שהקטע סותר",
      "gap": "t_read2",
      "prompt_he": "מה אפשר להסיק מהקטע?",
      "body_content": "The swimming pool raised its price for adults and kept the price for children the same. Over the summer the number of children stayed the same. The number of adults fell by a quarter, and the kiosk near the pool sold fewer lunches.",
      "choices": [
        {
          "id": "a",
          "label": "Children stopped coming to the pool.",
          "feedback": "הקטע סותר את זה. מספר הילדים לא השתנה."
        },
        {
          "id": "b",
          "label": "Some adults stopped coming because of the new price."
        },
        {
          "id": "c",
          "label": "The kiosk will close next year.",
          "feedback": "רחוק מדי. הקטע רק אומר שהקיוסק מכר פחות."
        }
      ],
      "correct": "b",
      "feedback_ok": "Some adults stopped coming because of the new price.",
      "feedback_try": "רק המחיר למבוגרים עלה, ורק מספר המבוגרים ירד. זו מסקנה שנשענת על הקטע.",
      "hint": "מה השתנה, ולמי?",
      "worked_method": "המחיר עלה למבוגרים בלבד.\nמספר המבוגרים ירד ברבע.\nמספר הילדים לא השתנה.\nהתשובה: b.",
      "distractor_notes": "a סותר את הקטע. c הולך רחוק מדי, כמו מסקנה עם every בפריט הלפני ואחרי."
    },
    {
      "id": "en08_w3_idea",
      "road": "path_english_bagrut5_08_exam",
      "road_title_he": "בחינה מלאה",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en08_ba_idea",
      "can_do": "לבחור את הרעיון המרכזי של קטע לא מוכר שבו שינוי אחד עוזר לצד אחד ופוגע בצד אחר",
      "gap": "t_mix",
      "prompt_he": "מה הרעיון המרכזי?",
      "body_content": "A factory started a four-day week last spring. Workers say they sleep better and come in less tired. Orders, however, now wait an extra day, and two old customers moved to a rival. The manager wants to keep the short week and win the customers back.",
      "choices": [
        {
          "id": "a",
          "label": "The shorter week is good for the workers but costs the factory some customers."
        },
        {
          "id": "b",
          "label": "Two customers moved to a rival factory.",
          "feedback": "זה פרט אחד, לא הרעיון כולו."
        },
        {
          "id": "c",
          "label": "Every factory should work four days a week.",
          "feedback": "הקטע לא אומר את זה. זו דעה רחבה."
        }
      ],
      "correct": "a",
      "feedback_ok": "The shorter week is good for the workers but costs the factory some customers.",
      "feedback_try": "שינוי אחד, שתי תוצאות: העובדים נחים יותר, והמפעל מאבד לקוחות.",
      "hint": "מי מרוויח מהשבוע הקצר, ומי מפסיד?",
      "worked_method": "השינוי: a four-day week.\nמרוויחים: Workers sleep better.\nמפסידים: Orders wait, customers moved.\nהתשובה: a.",
      "distractor_notes": "b פרט אמיתי, c דעה רחבה. אותן שתי מלכודות כמו בפריט הלפני ואחרי."
    },
    {
      "id": "en08_w3_rules",
      "road": "path_english_bagrut5_08_exam",
      "road_title_he": "בחינה מלאה",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en08_ba_rules",
      "can_do": "לדעת איפה הדיוק נספר בבחינה ואיך בודקים את האורך מול הטווח",
      "gap": "t_write2",
      "prompt_he": "החיבור צריך להיות באורך 120 עד 140 מילים. מה נכון לגבי החיבור הזה?",
      "body_content": "Essay: 112 words. Range: 120 to 140 words.",
      "choices": [
        {
          "id": "a",
          "label": "It fits inside the range.",
          "feedback": "לא. 112 קטן מ 120."
        },
        {
          "id": "b",
          "label": "Length does not count at all.",
          "feedback": "לא. לפי הדרך, האורך הוא סעיף נפרד שנבדק."
        },
        {
          "id": "c",
          "label": "It is a little too short."
        }
      ],
      "correct": "c",
      "feedback_ok": "It is a little too short.",
      "feedback_try": "112 קטן מ 120, ולכן החיבור קצר מעט מהטווח. האורך נבדק כסעיף נפרד.",
      "hint": "השוו את המספר לשני קצוות הטווח.",
      "worked_method": "קצה תחתון: 120.\nקצה עליון: 140.\n112 קטן מ 120.\nהתשובה: c.",
      "distractor_notes": "a בודק קריאה מהירה של המספרים. b מתעלם מכך שהאורך הוא סעיף נפרד."
    },
    {
      "id": "en08_w7_infer",
      "road": "path_english_bagrut5_08_exam",
      "road_title_he": "בחינה מלאה",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en08_ba_infer",
      "can_do": "לבחור מסקנה שהקטע תומך בה, ולא מסקנה רחבה מדי או כזו שהקטע סותר",
      "gap": "t_read2",
      "prompt_he": "מה אפשר להסיק מהקטע?",
      "body_content": "Our building put a box for used batteries next to the lift. In the first month it filled up twice. The box in the shop across the street, which stands behind the counter, filled up once in half a year.",
      "choices": [
        {
          "id": "a",
          "label": "People use a box more when it is easy to reach."
        },
        {
          "id": "b",
          "label": "Nobody on the street uses batteries.",
          "feedback": "הקטע סותר את זה. גם הקופסה בחנות התמלאה."
        },
        {
          "id": "c",
          "label": "The shop will throw its box away.",
          "feedback": "רחוק מדי. זה לא כתוב ולא נובע מהקטע."
        }
      ],
      "correct": "a",
      "feedback_ok": "People use a box more when it is easy to reach.",
      "feedback_try": "הקופסה ליד המעלית התמלאה פעמיים בחודש, והקופסה מאחורי הדלפק פעם אחת בחצי שנה. המסקנה נשענת על ההבדל הזה.",
      "hint": "מה ההבדל בין שתי הקופסאות?",
      "worked_method": "קופסה אחת: next to the lift, filled twice in a month.\nקופסה שנייה: behind the counter, once in half a year.\nמה שונה? כמה קל להגיע אליה.\nהתשובה: a.",
      "distractor_notes": "b סותר את הקטע, c הולך רחוק מדי. אותן מלכודות כמו בפריט הלפני ואחרי."
    },
    {
      "id": "en08_w7_rules",
      "road": "path_english_bagrut5_08_exam",
      "road_title_he": "בחינה מלאה",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en08_ba_rules",
      "can_do": "לדעת איפה הדיוק נספר בבחינה ואיך בודקים את האורך מול הטווח",
      "gap": "t_write2",
      "prompt_he": "איפה טעות דקדוק, למשל he go במקום he goes, מורידה ניקוד?",
      "body_content": "Grammar mistake: he go instead of he goes.",
      "choices": [
        {
          "id": "a",
          "label": "Nowhere on the exam.",
          "feedback": "לא. בחיבור הדיוק נספר."
        },
        {
          "id": "b",
          "label": "In the essay, where accuracy is part of the score."
        },
        {
          "id": "c",
          "label": "Only when the answer is read out loud.",
          "feedback": "זה לא כלל שלמדנו בדרך."
        }
      ],
      "correct": "b",
      "feedback_ok": "In the essay, where accuracy is part of the score.",
      "feedback_try": "בחיבור הדיוק נספר, ולכן טעות דקדוק שם משנה. בקריאה בודקים בעיקר את ההבנה.",
      "hint": "באיזה חלק של הבחינה הדיוק הוא חלק מהציון?",
      "worked_method": "זוכרים את הכלל מהדרך: בחיבור הדיוק נספר.\nפוסלים a: יש מקום שבו זה נספר.\nפוסלים c: זה לא כלל מהדרך.\nהתשובה: b.",
      "distractor_notes": "a ו c בודקים אם הלומד זוכר את הכלל או מנחש."
    }
  ]
}
```
