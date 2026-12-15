# מאגר פריטים שמורים: אנגלית 07

**status: planning.** תאריך: 2026-12-07. מחכה לסקירה של אליוט.

מסמך תכנון בלבד, באותו מבנה של [pilot-reserved-items-english-06.md](./pilot-reserved-items-english-06.md). אין כאן JSON של דרך, ואין שינוי ל `adult/path_english_bagrut5_07_literature_oral.json`. המעמיס קורא רק קבצי `*.json`, לכן הקובץ לא נטען כדרך. לא למזג ל main בלי אישור מפורש של אליוט, ובלי מיזוג אוטומטי.

הפריטים שמורים למדידה לפי מסמך 12 בריפו הפלטפורמה: שלושה פריטי לפני ואחרי, ועוד שישה פריטים איזומורפיים לחימום שמירה (שניים אחרי יום, שניים אחרי שלושה ימים, ושניים אחרי שבוע). הם לא יופיעו בהסבר, בתרגול או בבדיקת הסיום. ההוראות והמשוב בעברית, גוף השלב באנגלית, וכל הסיפורים והשירים מקוריים.

## כיסוי ההבטחה

הבטחת הדרך: גשר לסיפור ולשיר שנכתבו כאן, חיבור קצר על הטקסט, ושלוש אמירות בעל פה.

| פריט לפני ואחרי | מה נבדק | נושא בדרך |
|---|---|---|
| `en07_ba_change` | מה משתנה בסוף סיפור קצר חדש (השכנה והכדור) | `t_story` |
| `en07_ba_image` | התמונה בשיר קצר חדש שבו חפץ עושה מעשה של אדם (הקומקום) | `t_poem`, `t_poem2` |
| `en07_ba_evidence` | סיבה לטענה מתוך הסיפור, מול עובדה כללית וניחוש על הכותב | `t_essay` |

הסיפור והשיר חדשים לגמרי ושונים מהסיפור והשיר של הדרך, כדי שהמדידה לא תבדוק זיכרון של טקסט ההוראה. בחימום יש שני סיפורים חדשים ושני שירים חדשים.

דיבור (`t_speak`, `t_turn`) לא נכנס למאגר: אין עדיין שדה אודיו בסכמה, ולכן כל הפריטים הם פריטי טקסט. אם יתווסף שדה אודיו, אפשר להוסיף פריט רביעי על אמירה בעל פה בלי לשנות את המבנה. גם הטון של שיר (`lit_t_poem_tone`) לא נכנס, כי התשובה עליו פחות חד משמעית בפריט בחירה.

בדיקת חפיפה נעשתה מול כל דרכי האנגלית 00 עד 08 ב main ומול המאגרים של 01 עד 06: אין משפט זהה בגוף השלב (`body_content`) או באפשרויות. מקום התשובה הנכונה מתחלף בין a, b ו c.

## דרך 07, ספרות ודיבור (`path_english_bagrut5_07_literature_oral`)

### לפני ואחרי

### en07_ba_change
- שימוש: לפני ואחרי.
- `can_do`: לזהות מה משתנה בסוף סיפור קצר לא מוכר
- פער / חלק: `t_story`
- הוראה (עברית): קראו את הסיפור. מה משתנה בסיפור?
- תוכן (אנגלית): `Every morning Mrs. Levi shouted at the boys who kicked their ball against her wall. One day the ball broke a pot of mint on her balcony. The boys came up the stairs to say sorry, and she gave each of them a cup of mint tea. Now the ball still hits the wall, but she only waves.`
- אפשרויות:
  - `a` `The boys stop playing ball.`: הכדור עדיין פוגע בקיר בסוף. מה שמשתנה הוא היחס של גברת לוי.
  - `b` `Mrs. Levi moves to a new flat.`: הסיפור לא אומר שהיא עוברת דירה.
  - `c` `Mrs. Levi stops shouting and becomes friendly with the boys.` **(נכונה)**
- מפתח: `c`
- משוב הצלחה: Mrs. Levi stops shouting and becomes friendly with the boys.
- משוב ניסיון: בהתחלה היא צועקת, ובסוף היא רק מנופפת. זה השינוי: היחס שלה לילדים.
- רמז: השוו את המשפט הראשון למשפט האחרון. מה שונה?
- שיטת פתרון:
  קוראים את המשפט הראשון: Mrs. Levi shouted at the boys.
  קוראים את המשפט האחרון: she only waves.
  שואלים: מי השתנה, ובמה?
  בודקים מה נשאר אותו דבר: the ball still hits the wall.
  התשובה: c.
