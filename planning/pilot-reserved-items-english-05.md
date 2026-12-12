# מאגר פריטים שמורים: אנגלית 05

**status: planning.** תאריך: 2026-12-05. מחכה לסקירה של אליוט.

מסמך תכנון בלבד, באותו מבנה של [pilot-reserved-items-english-04.md](./pilot-reserved-items-english-04.md). אין כאן JSON של דרך, ואין שינוי ל `adult/path_english_bagrut5_05_module_e.json`. המעמיס קורא רק קבצי `*.json`, לכן הקובץ לא נטען כדרך. לא למזג ל main בלי אישור מפורש של אליוט, ובלי מיזוג אוטומטי.

הפריטים שמורים למדידה לפי מסמך 12 בריפו הפלטפורמה: שלושה פריטי לפני ואחרי, ועוד שישה פריטים איזומורפיים לחימום שמירה (שניים אחרי יום, שניים אחרי שלושה ימים, ושניים אחרי שבוע). הם לא יופיעו בהסבר, בתרגול או בבדיקת הסיום. ההוראות והמשוב בעברית, גוף השלב באנגלית, וכל הפריטים והקטעים מקוריים.

## כיסוי ההבטחה

הבטחת הדרך: קטע לא מוכר, שאלות של רעיון, פרט, הסקה, מילה מהקשר, ומטרת הכותב.

| פריט לפני ואחרי | מה נבדק | נושא בדרך |
|---|---|---|
| `en05_ba_idea` | רעיון מרכזי שכולל את הצד השני אחרי But | `t_read` |
| `en05_ba_ref` | מילת ייחוס It, כשהשם הקרוב (the app) הוא לא התשובה | `t_ref` |
| `en05_ba_infer` | הסקה מכמה רמזים (אין למשה סמארטפון) | `t_infer` |

שלושת פריטי הלפני ואחרי נשענים על קטע חדש אחד (כרטיסי אוטובוס באפליקציה), כמו בשאלון E אמיתי שבו כמה שאלות על אותו קטע. הקטע שונה לגמרי מקטע השוק של הדרך, כדי שהמדידה לא תבדוק זיכרון של טקסט ההוראה. בחימום כל פריט נשען על קטע קצר משלו, כדי שהשמירה תיבדק על טקסט לא מוכר.

פרט (`t_detail`) ומילה מהקשר (`t_vocab`, `t_band`) לא נכנסו לשלושת הפריטים, כדי לשמור על שלוש משימות קצרות. נבחרו שלושת סוגי השאלות שבהם הטעות עקבית במיוחד: רעיון שמתעלם מהניגוד, ייחוס לשם הקרוב, ובחירה בפרט כתוב במקום הסקה. אם אליוט ירצה, אפשר להוסיף פריט רביעי למילה מהקשר בלי לשנות את המבנה.

בדיקת חפיפה נעשתה מול כל דרכי האנגלית 00 עד 08 ב main ומול המאגרים של 01 עד 04: אין משפט זהה בגוף השלב (`body_content`) או באפשרויות. מקום התשובה הנכונה מתחלף בין a, b ו c. בתרגול של הדרך עצמה התשובה הנכונה היא תמיד a, ולכן כאן חשוב במיוחד לגוון.

## דרך 05, שאלון E (`path_english_bagrut5_05_module_e`)

### לפני ואחרי

### en05_ba_idea
- שימוש: לפני ואחרי.
- `can_do`: לזהות את הרעיון המרכזי של קטע לא מוכר, כולל הצד השני שהכותב מציג
- פער / חלק: `t_read`
- הוראה (עברית): קראו את הקטע. מה הרעיון המרכזי שלו?
- תוכן (אנגלית): `Last year the city replaced paper bus tickets with a phone app. Riders no longer wait in line at the kiosk, and the buses leave on time. But not everyone owns a smartphone. Moshe, who is 72, now asks his grandson to buy his tickets every Sunday. The city reports that the app is popular. It does not say how many riders stopped taking the bus.`
- אפשרויות:
  - `a` `The app made the bus easier for many riders.`: זה נכון לחלק מהקטע, אבל הכותב מוסיף But ומראה גם מי נשאר מאחור.
  - `b` `A change that helps most riders can leave some riders behind.` **(נכונה)**
  - `c` `Moshe's grandson works for the city.`: הקטע לא אומר איפה הנכד עובד. הוא רק קונה כרטיסים.