- הערת מסיחים: a היא הטעות הנפוצה: לחשוב שהבעיה נפתרת כי המעשה נפסק, כשבעצם היחס השתנה. b לא כתוב בסיפור.

### en07_ba_image
- שימוש: לפני ואחרי.
- `can_do`: לזהות את התמונה בשיר קצר שבו חפץ עושה מעשה של אדם
- פער / חלק: `t_poem`
- הוראה (עברית): קראו את השיר. מה הקומקום עושה בשיר?
- תוכן (אנגלית): `The kettle waits all night on the cold stove.
At six it starts to sing before anyone is awake.
It calls the house down to the kitchen
and will not stop until someone listens.`
- אפשרויות:
  - `a` `It wakes the house like a person calling.` **(נכונה)**
  - `b` `It breaks because the stove is cold.`: השיר לא אומר שהקומקום נשבר.
  - `c` `It is a real singer on the radio.`: זו קריאה מילולית מדי. הקומקום לא זמר. השיר נותן לו מעשה של אדם.
- מפתח: `a`
- משוב הצלחה: It wakes the house like a person calling.
- משוב ניסיון: הקומקום שר, קורא לבית ולא מפסיק עד שמקשיבים לו. אלה מעשים של אדם, וזו התמונה: הוא מעיר את הבית.
- רמז: אילו פעלים של אדם יש בשיר?
- שיטת פתרון:
  מחפשים פעלים של אדם: waits, sing, calls, listens.
  שואלים: מה החפץ עושה בעזרתם?
  פוסלים קריאה מילולית (c) ופרט שלא כתוב (b).
  התמונה: הקומקום מעיר את הבית כמו אדם שקורא.
  התשובה: a.
- הערת מסיחים: c בודק אם הלומד לוקח את המילה sing כפשוטה. b הוא פרט שלא כתוב בשיר.

### en07_ba_evidence
- שימוש: לפני ואחרי.
- `can_do`: לבחור סיבה לטענה על טקסט מתוך מה שקורה בטקסט, ולא מעובדה כללית או מניחוש על הכותב
- פער / חלק: `t_essay`
- הוראה (עברית): קראו את הסיפור ואת הטענה. איזו סיבה הכי מתאימה לחיבור על הסיפור?
- תוכן (אנגלית): `Every morning Mrs. Levi shouted at the boys who kicked their ball against her wall. One day the ball broke a pot of mint on her balcony. The boys came up the stairs to say sorry, and she gave each of them a cup of mint tea. Now the ball still hits the wall, but she only waves. Claim: Mrs. Levi is kinder than she first seems.`
- אפשרויות:
  - `a` `Many older people enjoy drinking tea.`: זו עובדה כללית, לא משהו שקורה בסיפור.
  - `b` `The writer of the story probably has a balcony too.`: זה ניחוש על הכותב. בחיבור על טקסט הסיבה באה מהטקסט.
  - `c` `After the pot breaks, she gives the boys tea instead of shouting.` **(נכונה)**
- מפתח: `c`
- משוב הצלחה: After the pot breaks, she gives the boys tea instead of shouting.
- משוב ניסיון: הסיבה באה ממעשה בסיפור: היא נותנת לילדים תה. זה מראה שהיא טובה יותר ממה שנראה בהתחלה.
- רמז: איזו סיבה אפשר להצביע עליה בתוך הסיפור?
- שיטת פתרון:
  קוראים את הטענה: kinder than she first seems.
  מחפשים בסיפור מעשה שתומך בה.
  פוסלים עובדה כללית (a) וניחוש על הכותב (b).
  בוחרים מעשה מהסיפור: she gives the boys tea.
  התשובה: c.
- הערת מסיחים: a ו b הן שתי הטעויות שהדרך מזהירה מפניהן: עובדה מחוץ לטקסט, וביוגרפיה או ניחוש על הכותב.

### חימום שמירה

סדר מומלץ בסשן כמו ב 01 עד 06: אחרי יום, שני הפריטים הראשונים; אחרי שלושה ימים, השניים הבאים; אחרי שבוע, השניים האחרונים.

#### מרווח: יום אחד