- מפתח: `b`
- משוב הצלחה: A change that helps most riders can leave some riders behind.
- משוב ניסיון: הרעיון המרכזי כולל את שני הצדדים: האפליקציה עוזרת לרוב הנוסעים, אבל מי שאין לו סמארטפון נשאר מאחור. המילה But מסמנת את הצד השני.
- רמז: מה בא אחרי המילה But בקטע?
- שיטת פתרון:
  קוראים את המשפט הראשון: יש שינוי, אפליקציה במקום כרטיס.
  מחפשים מילת ניגוד: But not everyone owns a smartphone.
  המשפט האחרון מחזק את הצד השני: לא יודעים כמה נוסעים הפסיקו לנסוע.
  רעיון שמחבר את שני הצדדים: A change that helps most riders can leave some riders behind.
- הערת מסיחים: a הוא חצי אמת, הטעות הנפוצה כשקוראים רק את ההתחלה. c הוא פרט שלא כתוב בקטע.

### en05_ba_ref
- שימוש: לפני ואחרי.
- `can_do`: למצוא למה מתייחסת מילת ייחוס, גם כשהשם הקרוב אליה הוא לא התשובה
- פער / חלק: `t_ref`
- הוראה (עברית): למה מתייחסת המילה It במשפט האחרון?
- תוכן (אנגלית): `Last year the city replaced paper bus tickets with a phone app. Riders no longer wait in line at the kiosk, and the buses leave on time. But not everyone owns a smartphone. Moshe, who is 72, now asks his grandson to buy his tickets every Sunday. The city reports that the app is popular. It does not say how many riders stopped taking the bus.`
- אפשרויות:
  - `a` `the app`: האפליקציה לא מדווחת ולא אומרת. מי שמדווח במשפט הקודם הוא the city.
  - `b` `Moshe's grandson`: הנכד מופיע הרבה קודם, והוא לא מדווח על האפליקציה.
  - `c` `the city` **(נכונה)**
- מפתח: `c`
- משוב הצלחה: It does not say: the city does not say.
- משוב ניסיון: It מחליף את מי שעשה את הפעולה במשפט הקודם: The city reports. לכן It הוא the city, גם אם the app קרוב יותר.
- רמז: מי מדווח במשפט שלפני It?
- שיטת פתרון:
  מוצאים את It: It does not say how many riders stopped.
  שואלים מי יכול לומר משהו או לא לומר.
  במשפט הקודם: The city reports that the app is popular.
  מציבים: The city does not say. זה מתאים.
  התשובה: the city.
- הערת מסיחים: a הוא השם הקרוב ביותר ל It, המלכודת המרכזית. b בודק אם הלומד בוחר דמות אנושית מהקטע.

### en05_ba_infer
- שימוש: לפני ואחרי.
- `can_do`: להסיק מסקנה שלא כתובה במילים מכמה רמזים בקטע
- פער / חלק: `t_infer`
- הוראה (עברית): למה משה מבקש מהנכד שלו לקנות לו כרטיסים?
- תוכן (אנגלית): `Last year the city replaced paper bus tickets with a phone app. Riders no longer wait in line at the kiosk, and the buses leave on time. But not everyone owns a smartphone. Moshe, who is 72, now asks his grandson to buy his tickets every Sunday. The city reports that the app is popular. It does not say how many riders stopped taking the bus.`
- אפשרויות:
  - `a` `He probably does not have a smartphone.` **(נכונה)**
  - `b` `He likes to wait in line.`: אין יותר תור בקיוסק, והקטע לא אומר שמשה אוהב תורים.
  - `c` `His grandson drives the bus.`: הקטע לא אומר מה הנכד עושה.
- מפתח: `a`
- משוב הצלחה: He probably does not have a smartphone.
- משוב ניסיון: הקטע לא כותב שאין למשה סמארטפון, אבל יש רמזים: הכרטיסים עכשיו באפליקציה, not everyone owns a smartphone, ומיד אחר כך משה צריך עזרה.
- רמז: איזה משפט בא ממש לפני המשפט על משה?
- שיטת פתרון:
  מחפשים רמזים: הכרטיסים עברו לאפליקציה בטלפון.
  המשפט שלפני משה: not everyone owns a smartphone.
  משה בן 72 וצריך עזרה בקנייה.
  מחברים: כנראה אין לו סמארטפון.
  התשובה: He probably does not have a smartphone.
- הערת מסיחים: התשובה לא כתובה במילים, ולכן הפריט בודק הסקה ולא איתור פרט. b ו c הם פרטים שלא נתמכים בקטע.

### חימום שמירה

סדר מומלץ בסשן כמו ב 01 עד 04: אחרי יום, שני הפריטים הראשונים; אחרי שלושה ימים, השניים הבאים; אחרי שבוע, השניים האחרונים.

#### מרווח: יום אחד

### en05_w1_idea
- שימוש: חימום שמירה (מרווח: יום אחד). איזומורפי ל `en05_ba_idea`.
- `can_do`: לזהות את הרעיון המרכזי של קטע לא מוכר, כולל הצד השני שהכותב מציג
- פער / חלק: `t_read`
- הוראה (עברית): קראו את הקטע. מה הרעיון המרכזי?
- תוכן (אנגלית): `The new park has a large lawn, a playground and bright lights for the evening. Families fill it every weekend. Neighbors on the next street, however, complain that the lights shine into their bedrooms until midnight.`
- אפשרויות:
  - `a` `The park is popular, but it also causes a problem.` **(נכונה)**
  - `b` `The playground is too small.`: הקטע לא אומר דבר על גודל המגרש.
  - `c` `Families visit the park only at night.`: הקטע אומר שמשפחות באות בכל סוף שבוע, לא רק בלילה.
- מפתח: `a`
- משוב הצלחה: The park is popular, but it also causes a problem.
- משוב ניסיון: המילה however מסמנת את הצד השני: הפארק מלא, אבל האורות מפריעים לשכנים. הרעיון המרכזי כולל את שניהם.
- רמז: איזו מילה בקטע מסמנת ניגוד?
- שיטת פתרון:
  הצד הראשון: הפארק מלא בכל סוף שבוע.
  מילת הניגוד: however.
  הצד השני: האורות מפריעים לשכנים.
  התשובה: The park is popular, but it also causes a problem.
- הערת מסיחים: אותו מבנה כמו פריט הלפני ואחרי: שינוי טוב עם מחיר. b ו c הם פרטים שלא כתובים או שסותרים את הקטע.

### en05_w1_ref
- שימוש: חימום שמירה (מרווח: יום אחד). איזומורפי ל `en05_ba_ref`.
- `can_do`: למצוא למה מתייחסת מילת ייחוס, גם כשהשם הקרוב אליה הוא לא התשובה
- פער / חלק: `t_ref`
- הוראה (עברית): למה מתייחסת המילה it?
- תוכן (אנגלית): `Our neighbor gave my sister an old bicycle. She painted it blue and now rides it to work every day.`
- אפשרויות:
  - `a` `work`: work לא נצבע בכחול. במשפט הראשון מה שקיבלה האחות הוא bicycle.
  - `b` `the bicycle` **(נכונה)**
  - `c` `my sister`: האחות מופיעה כ She, ולא כ it.
- מפתח: `b`
- משוב הצלחה: She painted the bicycle blue.
- משוב ניסיון: it מחליף דבר שאפשר לצבוע ולרכוב עליו: the bicycle.
- רמז: על מה אפשר לרכוב?
- שיטת פתרון:
  מוצאים את it: She painted it blue.
  שואלים מה אפשר לצבוע ולרכוב עליו.
  במשפט הקודם: an old bicycle.
  מציבים: She painted the bicycle blue. זה מתאים.
  התשובה: the bicycle.
- הערת מסיחים: c בודק בלבול בין she ל it. a הוא שם עצם שבא אחרי it, ולא לפניו.

#### מרווח: שלושה ימים

### en05_w3_idea
- שימוש: חימום שמירה (מרווח: שלושה ימים). איזומורפי ל `en05_ba_idea`.
- `can_do`: לזהות את הרעיון המרכזי של קטע לא מוכר, כולל הצד השני שהכותב מציג
- פער / חלק: `t_read`
- הוראה (עברית): מה הרעיון המרכזי של הקטע?
- תוכן (אנגלית): `Online classes let students learn from home and save travel time. Many students like this. Teachers notice, though, that fewer students ask questions when their cameras are off.`
- אפשרויות:
  - `a` `Students should buy new cameras.`: הקטע לא ממליץ לקנות מצלמות.
  - `b` `Teachers do not like computers.`: הקטע לא אומר מה המורים חושבים על מחשבים.
  - `c` `Online classes save time, but students may ask fewer questions.` **(נכונה)**