### en07_w1_change
- שימוש: חימום שמירה (מרווח: יום אחד). איזומורפי ל `en07_ba_change`.
- `can_do`: לזהות מה משתנה בסוף סיפור קצר לא מוכר
- פער / חלק: `t_story`
- הוראה (עברית): מה משתנה בסיפור?
- תוכן (אנגלית): `Dan never lent his bike to anyone. When his sister's car broke down, he let her ride the bike to work for a week. On Friday he bought a second lock so she could keep using it.`
- אפשרויות:
  - `a` `Dan sells his bike.`: הסיפור לא אומר שדן מוכר את האופניים.
  - `b` `Dan starts to share what he once kept to himself.` **(נכונה)**
  - `c` `His sister buys a new car.`: הסיפור לא אומר שהיא קונה רכב.
- מפתח: `b`
- משוב הצלחה: Dan starts to share what he once kept to himself.
- משוב ניסיון: בהתחלה דן לא משאיל לאף אחד, ובסוף הוא קונה מנעול שני כדי שאחותו תמשיך לרכוב. זה השינוי.
- רמז: השוו את המשפט הראשון למשפט האחרון.
- שיטת פתרון:
  המשפט הראשון: Dan never lent his bike.
  המשפט האחרון: he bought a second lock so she could keep using it.
  מי השתנה? דן.
  התשובה: b.
- הערת מסיחים: אותו מבנה כמו פריט הלפני ואחרי: מצב בהתחלה, מעשה, ומצב אחר בסוף. a ו c לא כתובים.

### en07_w1_image
- שימוש: חימום שמירה (מרווח: יום אחד). איזומורפי ל `en07_ba_image`.
- `can_do`: לזהות את התמונה בשיר קצר שבו חפץ עושה מעשה של אדם
- פער / חלק: `t_poem`
- הוראה (עברית): מה הדלת עושה בשיר?
- תוכן (אנגלית): `The old door complains each time we leave.
It groans at the cold and sighs at the rain,
but it holds the warm air in for us
until we come home again.`
- אפשרויות:
  - `a` `It is broken and must be fixed.`: זו קריאה מילולית. השיר לא אומר שהדלת שבורה.
  - `b` `It talks to a neighbour.`: השיר לא מזכיר שכן.
  - `c` `It complains like a person but still protects the home.` **(נכונה)**
- מפתח: `c`
- משוב הצלחה: It complains like a person but still protects the home.
- משוב ניסיון: הדלת מתלוננת ונאנחת כמו אדם, אבל שומרת את החום בבית עד שחוזרים. זו התמונה.
- רמז: אילו פעלים של אדם יש בשיר, ומה הדלת עושה בכל זאת?
- שיטת פתרון:
  פעלים של אדם: complains, groans, sighs.
  ומה היא עושה בכל זאת: holds the warm air in.
  התמונה: מתלוננת אבל שומרת על הבית.
  התשובה: c.
- הערת מסיחים: a היא אותה טעות של קריאה מילולית כמו בפריט הלפני ואחרי.

#### מרווח: שלושה ימים

### en07_w3_evidence
- שימוש: חימום שמירה (מרווח: שלושה ימים). איזומורפי ל `en07_ba_evidence`.
- `can_do`: לבחור סיבה לטענה על טקסט מתוך מה שקורה בטקסט, ולא מעובדה כללית או מניחוש על הכותב
- פער / חלק: `t_essay`
- הוראה (עברית): איזו סיבה הכי מתאימה לחיבור על הסיפור?
- תוכן (אנגלית): `Dan never lent his bike to anyone. When his sister's car broke down, he let her ride the bike to work for a week. On Friday he bought a second lock so she could keep using it. Claim: Dan learns to trust his sister.`
- אפשרויות:
  - `a` `He buys a second lock so she can keep using the bike.` **(נכונה)**
  - `b` `Most sisters and brothers argue sometimes.`: זו עובדה כללית, לא מהסיפור.
  - `c` `The author may have a sister.`: זה ניחוש על הכותב, לא סיבה מהטקסט.
- מפתח: `a`
- משוב הצלחה: He buys a second lock so she can keep using the bike.
- משוב ניסיון: הסיבה היא מעשה בסיפור: המנעול השני מראה שדן סומך עליה.
- רמז: מה דן עושה בסיפור שתומך בטענה?
- שיטת פתרון:
  הטענה: Dan learns to trust his sister.
  מחפשים מעשה בסיפור: a second lock.
  פוסלים עובדה כללית (b) וניחוש על הכותב (c).
  התשובה: a.
- הערת מסיחים: אותם שני מסיחים כמו בפריט הלפני ואחרי, בסיפור חדש.

### en07_w3_change
- שימוש: חימום שמירה (מרווח: שלושה ימים). איזומורפי ל `en07_ba_change`.
- `can_do`: לזהות מה משתנה בסוף סיפור קצר לא מוכר
- פער / חלק: `t_story`
- הוראה (עברית): מה משתנה בסיפור?
- תוכן (אנגלית): `The new teacher spoke so softly that the class laughed at her on the first day. She did not raise her voice. By winter the room was so quiet when she spoke that you could hear the clock.`
- אפשרויות:
  - `a` `The teacher starts to shout.`: להפך: She did not raise her voice. המורה לא השתנתה.
  - `b` `The class stops laughing and listens to her.` **(נכונה)**
  - `c` `The clock stops working.`: השעון הוא פרט שמראה כמה שקט בכיתה. הוא לא השינוי.
- מפתח: `b`
- משוב הצלחה: The class stops laughing and listens to her.
- משוב ניסיון: ביום הראשון הכיתה צוחקת, ובחורף שקט כשהיא מדברת. מי שהשתנה הוא הכיתה, לא המורה.
- רמז: מי השתנה בסיפור: המורה או הכיתה?
- שיטת פתרון:
  התחלה: the class laughed at her.
  סוף: the room was so quiet when she spoke.
  המורה נשארה אותו דבר: She did not raise her voice.
  התשובה: b.
- הערת מסיחים: a בודק אם הלומד מניח שהדמות הראשית היא זו שמשתנה. c הוא פרט מהסוף שנראה כמו שינוי.

#### מרווח: שבוע

### en07_w7_image
- שימוש: חימום שמירה (מרווח: שבוע). איזומורפי ל `en07_ba_image`.
- `can_do`: לזהות את התמונה בשיר קצר שבו חפץ עושה מעשה של אדם
- פער / חלק: `t_poem`
- הוראה (עברית): מה הפנס עושה בשיר?
- תוכן (אנגלית): `The lamp on the corner keeps watch all night.
It counts the cars and the cats that pass,
and when the sun arrives at last
it closes its one tired eye.`
- אפשרויות:
  - `a` `It is a cat that sits on the corner.`: החתולים עוברים ליד הפנס. הפנס עצמו לא חתול.
  - `b` `It breaks when a car hits it.`: השיר לא אומר שרכב פוגע בו.
  - `c` `It keeps watch like a guard and goes to sleep in the morning.` **(נכונה)**
- מפתח: `c`
- משוב הצלחה: It keeps watch like a guard and goes to sleep in the morning.
- משוב ניסיון: הפנס שומר, סופר ועוצם עין עייפה כמו אדם. בבוקר הוא נכבה, כמו שומר שהולך לישון.
- רמז: מה הפנס עושה בלילה, ומה בבוקר?
- שיטת פתרון:
  פעלים של אדם: keeps watch, counts, closes its eye.
  בלילה: שומר. בבוקר: עוצם עין.
  התמונה: שומר לילה שהולך לישון.
  התשובה: c.
- הערת מסיחים: a בודק בלבול בין החפץ לפרטים שסביבו. b הוא פרט שלא כתוב.

### en07_w7_evidence
- שימוש: חימום שמירה (מרווח: שבוע). איזומורפי ל `en07_ba_evidence`.
- `can_do`: לבחור סיבה לטענה על טקסט מתוך מה שקורה בטקסט, ולא מעובדה כללית או מניחוש על הכותב
- פער / חלק: `t_essay`
- הוראה (עברית): איזו סיבה הכי מתאימה לחיבור על הסיפור?
- תוכן (אנגלית): `The new teacher spoke so softly that the class laughed at her on the first day. She did not raise her voice. By winter the room was so quiet when she spoke that you could hear the clock. Claim: The teacher is stronger than the class thinks.`
- אפשרויות:
  - `a` `Teachers in many schools earn too little.`: זו עובדה כללית, לא מהסיפור.
  - `b` `She does not raise her voice, and by winter the room is quiet when she speaks.` **(נכונה)**
  - `c` `The author probably worked as a teacher.`: זה ניחוש על הכותב.