- מפתח: `c`
- משוב הצלחה: Online classes save time, but students may ask fewer questions.
- משוב ניסיון: though מסמן את הצד השני: לימוד מהבית חוסך זמן, אבל פחות שאלות כשהמצלמה כבויה.
- רמז: מה בא אחרי המילה though?
- שיטת פתרון:
  הצד הראשון: לימוד מהבית חוסך זמן נסיעה.
  מילת הניגוד: though.
  הצד השני: פחות שאלות כשהמצלמה כבויה.
  התשובה: Online classes save time, but students may ask fewer questions.
- הערת מסיחים: מילת הניגוד כאן באמצע המשפט (though) ולא בהתחלה, כדי לבדוק את הכלל ולא הרגל לחפש But בתחילת משפט.

### en05_w3_infer
- שימוש: חימום שמירה (מרווח: שלושה ימים). איזומורפי ל `en05_ba_infer`.
- `can_do`: להסיק מסקנה שלא כתובה במילים מכמה רמזים בקטע
- פער / חלק: `t_infer`
- הוראה (עברית): למה אבי לא קנה את הטלפון?
- תוכן (אנגלית): `Avi held the new phone for a long time. He checked his bank app twice, then put the phone back on the shelf and walked out of the shop.`
- אפשרויות:
  - `a` `He did not have enough money.` **(נכונה)**
  - `b` `The shop was closed.`: אבי היה בתוך החנות והחזיר את הטלפון למדף.
  - `c` `He already owned this phone.`: הקטע אומר the new phone, ואין רמז שכבר יש לו אותו.
- מפתח: `a`
- משוב הצלחה: He did not have enough money.
- משוב ניסיון: הקטע לא כותב שחסר לו כסף, אבל יש רמזים: הוא בדק את אפליקציית הבנק פעמיים ואז החזיר את הטלפון.
- רמז: מה אבי בדק לפני שהחזיר את הטלפון?
- שיטת פתרון:
  מחפשים רמזים: checked his bank app twice.
  מיד אחר כך: put the phone back.
  מחברים: הוא בדק כמה כסף יש לו, וזה לא הספיק.
  התשובה: He did not have enough money.
- הערת מסיחים: b ו c סותרים פרט כתוב. רק a דורש לחבר שני רמזים, כמו בפריט הלפני ואחרי.

#### מרווח: שבוע

### en05_w7_ref
- שימוש: חימום שמירה (מרווח: שבוע). איזומורפי ל `en05_ba_ref`.
- `can_do`: למצוא למה מתייחסת מילת ייחוס, גם כשהשם הקרוב אליה הוא לא התשובה
- פער / חלק: `t_ref`
- הוראה (עברית): למה מתייחסת המילה It במשפט השני?
- תוכן (אנגלית): `The museum bought a painting from a small gallery in Haifa. It will hang the painting in its main hall next spring.`
- אפשרויות:
  - `a` `the painting`: the painting מופיע אחרי It באותו משפט. ציור לא יכול לתלות ציור.
  - `b` `the gallery`: הגלריה מכרה את הציור, ולכן היא לא תתלה אותו באולם שלה.
  - `c` `the museum` **(נכונה)**
- מפתח: `c`
- משוב הצלחה: The museum will hang the painting.
- משוב ניסיון: It מחליף את מי שקנה את הציור במשפט הקודם: The museum bought. לכן It הוא the museum, גם אם the gallery קרוב יותר.
- רמז: מי קנה את הציור?
- שיטת פתרון:
  מוצאים את It: It will hang the painting.
  שואלים מי יכול לתלות ציור באולם שלו.
  במשפט הקודם: The museum bought a painting.
  מציבים: The museum will hang the painting. זה מתאים.
  התשובה: the museum.
- הערת מסיחים: כמו בפריט הלפני ואחרי, השם הקרוב ביותר (gallery, Haifa) הוא לא התשובה, והנושא של המשפט הקודם הוא כן.

### en05_w7_infer
- שימוש: חימום שמירה (מרווח: שבוע). איזומורפי ל `en05_ba_infer`.
- `can_do`: להסיק מסקנה שלא כתובה במילים מכמה רמזים בקטע
- פער / חלק: `t_infer`
- הוראה (עברית): מה נועה כנראה תעשה עכשיו?
- תוכן (אנגלית): `Noa opened the fridge and saw only a lemon and some milk. She closed it, picked up her bag and her car keys, and wrote a short list on her phone.`
- אפשרויות:
  - `a` `She will cook a big dinner at home.`: במקרר יש רק לימון וקצת חלב, אין ממה לבשל ארוחה גדולה.
  - `b` `She will go shopping for food.` **(נכונה)**
  - `c` `She will clean the car.`: אין בקטע רמז לניקוי המכונית. המפתחות הם לנסיעה.