- מפתח: `b`
- משוב הצלחה: She does not raise her voice, and by winter the room is quiet when she speaks.
- משוב ניסיון: הסיבה באה מהסיפור: היא לא מרימה את הקול ובכל זאת הכיתה מקשיבה. זה כוח.
- רמז: מה המורה עושה בסיפור שמראה כוח?
- שיטת פתרון:
  הטענה: stronger than the class thinks.
  מחפשים בסיפור: She did not raise her voice, the room was so quiet.
  פוסלים עובדה כללית (a) וניחוש על הכותב (c).
  התשובה: b.
- הערת מסיחים: אותם שני מסיחים כמו בפריט הלפני ואחרי.

## מפת איזומורפיות

| לפני/אחרי | יום | שלושה ימים | שבוע |
|---|---|---|---|
| `en07_ba_change` | `en07_w1_change` | `en07_w3_change` | |
| `en07_ba_image` | `en07_w1_image` | | `en07_w7_image` |
| `en07_ba_evidence` | | `en07_w3_evidence` | `en07_w7_evidence` |

## בלוק נתונים לבדיקה

הבלוק הבא הוא אותו מאגר, לצורך בדיקת תקינות. הוא לא קובץ JSON בתיקייה, ואינו נטען כדרך.

```json
{
  "status": "planning",
  "date": "2026-12-07",
  "title": "Reserved self-assessment item pool for English road 07",
  "schema_note": "Markdown planning only. Not path JSON. Not loaded by the content loader.",
  "source_paths": {
    "path_english_bagrut5_07_literature_oral": "adult/path_english_bagrut5_07_literature_oral.json (main)"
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
      "id": "en07_ba_change",
      "road": "path_english_bagrut5_07_literature_oral",
      "road_title_he": "ספרות ודיבור",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לזהות מה משתנה בסוף סיפור קצר לא מוכר",
      "gap": "t_story",
      "prompt_he": "קראו את הסיפור. מה משתנה בסיפור?",
      "body_content": "Every morning Mrs. Levi shouted at the boys who kicked their ball against her wall. One day the ball broke a pot of mint on her balcony. The boys came up the stairs to say sorry, and she gave each of them a cup of mint tea. Now the ball still hits the wall, but she only waves.",
      "choices": [
        {
          "id": "a",
          "label": "The boys stop playing ball.",
          "feedback": "הכדור עדיין פוגע בקיר בסוף. מה שמשתנה הוא היחס של גברת לוי."
        },
        {
          "id": "b",
          "label": "Mrs. Levi moves to a new flat.",
          "feedback": "הסיפור לא אומר שהיא עוברת דירה."
        },
        {
          "id": "c",
          "label": "Mrs. Levi stops shouting and becomes friendly with the boys."
        }
      ],
      "correct": "c",
      "feedback_ok": "Mrs. Levi stops shouting and becomes friendly with the boys.",
      "feedback_try": "בהתחלה היא צועקת, ובסוף היא רק מנופפת. זה השינוי: היחס שלה לילדים.",
      "hint": "השוו את המשפט הראשון למשפט האחרון. מה שונה?",
      "worked_method": "קוראים את המשפט הראשון: Mrs. Levi shouted at the boys.\nקוראים את המשפט האחרון: she only waves.\nשואלים: מי השתנה, ובמה?\nבודקים מה נשאר אותו דבר: the ball still hits the wall.\nהתשובה: c.",
      "distractor_notes": "a היא הטעות הנפוצה: לחשוב שהבעיה נפתרת כי המעשה נפסק, כשבעצם היחס השתנה. b לא כתוב בסיפור."
    },
    {
      "id": "en07_ba_image",
      "road": "path_english_bagrut5_07_literature_oral",
      "road_title_he": "ספרות ודיבור",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לזהות את התמונה בשיר קצר שבו חפץ עושה מעשה של אדם",
      "gap": "t_poem",
      "prompt_he": "קראו את השיר. מה הקומקום עושה בשיר?",
      "body_content": "The kettle waits all night on the cold stove.\nAt six it starts to sing before anyone is awake.\nIt calls the house down to the kitchen\nand will not stop until someone listens.",
      "choices": [
        {
          "id": "a",
          "label": "It wakes the house like a person calling."
        },
        {
          "id": "b",
          "label": "It breaks because the stove is cold.",
          "feedback": "השיר לא אומר שהקומקום נשבר."
        },
        {
          "id": "c",
          "label": "It is a real singer on the radio.",
          "feedback": "זו קריאה מילולית מדי. הקומקום לא זמר. השיר נותן לו מעשה של אדם."
        }
      ],
      "correct": "a",
      "feedback_ok": "It wakes the house like a person calling.",
      "feedback_try": "הקומקום שר, קורא לבית ולא מפסיק עד שמקשיבים לו. אלה מעשים של אדם, וזו התמונה: הוא מעיר את הבית.",
      "hint": "אילו פעלים של אדם יש בשיר?",
      "worked_method": "מחפשים פעלים של אדם: waits, sing, calls, listens.\nשואלים: מה החפץ עושה בעזרתם?\nפוסלים קריאה מילולית (c) ופרט שלא כתוב (b).\nהתמונה: הקומקום מעיר את הבית כמו אדם שקורא.\nהתשובה: a.",
      "distractor_notes": "c בודק אם הלומד לוקח את המילה sing כפשוטה. b הוא פרט שלא כתוב בשיר."
    },
    {
      "id": "en07_ba_evidence",
      "road": "path_english_bagrut5_07_literature_oral",
      "road_title_he": "ספרות ודיבור",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לבחור סיבה לטענה על טקסט מתוך מה שקורה בטקסט, ולא מעובדה כללית או מניחוש על הכותב",
      "gap": "t_essay",
      "prompt_he": "קראו את הסיפור ואת הטענה. איזו סיבה הכי מתאימה לחיבור על הסיפור?",
      "body_content": "Every morning Mrs. Levi shouted at the boys who kicked their ball against her wall. One day the ball broke a pot of mint on her balcony. The boys came up the stairs to say sorry, and she gave each of them a cup of mint tea. Now the ball still hits the wall, but she only waves. Claim: Mrs. Levi is kinder than she first seems.",
      "choices": [
        {
          "id": "a",
          "label": "Many older people enjoy drinking tea.",
          "feedback": "זו עובדה כללית, לא משהו שקורה בסיפור."
        },
        {
          "id": "b",
          "label": "The writer of the story probably has a balcony too.",
          "feedback": "זה ניחוש על הכותב. בחיבור על טקסט הסיבה באה מהטקסט."
        },
        {
          "id": "c",
          "label": "After the pot breaks, she gives the boys tea instead of shouting."
        }
      ],
      "correct": "c",
      "feedback_ok": "After the pot breaks, she gives the boys tea instead of shouting.",
      "feedback_try": "הסיבה באה ממעשה בסיפור: היא נותנת לילדים תה. זה מראה שהיא טובה יותר ממה שנראה בהתחלה.",
      "hint": "איזו סיבה אפשר להצביע עליה בתוך הסיפור?",
      "worked_method": "קוראים את הטענה: kinder than she first seems.\nמחפשים בסיפור מעשה שתומך בה.\nפוסלים עובדה כללית (a) וניחוש על הכותב (b).\nבוחרים מעשה מהסיפור: she gives the boys tea.\nהתשובה: c.",
      "distractor_notes": "a ו b הן שתי הטעויות שהדרך מזהירה מפניהן: עובדה מחוץ לטקסט, וביוגרפיה או ניחוש על הכותב."
    },
    {
      "id": "en07_w1_change",
      "road": "path_english_bagrut5_07_literature_oral",
      "road_title_he": "ספרות ודיבור",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en07_ba_change",
      "can_do": "לזהות מה משתנה בסוף סיפור קצר לא מוכר",
      "gap": "t_story",
      "prompt_he": "מה משתנה בסיפור?",
      "body_content": "Dan never lent his bike to anyone. When his sister's car broke down, he let her ride the bike to work for a week. On Friday he bought a second lock so she could keep using it.",
      "choices": [
        {
          "id": "a",
          "label": "Dan sells his bike.",
          "feedback": "הסיפור לא אומר שדן מוכר את האופניים."
        },
        {
          "id": "b",
          "label": "Dan starts to share what he once kept to himself."
        },
        {
          "id": "c",
          "label": "His sister buys a new car.",
          "feedback": "הסיפור לא אומר שהיא קונה רכב."
        }
      ],
      "correct": "b",
      "feedback_ok": "Dan starts to share what he once kept to himself.",
      "feedback_try": "בהתחלה דן לא משאיל לאף אחד, ובסוף הוא קונה מנעול שני כדי שאחותו תמשיך לרכוב. זה השינוי.",
      "hint": "השוו את המשפט הראשון למשפט האחרון.",
      "worked_method": "המשפט הראשון: Dan never lent his bike.\nהמשפט האחרון: he bought a second lock so she could keep using it.\nמי השתנה? דן.\nהתשובה: b.",
      "distractor_notes": "אותו מבנה כמו פריט הלפני ואחרי: מצב בהתחלה, מעשה, ומצב אחר בסוף. a ו c לא כתובים."
    },
    {
      "id": "en07_w1_image",
      "road": "path_english_bagrut5_07_literature_oral",
      "road_title_he": "ספרות ודיבור",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en07_ba_image",
      "can_do": "לזהות את התמונה בשיר קצר שבו חפץ עושה מעשה של אדם",
      "gap": "t_poem",
      "prompt_he": "מה הדלת עושה בשיר?",
      "body_content": "The old door complains each time we leave.\nIt groans at the cold and sighs at the rain,\nbut it holds the warm air in for us\nuntil we come home again.",
      "choices": [
        {
          "id": "a",
          "label": "It is broken and must be fixed.",
          "feedback": "זו קריאה מילולית. השיר לא אומר שהדלת שבורה."
        },
        {
          "id": "b",
          "label": "It talks to a neighbour.",
          "feedback": "השיר לא מזכיר שכן."
        },
        {
          "id": "c",
          "label": "It complains like a person but still protects the home."
        }
      ],
      "correct": "c",
      "feedback_ok": "It complains like a person but still protects the home.",
      "feedback_try": "הדלת מתלוננת ונאנחת כמו אדם, אבל שומרת את החום בבית עד שחוזרים. זו התמונה.",
      "hint": "אילו פעלים של אדם יש בשיר, ומה הדלת עושה בכל זאת?",
      "worked_method": "פעלים של אדם: complains, groans, sighs.\nומה היא עושה בכל זאת: holds the warm air in.\nהתמונה: מתלוננת אבל שומרת על הבית.\nהתשובה: c.",
      "distractor_notes": "a היא אותה טעות של קריאה מילולית כמו בפריט הלפני ואחרי."
    },
    {
      "id": "en07_w3_evidence",
      "road": "path_english_bagrut5_07_literature_oral",
      "road_title_he": "ספרות ודיבור",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en07_ba_evidence",
      "can_do": "לבחור סיבה לטענה על טקסט מתוך מה שקורה בטקסט, ולא מעובדה כללית או מניחוש על הכותב",
      "gap": "t_essay",
      "prompt_he": "איזו סיבה הכי מתאימה לחיבור על הסיפור?",
      "body_content": "Dan never lent his bike to anyone. When his sister's car broke down, he let her ride the bike to work for a week. On Friday he bought a second lock so she could keep using it. Claim: Dan learns to trust his sister.",
      "choices": [
        {
          "id": "a",
          "label": "He buys a second lock so she can keep using the bike."
        },
        {
          "id": "b",
          "label": "Most sisters and brothers argue sometimes.",
          "feedback": "זו עובדה כללית, לא מהסיפור."
        },
        {
          "id": "c",
          "label": "The author may have a sister.",
          "feedback": "זה ניחוש על הכותב, לא סיבה מהטקסט."
        }
      ],
      "correct": "a",
      "feedback_ok": "He buys a second lock so she can keep using the bike.",
      "feedback_try": "הסיבה היא מעשה בסיפור: המנעול השני מראה שדן סומך עליה.",
      "hint": "מה דן עושה בסיפור שתומך בטענה?",
      "worked_method": "הטענה: Dan learns to trust his sister.\nמחפשים מעשה בסיפור: a second lock.\nפוסלים עובדה כללית (b) וניחוש על הכותב (c).\nהתשובה: a.",
      "distractor_notes": "אותם שני מסיחים כמו בפריט הלפני ואחרי, בסיפור חדש."
    },
    {
      "id": "en07_w3_change",
      "road": "path_english_bagrut5_07_literature_oral",
      "road_title_he": "ספרות ודיבור",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en07_ba_change",
      "can_do": "לזהות מה משתנה בסוף סיפור קצר לא מוכר",
      "gap": "t_story",
      "prompt_he": "מה משתנה בסיפור?",
      "body_content": "The new teacher spoke so softly that the class laughed at her on the first day. She did not raise her voice. By winter the room was so quiet when she spoke that you could hear the clock.",
      "choices": [
        {
          "id": "a",
          "label": "The teacher starts to shout.",
          "feedback": "להפך: She did not raise her voice. המורה לא השתנתה."
        },
        {
          "id": "b",
          "label": "The class stops laughing and listens to her."
        },
        {
          "id": "c",
          "label": "The clock stops working.",
          "feedback": "השעון הוא פרט שמראה כמה שקט בכיתה. הוא לא השינוי."
        }
      ],
      "correct": "b",
      "feedback_ok": "The class stops laughing and listens to her.",
      "feedback_try": "ביום הראשון הכיתה צוחקת, ובחורף שקט כשהיא מדברת. מי שהשתנה הוא הכיתה, לא המורה.",
      "hint": "מי השתנה בסיפור: המורה או הכיתה?",
      "worked_method": "התחלה: the class laughed at her.\nסוף: the room was so quiet when she spoke.\nהמורה נשארה אותו דבר: She did not raise her voice.\nהתשובה: b.",
      "distractor_notes": "a בודק אם הלומד מניח שהדמות הראשית היא זו שמשתנה. c הוא פרט מהסוף שנראה כמו שינוי."
    },
    {
      "id": "en07_w7_image",
      "road": "path_english_bagrut5_07_literature_oral",
      "road_title_he": "ספרות ודיבור",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en07_ba_image",
      "can_do": "לזהות את התמונה בשיר קצר שבו חפץ עושה מעשה של אדם",
      "gap": "t_poem",
      "prompt_he": "מה הפנס עושה בשיר?",
      "body_content": "The lamp on the corner keeps watch all night.\nIt counts the cars and the cats that pass,\nand when the sun arrives at last\nit closes its one tired eye.",
      "choices": [
        {
          "id": "a",
          "label": "It is a cat that sits on the corner.",
          "feedback": "החתולים עוברים ליד הפנס. הפנס עצמו לא חתול."
        },
        {
          "id": "b",
          "label": "It breaks when a car hits it.",
          "feedback": "השיר לא אומר שרכב פוגע בו."
        },
        {
          "id": "c",
          "label": "It keeps watch like a guard and goes to sleep in the morning."
        }
      ],
      "correct": "c",
      "feedback_ok": "It keeps watch like a guard and goes to sleep in the morning.",
      "feedback_try": "הפנס שומר, סופר ועוצם עין עייפה כמו אדם. בבוקר הוא נכבה, כמו שומר שהולך לישון.",
      "hint": "מה הפנס עושה בלילה, ומה בבוקר?",
      "worked_method": "פעלים של אדם: keeps watch, counts, closes its eye.\nבלילה: שומר. בבוקר: עוצם עין.\nהתמונה: שומר לילה שהולך לישון.\nהתשובה: c.",
      "distractor_notes": "a בודק בלבול בין החפץ לפרטים שסביבו. b הוא פרט שלא כתוב."
    },
    {
      "id": "en07_w7_evidence",
      "road": "path_english_bagrut5_07_literature_oral",
      "road_title_he": "ספרות ודיבור",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en07_ba_evidence",
      "can_do": "לבחור סיבה לטענה על טקסט מתוך מה שקורה בטקסט, ולא מעובדה כללית או מניחוש על הכותב",
      "gap": "t_essay",
      "prompt_he": "איזו סיבה הכי מתאימה לחיבור על הסיפור?",
      "body_content": "The new teacher spoke so softly that the class laughed at her on the first day. She did not raise her voice. By winter the room was so quiet when she spoke that you could hear the clock. Claim: The teacher is stronger than the class thinks.",
      "choices": [
        {
          "id": "a",
          "label": "Teachers in many schools earn too little.",
          "feedback": "זו עובדה כללית, לא מהסיפור."
        },
        {
          "id": "b",
          "label": "She does not raise her voice, and by winter the room is quiet when she speaks."
        },
        {
          "id": "c",
          "label": "The author probably worked as a teacher.",
          "feedback": "זה ניחוש על הכותב."
        }
      ],
      "correct": "b",
      "feedback_ok": "She does not raise her voice, and by winter the room is quiet when she speaks.",
      "feedback_try": "הסיבה באה מהסיפור: היא לא מרימה את הקול ובכל זאת הכיתה מקשיבה. זה כוח.",
      "hint": "מה המורה עושה בסיפור שמראה כוח?",
      "worked_method": "הטענה: stronger than the class thinks.\nמחפשים בסיפור: She did not raise her voice, the room was so quiet.\nפוסלים עובדה כללית (a) וניחוש על הכותב (c).\nהתשובה: b.",
      "distractor_notes": "אותם שני מסיחים כמו בפריט הלפני ואחרי."
    }
  ]
}
```