- מפתח: `b`
- משוב הצלחה: She will go shopping for food.
- משוב ניסיון: הקטע לא כותב shopping, אבל יש רמזים: מקרר כמעט ריק, תיק ומפתחות, ורשימה קצרה בטלפון.
- רמז: מה נועה כתבה בטלפון, ולמה?
- שיטת פתרון:
  מחפשים רמזים: only a lemon and some milk.
  אחר כך: bag, car keys, a short list.
  מחברים: היא נוסעת לקנות אוכל.
  התשובה: She will go shopping for food.
- הערת מסיחים: a סותר את הרמז של המקרר הריק. c נשען על מילה אחת (car) בלי שאר הרמזים.

## מפת איזומורפיות

| לפני/אחרי | יום | שלושה ימים | שבוע |
|---|---|---|---|
| `en05_ba_idea` | `en05_w1_idea` | `en05_w3_idea` | |
| `en05_ba_ref` | `en05_w1_ref` | | `en05_w7_ref` |
| `en05_ba_infer` | | `en05_w3_infer` | `en05_w7_infer` |

## בלוק נתונים לבדיקה

הבלוק הבא הוא אותו מאגר, לצורך בדיקת תקינות. הוא לא קובץ JSON בתיקייה, ואינו נטען כדרך.

```json
{
  "status": "planning",
  "date": "2026-12-05",
  "title": "Reserved self-assessment item pool for English road 05",
  "schema_note": "Markdown planning only. Not path JSON. Not loaded by the content loader.",
  "source_paths": {
    "path_english_bagrut5_05_module_e": "adult/path_english_bagrut5_05_module_e.json (main)"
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
      "id": "en05_ba_idea",
      "road": "path_english_bagrut5_05_module_e",
      "road_title_he": "שאלון E",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לזהות את הרעיון המרכזי של קטע לא מוכר, כולל הצד השני שהכותב מציג",
      "gap": "t_read",
      "prompt_he": "קראו את הקטע. מה הרעיון המרכזי שלו?",
      "body_content": "Last year the city replaced paper bus tickets with a phone app. Riders no longer wait in line at the kiosk, and the buses leave on time. But not everyone owns a smartphone. Moshe, who is 72, now asks his grandson to buy his tickets every Sunday. The city reports that the app is popular. It does not say how many riders stopped taking the bus.",
      "choices": [
        {
          "id": "a",
          "label": "The app made the bus easier for many riders.",
          "feedback": "זה נכון לחלק מהקטע, אבל הכותב מוסיף But ומראה גם מי נשאר מאחור."
        },
        {
          "id": "b",
          "label": "A change that helps most riders can leave some riders behind."
        },
        {
          "id": "c",
          "label": "Moshe's grandson works for the city.",
          "feedback": "הקטע לא אומר איפה הנכד עובד. הוא רק קונה כרטיסים."
        }
      ],
      "correct": "b",
      "feedback_ok": "A change that helps most riders can leave some riders behind.",
      "feedback_try": "הרעיון המרכזי כולל את שני הצדדים: האפליקציה עוזרת לרוב הנוסעים, אבל מי שאין לו סמארטפון נשאר מאחור. המילה But מסמנת את הצד השני.",
      "hint": "מה בא אחרי המילה But בקטע?",
      "worked_method": "קוראים את המשפט הראשון: יש שינוי, אפליקציה במקום כרטיס.\nמחפשים מילת ניגוד: But not everyone owns a smartphone.\nהמשפט האחרון מחזק את הצד השני: לא יודעים כמה נוסעים הפסיקו לנסוע.\nרעיון שמחבר את שני הצדדים: A change that helps most riders can leave some riders behind.",
      "distractor_notes": "a הוא חצי אמת, הטעות הנפוצה כשקוראים רק את ההתחלה. c הוא פרט שלא כתוב בקטע."
    },
    {
      "id": "en05_ba_ref",
      "road": "path_english_bagrut5_05_module_e",
      "road_title_he": "שאלון E",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "למצוא למה מתייחסת מילת ייחוס, גם כשהשם הקרוב אליה הוא לא התשובה",
      "gap": "t_ref",
      "prompt_he": "למה מתייחסת המילה It במשפט האחרון?",
      "body_content": "Last year the city replaced paper bus tickets with a phone app. Riders no longer wait in line at the kiosk, and the buses leave on time. But not everyone owns a smartphone. Moshe, who is 72, now asks his grandson to buy his tickets every Sunday. The city reports that the app is popular. It does not say how many riders stopped taking the bus.",
      "choices": [
        {
          "id": "a",
          "label": "the app",
          "feedback": "האפליקציה לא מדווחת ולא אומרת. מי שמדווח במשפט הקודם הוא the city."
        },
        {
          "id": "b",
          "label": "Moshe's grandson",
          "feedback": "הנכד מופיע הרבה קודם, והוא לא מדווח על האפליקציה."
        },
        {
          "id": "c",
          "label": "the city"
        }
      ],
      "correct": "c",
      "feedback_ok": "It does not say: the city does not say.",
      "feedback_try": "It מחליף את מי שעשה את הפעולה במשפט הקודם: The city reports. לכן It הוא the city, גם אם the app קרוב יותר.",
      "hint": "מי מדווח במשפט שלפני It?",
      "worked_method": "מוצאים את It: It does not say how many riders stopped.\nשואלים מי יכול לומר משהו או לא לומר.\nבמשפט הקודם: The city reports that the app is popular.\nמציבים: The city does not say. זה מתאים.\nהתשובה: the city.",
      "distractor_notes": "a הוא השם הקרוב ביותר ל It, המלכודת המרכזית. b בודק אם הלומד בוחר דמות אנושית מהקטע."
    },
    {
      "id": "en05_ba_infer",
      "road": "path_english_bagrut5_05_module_e",
      "road_title_he": "שאלון E",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "להסיק מסקנה שלא כתובה במילים מכמה רמזים בקטע",
      "gap": "t_infer",
      "prompt_he": "למה משה מבקש מהנכד שלו לקנות לו כרטיסים?",
      "body_content": "Last year the city replaced paper bus tickets with a phone app. Riders no longer wait in line at the kiosk, and the buses leave on time. But not everyone owns a smartphone. Moshe, who is 72, now asks his grandson to buy his tickets every Sunday. The city reports that the app is popular. It does not say how many riders stopped taking the bus.",
      "choices": [
        {
          "id": "a",
          "label": "He probably does not have a smartphone."
        },
        {
          "id": "b",
          "label": "He likes to wait in line.",
          "feedback": "אין יותר תור בקיוסק, והקטע לא אומר שמשה אוהב תורים."
        },
        {
          "id": "c",
          "label": "His grandson drives the bus.",
          "feedback": "הקטע לא אומר מה הנכד עושה."
        }
      ],
      "correct": "a",
      "feedback_ok": "He probably does not have a smartphone.",
      "feedback_try": "הקטע לא כותב שאין למשה סמארטפון, אבל יש רמזים: הכרטיסים עכשיו באפליקציה, not everyone owns a smartphone, ומיד אחר כך משה צריך עזרה.",
      "hint": "איזה משפט בא ממש לפני המשפט על משה?",
      "worked_method": "מחפשים רמזים: הכרטיסים עברו לאפליקציה בטלפון.\nהמשפט שלפני משה: not everyone owns a smartphone.\nמשה בן 72 וצריך עזרה בקנייה.\nמחברים: כנראה אין לו סמארטפון.\nהתשובה: He probably does not have a smartphone.",
      "distractor_notes": "התשובה לא כתובה במילים, ולכן הפריט בודק הסקה ולא איתור פרט. b ו c הם פרטים שלא נתמכים בקטע."
    },
    {
      "id": "en05_w1_idea",
      "road": "path_english_bagrut5_05_module_e",
      "road_title_he": "שאלון E",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en05_ba_idea",
      "can_do": "לזהות את הרעיון המרכזי של קטע לא מוכר, כולל הצד השני שהכותב מציג",
      "gap": "t_read",
      "prompt_he": "קראו את הקטע. מה הרעיון המרכזי?",
      "body_content": "The new park has a large lawn, a playground and bright lights for the evening. Families fill it every weekend. Neighbors on the next street, however, complain that the lights shine into their bedrooms until midnight.",
      "choices": [
        {
          "id": "a",
          "label": "The park is popular, but it also causes a problem."
        },
        {
          "id": "b",
          "label": "The playground is too small.",
          "feedback": "הקטע לא אומר דבר על גודל המגרש."
        },
        {
          "id": "c",
          "label": "Families visit the park only at night.",
          "feedback": "הקטע אומר שמשפחות באות בכל סוף שבוע, לא רק בלילה."
        }
      ],
      "correct": "a",
      "feedback_ok": "The park is popular, but it also causes a problem.",
      "feedback_try": "המילה however מסמנת את הצד השני: הפארק מלא, אבל האורות מפריעים לשכנים. הרעיון המרכזי כולל את שניהם.",
      "hint": "איזו מילה בקטע מסמנת ניגוד?",
      "worked_method": "הצד הראשון: הפארק מלא בכל סוף שבוע.\nמילת הניגוד: however.\nהצד השני: האורות מפריעים לשכנים.\nהתשובה: The park is popular, but it also causes a problem.",
      "distractor_notes": "אותו מבנה כמו פריט הלפני ואחרי: שינוי טוב עם מחיר. b ו c הם פרטים שלא כתובים או שסותרים את הקטע."
    },
    {
      "id": "en05_w1_ref",
      "road": "path_english_bagrut5_05_module_e",
      "road_title_he": "שאלון E",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en05_ba_ref",
      "can_do": "למצוא למה מתייחסת מילת ייחוס, גם כשהשם הקרוב אליה הוא לא התשובה",
      "gap": "t_ref",
      "prompt_he": "למה מתייחסת המילה it?",
      "body_content": "Our neighbor gave my sister an old bicycle. She painted it blue and now rides it to work every day.",
      "choices": [
        {
          "id": "a",
          "label": "work",
          "feedback": "work לא נצבע בכחול. במשפט הראשון מה שקיבלה האחות הוא bicycle."
        },
        {
          "id": "b",
          "label": "the bicycle"
        },
        {
          "id": "c",
          "label": "my sister",
          "feedback": "האחות מופיעה כ She, ולא כ it."
        }
      ],
      "correct": "b",
      "feedback_ok": "She painted the bicycle blue.",
      "feedback_try": "it מחליף דבר שאפשר לצבוע ולרכוב עליו: the bicycle.",
      "hint": "על מה אפשר לרכוב?",
      "worked_method": "מוצאים את it: She painted it blue.\nשואלים מה אפשר לצבוע ולרכוב עליו.\nבמשפט הקודם: an old bicycle.\nמציבים: She painted the bicycle blue. זה מתאים.\nהתשובה: the bicycle.",
      "distractor_notes": "c בודק בלבול בין she ל it. a הוא שם עצם שבא אחרי it, ולא לפניו."
    },
    {
      "id": "en05_w3_idea",
      "road": "path_english_bagrut5_05_module_e",
      "road_title_he": "שאלון E",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en05_ba_idea",
      "can_do": "לזהות את הרעיון המרכזי של קטע לא מוכר, כולל הצד השני שהכותב מציג",
      "gap": "t_read",
      "prompt_he": "מה הרעיון המרכזי של הקטע?",
      "body_content": "Online classes let students learn from home and save travel time. Many students like this. Teachers notice, though, that fewer students ask questions when their cameras are off.",
      "choices": [
        {
          "id": "a",
          "label": "Students should buy new cameras.",
          "feedback": "הקטע לא ממליץ לקנות מצלמות."
        },
        {
          "id": "b",
          "label": "Teachers do not like computers.",
          "feedback": "הקטע לא אומר מה המורים חושבים על מחשבים."
        },
        {
          "id": "c",
          "label": "Online classes save time, but students may ask fewer questions."
        }
      ],
      "correct": "c",
      "feedback_ok": "Online classes save time, but students may ask fewer questions.",
      "feedback_try": "though מסמן את הצד השני: לימוד מהבית חוסך זמן, אבל פחות שאלות כשהמצלמה כבויה.",
      "hint": "מה בא אחרי המילה though?",
      "worked_method": "הצד הראשון: לימוד מהבית חוסך זמן נסיעה.\nמילת הניגוד: though.\nהצד השני: פחות שאלות כשהמצלמה כבויה.\nהתשובה: Online classes save time, but students may ask fewer questions.",
      "distractor_notes": "מילת הניגוד כאן באמצע המשפט (though) ולא בהתחלה, כדי לבדוק את הכלל ולא הרגל לחפש But בתחילת משפט."
    },
    {
      "id": "en05_w3_infer",
      "road": "path_english_bagrut5_05_module_e",
      "road_title_he": "שאלון E",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en05_ba_infer",
      "can_do": "להסיק מסקנה שלא כתובה במילים מכמה רמזים בקטע",
      "gap": "t_infer",
      "prompt_he": "למה אבי לא קנה את הטלפון?",
      "body_content": "Avi held the new phone for a long time. He checked his bank app twice, then put the phone back on the shelf and walked out of the shop.",
      "choices": [
        {
          "id": "a",
          "label": "He did not have enough money."
        },
        {
          "id": "b",
          "label": "The shop was closed.",
          "feedback": "אבי היה בתוך החנות והחזיר את הטלפון למדף."
        },
        {
          "id": "c",
          "label": "He already owned this phone.",
          "feedback": "הקטע אומר the new phone, ואין רמז שכבר יש לו אותו."
        }
      ],
      "correct": "a",
      "feedback_ok": "He did not have enough money.",
      "feedback_try": "הקטע לא כותב שחסר לו כסף, אבל יש רמזים: הוא בדק את אפליקציית הבנק פעמיים ואז החזיר את הטלפון.",
      "hint": "מה אבי בדק לפני שהחזיר את הטלפון?",
      "worked_method": "מחפשים רמזים: checked his bank app twice.\nמיד אחר כך: put the phone back.\nמחברים: הוא בדק כמה כסף יש לו, וזה לא הספיק.\nהתשובה: He did not have enough money.",
      "distractor_notes": "b ו c סותרים פרט כתוב. רק a דורש לחבר שני רמזים, כמו בפריט הלפני ואחרי."
    },
    {
      "id": "en05_w7_ref",
      "road": "path_english_bagrut5_05_module_e",
      "road_title_he": "שאלון E",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en05_ba_ref",
      "can_do": "למצוא למה מתייחסת מילת ייחוס, גם כשהשם הקרוב אליה הוא לא התשובה",
      "gap": "t_ref",
      "prompt_he": "למה מתייחסת המילה It במשפט השני?",
      "body_content": "The museum bought a painting from a small gallery in Haifa. It will hang the painting in its main hall next spring.",
      "choices": [
        {
          "id": "a",
          "label": "the painting",
          "feedback": "the painting מופיע אחרי It באותו משפט. ציור לא יכול לתלות ציור."
        },
        {
          "id": "b",
          "label": "the gallery",
          "feedback": "הגלריה מכרה את הציור, ולכן היא לא תתלה אותו באולם שלה."
        },
        {
          "id": "c",
          "label": "the museum"
        }
      ],
      "correct": "c",
      "feedback_ok": "The museum will hang the painting.",
      "feedback_try": "It מחליף את מי שקנה את הציור במשפט הקודם: The museum bought. לכן It הוא the museum, גם אם the gallery קרוב יותר.",
      "hint": "מי קנה את הציור?",
      "worked_method": "מוצאים את It: It will hang the painting.\nשואלים מי יכול לתלות ציור באולם שלו.\nבמשפט הקודם: The museum bought a painting.\nמציבים: The museum will hang the painting. זה מתאים.\nהתשובה: the museum.",
      "distractor_notes": "כמו בפריט הלפני ואחרי, השם הקרוב ביותר (gallery, Haifa) הוא לא התשובה, והנושא של המשפט הקודם הוא כן."
    },
    {
      "id": "en05_w7_infer",
      "road": "path_english_bagrut5_05_module_e",
      "road_title_he": "שאלון E",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en05_ba_infer",
      "can_do": "להסיק מסקנה שלא כתובה במילים מכמה רמזים בקטע",
      "gap": "t_infer",
      "prompt_he": "מה נועה כנראה תעשה עכשיו?",
      "body_content": "Noa opened the fridge and saw only a lemon and some milk. She closed it, picked up her bag and her car keys, and wrote a short list on her phone.",
      "choices": [
        {
          "id": "a",
          "label": "She will cook a big dinner at home.",
          "feedback": "במקרר יש רק לימון וקצת חלב, אין ממה לבשל ארוחה גדולה."
        },
        {
          "id": "b",
          "label": "She will go shopping for food."
        },
        {
          "id": "c",
          "label": "She will clean the car.",
          "feedback": "אין בקטע רמז לניקוי המכונית. המפתחות הם לנסיעה."
        }
      ],
      "correct": "b",
      "feedback_ok": "She will go shopping for food.",
      "feedback_try": "הקטע לא כותב shopping, אבל יש רמזים: מקרר כמעט ריק, תיק ומפתחות, ורשימה קצרה בטלפון.",
      "hint": "מה נועה כתבה בטלפון, ולמה?",
      "worked_method": "מחפשים רמזים: only a lemon and some milk.\nאחר כך: bag, car keys, a short list.\nמחברים: היא נוסעת לקנות אוכל.\nהתשובה: She will go shopping for food.",
      "distractor_notes": "a סותר את הרמז של המקרר הריק. c נשען על מילה אחת (car) בלי שאר הרמזים."
    }
  ]
}
```
