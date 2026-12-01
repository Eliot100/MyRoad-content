# מאגרי פריטים שמורים: אנגלית 01 ו-02

**status: planning.** תאריך: 2026-12-02. מחכה לסקירה של אליוט.

מסמך תכנון בלבד. אין כאן JSON של דרך, ואין שינוי לקבצי `adult/path_english_bagrut5_01_zero.json` או `path_english_bagrut5_02_present.json`. המעמיס של הפלטפורמה קורא רק קבצי `*.json`, לכן הקובץ הזה לא נטען כדרך. לא למזג ל-main בלי אישור מפורש של אליוט, ובלי מיזוג אוטומטי.

הפריטים האלה שמורים למדידה לפי מסמך 12 בריפו הפלטפורמה (`docs/product/12-הערכה-עצמית-ושיטות-למידה-לפיילוט.md`): שלושה פריטי לפני ואחרי לכל דרך, ועוד שישה פריטים איזומורפיים לחימום שמירה (שניים אחרי יום, שניים אחרי שלושה ימים, ושניים אחרי שבוע). הם לא יופיעו בהסבר, בתרגול או בבדיקת הסיום.

ההוראות והמשוב בעברית. גוף השלב באנגלית. כל הפריטים מקוריים. אין העתקה משאלונים רשמיים, ואין ניסוח של משחק, רצף ימים, לוח או דמות.

## איך קוראים את המאגר

- כל פריט הוא בחירה מתוך שלוש, כמו התרגול בדרכים האלה.
- `can_do` ו-`gap` מצביעים על החלק בדרך שהפריט בודק. `gap` הוא מזהה הנושא הקיים ב-JSON (`t_letters`, `t_be`, וכן הלאה), לא מילה חדשה למסך.
- פריט חימום נושא `isomorphic_of` לפריט הלפני/אחרי שבודק את אותה משפחה של `can_do`, בניסוח חדש.
- לפני מימוש בפלטפורמה יידרש סימון פריט מדידה (או מאגר נפרד). לא ממציאים כאן שדה סכמה חדש ב-JSON.

## כיסוי ההבטחה

| דרך | הבטחה בדרך | שלושת פריטי הלפני/אחרי |
|---|---|---|
| 01 מאפס | אותיות, צלילים, ומשפט עם am, is, are | אות ראשונה; התאמת is/are לגוף; זיהוי משפט שלם |
| 02 הווה ויום יום | Present Simple, there is, ושאלות. קטע קצר בסוף | s לפועל ביחיד; There are לרבים; פתיחת שאלת Do/Does |

דרך 02 מבטיחה גם קטע קצר בסוף, וגם don't/doesn't ו-always/never. הם לא נכנסו לשלושת פריטי הלפני/אחרי, כדי לשמור על שלוש משימות קצרות ועל שני פריטי שמירה לכל `can_do` שנבחר. אפשר להוסיף מאגר משלים לקטע ולתדירות בריצה נפרדת.

בדיקת חפיפה נעשתה מול דרכים 00, 01 ו-02 ב-main: אין גזע (`body_content`) זהה, ואין משפט ממולא או אפשרות-משפט זהה לפריט הוראה, מבדק, או בדיקה קיימים. מילות הוראה כלליות כמו `Choose.` הותרו רק כשאפשרויות הבחירה עצמן חדשות.

## דרך 01, מאפס (`path_english_bagrut5_01_zero`)

הבטחה: אותיות, צלילים, ומשפט עם am, is, are. נפתחת כשהמבדק מראה שהפער מתחיל כאן, וגם למי שבוחר ללמוד מאפס.

### לפני ואחרי

### en01_ba_letters
- שימוש: לפני ואחרי.
- `can_do`: לזהות את האות הראשונה במילה
- פער / חלק: `t_letters`
- הוראה (עברית): מה האות הראשונה במילה?
- תוכן (אנגלית): `fin`
- אפשרויות:
  - `a` `f` **(נכונה)**
  - `b` `n`: n בסוף המילה, לא בהתחלה.
  - `c` `i`: i באמצע המילה.
- מפתח: `a`
- משוב הצלחה: f.
- משוב ניסיון: אומרים fin לאט: f, i, n. הצליל הראשון הוא f.
- רמז: אמרו את המילה לאט, והקשיבו רק לצליל הפותח.
- שיטת פתרון:
  אומרים את המילה לאט ושומעים את הצליל הראשון. ב-fin שומעים f, ואז i, ואז n.
  התשובה: f.
- הערת מסיחים: b הוא הצליל האחרון, c הוא התנועה האמצעית. שתיהן טעויות מיקום נפוצות בדרך הזו.

### en01_ba_be
- שימוש: לפני ואחרי.
- `can_do`: להתאים is לגוף יחיד אחרי שם של אדם
- פער / חלק: `t_be`
- הוראה (עברית): השלימו את המשפט.
- תוכן (אנגלית): `Omar ___ cold.`
- אפשרויות:
  - `a` `is` **(נכונה)**
  - `b` `am`: am הולך רק עם I, לא עם Omar.
  - `c` `are`: are הולך עם you, we או they, לא עם אדם אחד בשמו.
- מפתח: `a`
- משוב הצלחה: Omar is cold.
- משוב ניסיון: Omar הוא אדם אחד, כמו he. עם he או שם של אדם אחד אומרים is.
- רמז: Omar הוא אדם אחד. מה הולך עם he?
- שיטת פתרון:
  I עם am. he, she, it, או שם של אדם אחד, עם is. you, we, they עם are.
  Omar הוא אדם אחד, לכן is.
  התשובה: is.
- הערת מסיחים: am ו-are הם בני הזוג של is בדרך הזו, והטעות הנפוצה היא להצמיד am לשם פרטי.

### en01_ba_sentence
- שימוש: לפני ואחרי.
- `can_do`: לזהות משפט שלם עם are
- פער / חלק: `t_sent`
- הוראה (עברית): איזה משפט שלם ותקין?
- תוכן (אנגלית): `Choose.`
- אפשרויות:
  - `a` `We are on the hill.` **(נכונה)**
  - `b` `We on the hill.`: חסר הפועל. עם we הפועל הוא are.
  - `c` `we are on the hill.`: משפט נפתח באות גדולה ונגמר בנקודה. כאן החסר הוא האות הגדולה.
- מפתח: `a`
- משוב הצלחה: We are on the hill.
- משוב ניסיון: משפט שלם נפתח באות גדולה, יש בו מישהו ופועל, והוא נגמר בנקודה. עם we הפועל הוא are.
- רמז: חפשו אות גדולה, פועל, ונקודה בסוף.
- שיטת פתרון:
  משפט באנגלית נפתח באות גדולה ונגמר בנקודה, ויש בו מישהו ופועל.
  We on the hill חסר are. we are on the hill נפתח באות קטנה.
  התשובה: We are on the hill.
- הערת מסיחים: b חוזר על טעות 'חסר פועל' שנלמדת בדרך. c בודק אות גדולה בלי לשנות את המילים.

### חימום שמירה

סדר מומלץ בסשן: אחרי יום, שני הפריטים הראשונים; אחרי שלושה ימים, השניים הבאים; אחרי שבוע, השניים האחרונים. אם הסשן לוקח רק שתיים או שלוש שאלות חימום, לוקחים לפי הסדר מתוך המרווח שהגיע, ולא שומרים פריט שכבר הוצג כהוראה.

#### מרווח: יום אחד

### en01_w1_letters
- שימוש: חימום שמירה (מרווח: יום אחד). איזומורפי ל-`en01_ba_letters`.
- `can_do`: לזהות את האות הראשונה במילה
- פער / חלק: `t_letters`
- הוראה (עברית): באיזו אות מתחילה המילה?
- תוכן (אנגלית): `van`
- אפשרויות:
  - `a` `v` **(נכונה)**
  - `b` `n`: n בסוף המילה.
  - `c` `a`: a באמצע המילה.
- מפתח: `a`
- משוב הצלחה: v.
- משוב ניסיון: אומרים van לאט: v, a, n. הצליל הראשון הוא v.
- רמז: הקשיבו לצליל הפותח, לא לאות האחרונה.
- שיטת פתרון:
  אומרים van לאט. הצליל הראשון הוא v.
  התשובה: v.
- הערת מסיחים: אות אחרונה ואות אמצע, כמו בפריט הלפני/אחרי, על מילה חדשה.

### en01_w1_be
- שימוש: חימום שמירה (מרווח: יום אחד). איזומורפי ל-`en01_ba_be`.
- `can_do`: להתאים is לגוף יחיד אחרי דבר אחד
- פער / חלק: `t_be`
- הוראה (עברית): מה חסר במשפט?
- תוכן (אנגלית): `The pan ___ warm.`
- אפשרויות:
  - `a` `is` **(נכונה)**
  - `b` `am`: am הולך רק עם I. The pan הוא it.
  - `c` `are`: are הולך עם רבים, או עם you ו-we. כאן יש מחבת אחת.
- מפתח: `a`
- משוב הצלחה: The pan is warm.
- משוב ניסיון: The pan הוא דבר אחד, כמו it. עם it אומרים is.
- רמז: כמה מחבות יש במשפט, אחת או יותר?
- שיטת פתרון:
  The pan מחליפים ב-it. עם it אומרים is, לא am ולא are.
  התשובה: is.
- הערת מסיחים: אותו כלל של is ליחיד, עם נושא דומם ולא שם פרטי, כדי לא לשחזר את Omar is cold.

#### מרווח: שלושה ימים

### en01_w3_sentence
- שימוש: חימום שמירה (מרווח: שלושה ימים). איזומורפי ל-`en01_ba_sentence`.
- `can_do`: לזהות משפט שלם עם are
- פער / חלק: `t_sent`
- הוראה (עברית): מהו המשפט השלם?
- תוכן (אנגלית): `Choose.`
- אפשרויות:
  - `a` `They are at the gate.` **(נכונה)**
  - `b` `They at the gate.`: חסר הפועל are.
  - `c` `they are at the gate.`: חסרה אות גדולה בתחילת המשפט.
- מפתח: `a`
- משוב הצלחה: They are at the gate.
- משוב ניסיון: עם they אומרים are. המשפט נפתח באות גדולה ונגמר בנקודה.
- רמז: בדקו פועל, אות גדולה, ונקודה.
- שיטת פתרון:
  They צריך are. They at the gate חסר פועל. they are at the gate נפתח באות קטנה.
  התשובה: They are at the gate.
- הערת מסיחים: אותו מבנה טעויות כמו בפריט הלפני/אחרי, עם גוף they ומקום חדש.

### en01_w3_letters
- שימוש: חימום שמירה (מרווח: שלושה ימים). איזומורפי ל-`en01_ba_letters`.
- `can_do`: לזהות את האות הראשונה במילה
- פער / חלק: `t_letters`
- הוראה (עברית): מה האות שפותחת את המילה?
- תוכן (אנגלית): `jam`
- אפשרויות:
  - `a` `j` **(נכונה)**
  - `b` `m`: m בסוף המילה.
  - `c` `a`: a באמצע המילה.
- מפתח: `a`
- משוב הצלחה: j.
- משוב ניסיון: אומרים jam לאט: j, a, m. הצליל הראשון הוא j.
- רמז: אמרו jam לאט.
- שיטת פתרון:
  j-a-m. הצליל הראשון הוא j.
  התשובה: j.
- הערת מסיחים: מילה קצרה חדשה, אותה משימת צליל פותח.

#### מרווח: שבוע

### en01_w7_be
- שימוש: חימום שמירה (מרווח: שבוע). איזומורפי ל-`en01_ba_be`.
- `can_do`: להתאים are לגוף רבים שכולל I
- פער / חלק: `t_be`
- הוראה (עברית): השלימו את החסר.
- תוכן (אנגלית): `Noa and I ___ free.`
- אפשרויות:
  - `a` `are` **(נכונה)**
  - `b` `is`: is הולך עם אדם אחד. Noa and I הם we.
  - `c` `am`: am הולך רק עם I לבד. כאן יש Noa and I, כלומר we.
- מפתח: `a`
- משוב הצלחה: Noa and I are free.
- משוב ניסיון: Noa and I פירושו אנחנו, כלומר we. עם we אומרים are.
- רמז: החליפו את Noa and I במילה we. מה הולך עם we?
- שיטת פתרון:
  Noa and I = we. עם we אומרים are, לא is ולא am.
  התשובה: are.
- הערת מסיחים: בודק את אותו כלל גוף-פועל, הפעם על we, לא על is של יחיד, כדי שהשמירה לא תהיה העתק של אותו משפט.

### en01_w7_sentence
- שימוש: חימום שמירה (מרווח: שבוע). איזומורפי ל-`en01_ba_sentence`.
- `can_do`: לזהות משפט שלם עם is
- פער / חלק: `t_sent`
- הוראה (עברית): איזה משפט כתוב כמו שצריך?
- תוכן (אנגלית): `Choose.`
- אפשרויות:
  - `a` `The lid is wet.` **(נכונה)**
  - `b` `The lid wet.`: חסר הפועל is.
  - `c` `the lid is wet.`: המשפט נפתח באות קטנה.
- מפתח: `a`
- משוב הצלחה: The lid is wet.
- משוב ניסיון: The lid הוא דבר אחד, לכן is. צריך גם אות גדולה ונקודה.
- רמז: יש כאן דבר אחד. איזה פועל חסר, והאם האות הראשונה גדולה?
- שיטת פתרון:
  The lid = it, לכן is. בלי is זה לא משפט. בלי אות גדולה זה לא משפט תקין.
  התשובה: The lid is wet.
- הערת מסיחים: אותן שתי טעויות (חסר פועל, חסרה אות גדולה) על משפט is חדש, לא are.

## דרך 02, הווה ויום יום (`path_english_bagrut5_02_present`)

הבטחה: Present Simple, there is, ושאלות. קטע קצר בסוף.

### לפני ואחרי

### en02_ba_simple
- שימוש: לפני ואחרי.
- `can_do`: להוסיף s לפועל עם שם של אישה אחת
- פער / חלק: `t_simple`
- הוראה (עברית): השלימו את הפועל בהווה.
- תוכן (אנגלית): `Rina ___ a song.`
- אפשרויות:
  - `a` `sing`: Rina היא she. בהווה רגיל מוסיפים s לפועל.
  - `b` `sings` **(נכונה)**
  - `c` `singing`: singing צריך לפניו is. כאן מתארים הרגל, לכן sings.
- מפתח: `b`
- משוב הצלחה: Rina sings a song.
- משוב ניסיון: Rina היא אדם אחד, כמו she. בהווה רגיל מוסיפים s: sings.
- רמז: Rina היא she. מה קורה לפועל אחרי she?
- שיטת פתרון:
  אחרי he, she, it, או שם של אדם אחד, הפועל בהווה מקבל s.
  Rina = she, לכן sing הופך ל-sings.
  התשובה: sings.
- הערת מסיחים: הצורה הבסיסית וה-ing הן שתי הטעויות הקבועות בדרך, עם פועל ושם חדשים.

### en02_ba_there
- שימוש: לפני ואחרי.
- `can_do`: להגיד There are על כמה דברים
- פער / חלק: `t_there`
- הוראה (עברית): יש כאן כמה דברים. מה חסר?
- תוכן (אנגלית): `There ___ five pins on the mat.`
- אפשרויות:
  - `a` `are` **(נכונה)**
  - `b` `is`: is הולך עם דבר אחד. five pins הם רבים.
  - `c` `am`: am הולך רק עם I, לא עם There.
- מפתח: `a`
- משוב הצלחה: There are five pins.
- משוב ניסיון: five pins הם יותר מאחד, לכן There are.
- רמז: כמה סיכות יש, אחת או חמש?
- שיטת פתרון:
  There is לדבר אחד. There are לכמה דברים.
  five pins הם חמש סיכות, לכן are.
  התשובה: are.
- הערת מסיחים: הטעות הנפוצה בדרך היא There is לפני רבים. am נועד לשלול ערבוב עם am, is, are מדרך 01.

### en02_ba_question
- שימוש: לפני ואחרי.
- `can_do`: לשאול שאלה עם Does ועם שם של אדם אחד, והפועל בלי s
- פער / חלק: `t_q`
- הוראה (עברית): איך פותחים את השאלה?
- תוכן (אנגלית): `___ Noa help in the kitchen?`
- אפשרויות:
  - `a` `Does` **(נכונה)**
  - `b` `Do`: Do הולך עם I, you, we, they. Noa היא she, לכן Does.
  - `c` `Is`: Is לא פותח שאלת הרגל עם פועל רגיל כמו help. כאן צריך Does, והפועל נשאר בלי s.
- מפתח: `a`
- משוב הצלחה: Does Noa help in the kitchen?
- משוב ניסיון: Noa היא she. בשאלה בהווה שואלים Does, והפועל help נשאר בלי s.
- רמז: Noa היא אדם אחד. Do או Does?
- שיטת פתרון:
  עם he, she, it, או שם של אדם אחד, פותחים בשאלה ב-Does, והפועל בלי s.
  Noa = she, והפועל כבר help בלי s.
  התשובה: Does.
- הערת מסיחים: Do היא הטעות הרגילה עם she. Is בודק ערבוב עם שאלות מסוג be.

### חימום שמירה

#### מרווח: יום אחד

### en02_w1_simple
- שימוש: חימום שמירה (מרווח: יום אחד). איזומורפי ל-`en02_ba_simple`.
- `can_do`: להשאיר פועל בלי s עם רבים
- פער / חלק: `t_simple`
- הוראה (עברית): השלימו את הפועל בהווה.
- תוכן (אנגלית): `The boys ___ football.`
- אפשרויות:
  - `a` `play` **(נכונה)**
  - `b` `plays`: plays הולך עם אדם אחד. The boys הם they.
  - `c` `playing`: playing צריך לפניו are. כאן מתארים הרגל, לכן play.
- מפתח: `a`
- משוב הצלחה: The boys play football.
- משוב ניסיון: The boys הם רבים, כמו they. אחרי they הפועל בהווה נשאר בלי s.
- רמז: The boys הם יותר מאחד. מוסיפים s או לא?
- שיטת פתרון:
  אחרי I, you, we, they הפועל בהווה בלי s.
  The boys = they, לכן play.
  התשובה: play.
- הערת מסיחים: אותו כלל הווה, בכיוון ההפוך מהלפני/אחרי (רבים בלי s), עם פועל חדש.

### en02_w1_there
- שימוש: חימום שמירה (מרווח: יום אחד). איזומורפי ל-`en02_ba_there`.
- `can_do`: להגיד There is על דבר אחד
- פער / חלק: `t_there`
- הוראה (עברית): יש כאן דבר אחד. מה חסר?
- תוכן (אנגלית): `There ___ a bell on the wall.`
- אפשרויות:
  - `a` `is` **(נכונה)**
  - `b` `are`: are הולך עם רבים. a bell הוא פעמון אחד.
  - `c` `am`: am הולך רק עם I, לא עם There.
- מפתח: `a`
- משוב הצלחה: There is a bell.
- משוב ניסיון: a bell הוא דבר אחד, לכן There is.
- רמז: כמה פעמונים יש במשפט?
- שיטת פתרון:
  a bell = אחד, לכן There is, לא There are.
  התשובה: is.
- הערת מסיחים: אותו כלל, הפעם ביחיד, עם עצם ומקום חדשים.

#### מרווח: שלושה ימים

### en02_w3_question
- שימוש: חימום שמירה (מרווח: שלושה ימים). איזומורפי ל-`en02_ba_question`.
- `can_do`: לשאול שאלה עם Do ועם they, והפועל בלי s
- פער / חלק: `t_q`
- הוראה (עברית): איך פותחים את השאלה?
- תוכן (אנגלית): `___ they play near the river?`
- אפשרויות:
  - `a` `Do` **(נכונה)**
  - `b` `Does`: Does הולך עם he, she, it. they הולך עם Do.
  - `c` `Is`: Is לא פותח שאלת הרגל עם play. כאן צריך Do.
- מפתח: `a`
- משוב הצלחה: Do they play near the river?
- משוב ניסיון: עם they פותחים ב-Do, והפועל play נשאר בלי s.
- רמז: השאלה על they. Do או Does?
- שיטת פתרון:
  עם I, you, we, they פותחים ב-Do.
  הפועל כבר בלי s: play.
  התשובה: Do.
- הערת מסיחים: אותה מיומנות שאלה, עם they במקום שם יחיד, כדי לא לשכפל את Does Noa help.

### en02_w3_simple
- שימוש: חימום שמירה (מרווח: שלושה ימים). איזומורפי ל-`en02_ba_simple`.
- `can_do`: להוסיף s לפועל עם שם של גבר אחד
- פער / חלק: `t_simple`
- הוראה (עברית): השלימו את הפועל בהווה.
- תוכן (אנגלית): `Omar ___ a bike.`
- אפשרויות:
  - `a` `ride`: Omar הוא he. בהווה רגיל מוסיפים s: rides.
  - `b` `rides` **(נכונה)**
  - `c` `riding`: riding צריך לפניו is. כאן מתארים הרגל, לכן rides.
- מפתח: `b`
- משוב הצלחה: Omar rides a bike.
- משוב ניסיון: Omar הוא אדם אחד, כמו he. בהווה רגיל מוסיפים s: rides.
- רמז: Omar הוא he. מה קורה לפועל?
- שיטת פתרון:
  Omar = he, לכן הפועל מקבל s: rides.
  התשובה: rides.
- הערת מסיחים: אותו כלל s ליחיד כמו בפריט הלפני/אחרי, עם שם, פועל ומושא חדשים.

#### מרווח: שבוע

### en02_w7_there
- שימוש: חימום שמירה (מרווח: שבוע). איזומורפי ל-`en02_ba_there`.
- `can_do`: להגיד There are על כמה דברים
- פער / חלק: `t_there`
- הוראה (עברית): יש כאן כמה דברים. מה חסר?
- תוכן (אנגלית): `There ___ six plates on the shelf.`
- אפשרויות:
  - `a` `are` **(נכונה)**
  - `b` `is`: is הולך עם דבר אחד. six plates הם רבים.
  - `c` `am`: am הולך רק עם I, לא עם There.
- מפתח: `a`
- משוב הצלחה: There are six plates.
- משוב ניסיון: six plates הם יותר מאחד, לכן There are.
- רמז: כמה צלחות יש?
- שיטת פתרון:
  six plates הם רבים, לכן There are.
  התשובה: are.
- הערת מסיחים: אותו כלל רבים כמו הלפני/אחרי, עם מספר, עצם ומקום חדשים.

### en02_w7_question
- שימוש: חימום שמירה (מרווח: שבוע). איזומורפי ל-`en02_ba_question`.
- `can_do`: לשאול שאלה עם Does ועם she, והפועל בלי s
- פער / חלק: `t_q`
- הוראה (עברית): איך פותחים את השאלה?
- תוכן (אנגלית): `___ she sit near the window?`
- אפשרויות:
  - `a` `Does` **(נכונה)**
  - `b` `Do`: Do הולך עם I, you, we, they. עם she שואלים Does.
  - `c` `Are`: Are לא פותח שאלת הרגל עם sit. כאן צריך Does, והפועל נשאר בלי s.
- מפתח: `a`
- משוב הצלחה: Does she sit near the window?
- משוב ניסיון: עם she פותחים ב-Does, והפועל sit נשאר בלי s.
- רמז: השאלה על she. הפועל כבר בלי s.
- שיטת פתרון:
  she הולך עם Does. הפועל בשאלה נשאר בלי s: sit, לא sits.
  התשובה: Does.
- הערת מסיחים: חוזר על Does ליחיד אחרי כמה ימים, עם כינוי she ופועל חדש, לא עם השם Noa.

## מפת איזומורפיות

| דרך | לפני/אחרי | יום | שלושה ימים | שבוע |
|---|---|---|---|---|
| 01 | `en01_ba_letters` | `en01_w1_letters` | `en01_w3_letters` | |
| 01 | `en01_ba_be` | `en01_w1_be` | | `en01_w7_be` |
| 01 | `en01_ba_sentence` | | `en01_w3_sentence` | `en01_w7_sentence` |
| 02 | `en02_ba_simple` | `en02_w1_simple` | `en02_w3_simple` | |
| 02 | `en02_ba_there` | `en02_w1_there` | | `en02_w7_there` |
| 02 | `en02_ba_question` | | `en02_w3_question` | `en02_w7_question` |

כך כל מרווח בודק שני `can_do`ים שונים, וכל `can_do` של הלפני/אחרי מופיע פעמיים בשמירה, בניסוח חדש.

## בלוק נתונים לבדיקה

הבלוק הבא הוא אותו מאגר, לצורך בדיקת תקינות. הוא לא קובץ JSON בתיקייה, ואינו נטען כדרך.

```json
{
  "status": "planning",
  "date": "2026-12-02",
  "title": "Reserved self-assessment item pools for English roads 01 and 02",
  "schema_note": "Markdown planning only. Not path JSON. Not loaded by the content loader.",
  "source_paths": {
    "path_english_bagrut5_01_zero": "adult/path_english_bagrut5_01_zero.json (main)",
    "path_english_bagrut5_02_present": "adult/path_english_bagrut5_02_present.json (main)"
  },
  "counts": {
    "roads": 2,
    "before_after_per_road": 3,
    "warmup_per_road": 6,
    "warmup_per_interval": 2,
    "total_items": 18
  },
  "items": [
    {
      "id": "en01_ba_letters",
      "road": "path_english_bagrut5_01_zero",
      "road_title_he": "מאפס",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לזהות את האות הראשונה במילה",
      "gap": "t_letters",
      "prompt_he": "מה האות הראשונה במילה?",
      "body_content": "fin",
      "choices": [
        {
          "id": "a",
          "label": "f"
        },
        {
          "id": "b",
          "label": "n",
          "feedback": "n בסוף המילה, לא בהתחלה."
        },
        {
          "id": "c",
          "label": "i",
          "feedback": "i באמצע המילה."
        }
      ],
      "correct": "a",
      "feedback_ok": "f.",
      "feedback_try": "אומרים fin לאט: f, i, n. הצליל הראשון הוא f.",
      "hint": "אמרו את המילה לאט, והקשיבו רק לצליל הפותח.",
      "worked_method": "אומרים את המילה לאט ושומעים את הצליל הראשון. ב-fin שומעים f, ואז i, ואז n.\nהתשובה: f.",
      "distractor_notes": "b הוא הצליל האחרון, c הוא התנועה האמצעית. שתיהן טעויות מיקום נפוצות בדרך הזו."
    },
    {
      "id": "en01_ba_be",
      "road": "path_english_bagrut5_01_zero",
      "road_title_he": "מאפס",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "להתאים is לגוף יחיד אחרי שם של אדם",
      "gap": "t_be",
      "prompt_he": "השלימו את המשפט.",
      "body_content": "Omar ___ cold.",
      "choices": [
        {
          "id": "a",
          "label": "is"
        },
        {
          "id": "b",
          "label": "am",
          "feedback": "am הולך רק עם I, לא עם Omar."
        },
        {
          "id": "c",
          "label": "are",
          "feedback": "are הולך עם you, we או they, לא עם אדם אחד בשמו."
        }
      ],
      "correct": "a",
      "feedback_ok": "Omar is cold.",
      "feedback_try": "Omar הוא אדם אחד, כמו he. עם he או שם של אדם אחד אומרים is.",
      "hint": "Omar הוא אדם אחד. מה הולך עם he?",
      "worked_method": "I עם am. he, she, it, או שם של אדם אחד, עם is. you, we, they עם are.\nOmar הוא אדם אחד, לכן is.\nהתשובה: is.",
      "distractor_notes": "am ו-are הם בני הזוג של is בדרך הזו, והטעות הנפוצה היא להצמיד am לשם פרטי."
    },
    {
      "id": "en01_ba_sentence",
      "road": "path_english_bagrut5_01_zero",
      "road_title_he": "מאפס",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לזהות משפט שלם עם are",
      "gap": "t_sent",
      "prompt_he": "איזה משפט שלם ותקין?",
      "body_content": "Choose.",
      "choices": [
        {
          "id": "a",
          "label": "We are on the hill."
        },
        {
          "id": "b",
          "label": "We on the hill.",
          "feedback": "חסר הפועל. עם we הפועל הוא are."
        },
        {
          "id": "c",
          "label": "we are on the hill.",
          "feedback": "משפט נפתח באות גדולה ונגמר בנקודה. כאן החסר הוא האות הגדולה."
        }
      ],
      "correct": "a",
      "feedback_ok": "We are on the hill.",
      "feedback_try": "משפט שלם נפתח באות גדולה, יש בו מישהו ופועל, והוא נגמר בנקודה. עם we הפועל הוא are.",
      "hint": "חפשו אות גדולה, פועל, ונקודה בסוף.",
      "worked_method": "משפט באנגלית נפתח באות גדולה ונגמר בנקודה, ויש בו מישהו ופועל.\nWe on the hill חסר are. we are on the hill נפתח באות קטנה.\nהתשובה: We are on the hill.",
      "distractor_notes": "b חוזר על טעות 'חסר פועל' שנלמדת בדרך. c בודק אות גדולה בלי לשנות את המילים."
    },
    {
      "id": "en01_w1_letters",
      "road": "path_english_bagrut5_01_zero",
      "road_title_he": "מאפס",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en01_ba_letters",
      "can_do": "לזהות את האות הראשונה במילה",
      "gap": "t_letters",
      "prompt_he": "באיזו אות מתחילה המילה?",
      "body_content": "van",
      "choices": [
        {
          "id": "a",
          "label": "v"
        },
        {
          "id": "b",
          "label": "n",
          "feedback": "n בסוף המילה."
        },
        {
          "id": "c",
          "label": "a",
          "feedback": "a באמצע המילה."
        }
      ],
      "correct": "a",
      "feedback_ok": "v.",
      "feedback_try": "אומרים van לאט: v, a, n. הצליל הראשון הוא v.",
      "hint": "הקשיבו לצליל הפותח, לא לאות האחרונה.",
      "worked_method": "אומרים van לאט. הצליל הראשון הוא v.\nהתשובה: v.",
      "distractor_notes": "אות אחרונה ואות אמצע, כמו בפריט הלפני/אחרי, על מילה חדשה."
    },
    {
      "id": "en01_w1_be",
      "road": "path_english_bagrut5_01_zero",
      "road_title_he": "מאפס",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en01_ba_be",
      "can_do": "להתאים is לגוף יחיד אחרי דבר אחד",
      "gap": "t_be",
      "prompt_he": "מה חסר במשפט?",
      "body_content": "The pan ___ warm.",
      "choices": [
        {
          "id": "a",
          "label": "is"
        },
        {
          "id": "b",
          "label": "am",
          "feedback": "am הולך רק עם I. The pan הוא it."
        },
        {
          "id": "c",
          "label": "are",
          "feedback": "are הולך עם רבים, או עם you ו-we. כאן יש מחבת אחת."
        }
      ],
      "correct": "a",
      "feedback_ok": "The pan is warm.",
      "feedback_try": "The pan הוא דבר אחד, כמו it. עם it אומרים is.",
      "hint": "כמה מחבות יש במשפט, אחת או יותר?",
      "worked_method": "The pan מחליפים ב-it. עם it אומרים is, לא am ולא are.\nהתשובה: is.",
      "distractor_notes": "אותו כלל של is ליחיד, עם נושא דומם ולא שם פרטי, כדי לא לשחזר את Omar is cold."
    },
    {
      "id": "en01_w3_sentence",
      "road": "path_english_bagrut5_01_zero",
      "road_title_he": "מאפס",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en01_ba_sentence",
      "can_do": "לזהות משפט שלם עם are",
      "gap": "t_sent",
      "prompt_he": "מהו המשפט השלם?",
      "body_content": "Choose.",
      "choices": [
        {
          "id": "a",
          "label": "They are at the gate."
        },
        {
          "id": "b",
          "label": "They at the gate.",
          "feedback": "חסר הפועל are."
        },
        {
          "id": "c",
          "label": "they are at the gate.",
          "feedback": "חסרה אות גדולה בתחילת המשפט."
        }
      ],
      "correct": "a",
      "feedback_ok": "They are at the gate.",
      "feedback_try": "עם they אומרים are. המשפט נפתח באות גדולה ונגמר בנקודה.",
      "hint": "בדקו פועל, אות גדולה, ונקודה.",
      "worked_method": "They צריך are. They at the gate חסר פועל. they are at the gate נפתח באות קטנה.\nהתשובה: They are at the gate.",
      "distractor_notes": "אותו מבנה טעויות כמו בפריט הלפני/אחרי, עם גוף they ומקום חדש."
    },
    {
      "id": "en01_w3_letters",
      "road": "path_english_bagrut5_01_zero",
      "road_title_he": "מאפס",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en01_ba_letters",
      "can_do": "לזהות את האות הראשונה במילה",
      "gap": "t_letters",
      "prompt_he": "מה האות שפותחת את המילה?",
      "body_content": "jam",
      "choices": [
        {
          "id": "a",
          "label": "j"
        },
        {
          "id": "b",
          "label": "m",
          "feedback": "m בסוף המילה."
        },
        {
          "id": "c",
          "label": "a",
          "feedback": "a באמצע המילה."
        }
      ],
      "correct": "a",
      "feedback_ok": "j.",
      "feedback_try": "אומרים jam לאט: j, a, m. הצליל הראשון הוא j.",
      "hint": "אמרו jam לאט.",
      "worked_method": "j-a-m. הצליל הראשון הוא j.\nהתשובה: j.",
      "distractor_notes": "מילה קצרה חדשה, אותה משימת צליל פותח."
    },
    {
      "id": "en01_w7_be",
      "road": "path_english_bagrut5_01_zero",
      "road_title_he": "מאפס",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en01_ba_be",
      "can_do": "להתאים are לגוף רבים שכולל I",
      "gap": "t_be",
      "prompt_he": "השלימו את החסר.",
      "body_content": "Noa and I ___ free.",
      "choices": [
        {
          "id": "a",
          "label": "are"
        },
        {
          "id": "b",
          "label": "is",
          "feedback": "is הולך עם אדם אחד. Noa and I הם we."
        },
        {
          "id": "c",
          "label": "am",
          "feedback": "am הולך רק עם I לבד. כאן יש Noa and I, כלומר we."
        }
      ],
      "correct": "a",
      "feedback_ok": "Noa and I are free.",
      "feedback_try": "Noa and I פירושו אנחנו, כלומר we. עם we אומרים are.",
      "hint": "החליפו את Noa and I במילה we. מה הולך עם we?",
      "worked_method": "Noa and I = we. עם we אומרים are, לא is ולא am.\nהתשובה: are.",
      "distractor_notes": "בודק את אותו כלל גוף-פועל, הפעם על we, לא על is של יחיד, כדי שהשמירה לא תהיה העתק של אותו משפט."
    },
    {
      "id": "en01_w7_sentence",
      "road": "path_english_bagrut5_01_zero",
      "road_title_he": "מאפס",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en01_ba_sentence",
      "can_do": "לזהות משפט שלם עם is",
      "gap": "t_sent",
      "prompt_he": "איזה משפט כתוב כמו שצריך?",
      "body_content": "Choose.",
      "choices": [
        {
          "id": "a",
          "label": "The lid is wet."
        },
        {
          "id": "b",
          "label": "The lid wet.",
          "feedback": "חסר הפועל is."
        },
        {
          "id": "c",
          "label": "the lid is wet.",
          "feedback": "המשפט נפתח באות קטנה."
        }
      ],
      "correct": "a",
      "feedback_ok": "The lid is wet.",
      "feedback_try": "The lid הוא דבר אחד, לכן is. צריך גם אות גדולה ונקודה.",
      "hint": "יש כאן דבר אחד. איזה פועל חסר, והאם האות הראשונה גדולה?",
      "worked_method": "The lid = it, לכן is. בלי is זה לא משפט. בלי אות גדולה זה לא משפט תקין.\nהתשובה: The lid is wet.",
      "distractor_notes": "אותן שתי טעויות (חסר פועל, חסרה אות גדולה) על משפט is חדש, לא are."
    },
    {
      "id": "en02_ba_simple",
      "road": "path_english_bagrut5_02_present",
      "road_title_he": "הווה ויום יום",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "להוסיף s לפועל עם שם של אישה אחת",
      "gap": "t_simple",
      "prompt_he": "השלימו את הפועל בהווה.",
      "body_content": "Rina ___ a song.",
      "choices": [
        {
          "id": "a",
          "label": "sing",
          "feedback": "Rina היא she. בהווה רגיל מוסיפים s לפועל."
        },
        {
          "id": "b",
          "label": "sings"
        },
        {
          "id": "c",
          "label": "singing",
          "feedback": "singing צריך לפניו is. כאן מתארים הרגל, לכן sings."
        }
      ],
      "correct": "b",
      "feedback_ok": "Rina sings a song.",
      "feedback_try": "Rina היא אדם אחד, כמו she. בהווה רגיל מוסיפים s: sings.",
      "hint": "Rina היא she. מה קורה לפועל אחרי she?",
      "worked_method": "אחרי he, she, it, או שם של אדם אחד, הפועל בהווה מקבל s.\nRina = she, לכן sing הופך ל-sings.\nהתשובה: sings.",
      "distractor_notes": "הצורה הבסיסית וה-ing הן שתי הטעויות הקבועות בדרך, עם פועל ושם חדשים."
    },
    {
      "id": "en02_ba_there",
      "road": "path_english_bagrut5_02_present",
      "road_title_he": "הווה ויום יום",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "להגיד There are על כמה דברים",
      "gap": "t_there",
      "prompt_he": "יש כאן כמה דברים. מה חסר?",
      "body_content": "There ___ five pins on the mat.",
      "choices": [
        {
          "id": "a",
          "label": "are"
        },
        {
          "id": "b",
          "label": "is",
          "feedback": "is הולך עם דבר אחד. five pins הם רבים."
        },
        {
          "id": "c",
          "label": "am",
          "feedback": "am הולך רק עם I, לא עם There."
        }
      ],
      "correct": "a",
      "feedback_ok": "There are five pins.",
      "feedback_try": "five pins הם יותר מאחד, לכן There are.",
      "hint": "כמה סיכות יש, אחת או חמש?",
      "worked_method": "There is לדבר אחד. There are לכמה דברים.\nfive pins הם חמש סיכות, לכן are.\nהתשובה: are.",
      "distractor_notes": "הטעות הנפוצה בדרך היא There is לפני רבים. am נועד לשלול ערבוב עם am, is, are מדרך 01."
    },
    {
      "id": "en02_ba_question",
      "road": "path_english_bagrut5_02_present",
      "road_title_he": "הווה ויום יום",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "can_do": "לשאול שאלה עם Does ועם שם של אדם אחד, והפועל בלי s",
      "gap": "t_q",
      "prompt_he": "איך פותחים את השאלה?",
      "body_content": "___ Noa help in the kitchen?",
      "choices": [
        {
          "id": "a",
          "label": "Does"
        },
        {
          "id": "b",
          "label": "Do",
          "feedback": "Do הולך עם I, you, we, they. Noa היא she, לכן Does."
        },
        {
          "id": "c",
          "label": "Is",
          "feedback": "Is לא פותח שאלת הרגל עם פועל רגיל כמו help. כאן צריך Does, והפועל נשאר בלי s."
        }
      ],
      "correct": "a",
      "feedback_ok": "Does Noa help in the kitchen?",
      "feedback_try": "Noa היא she. בשאלה בהווה שואלים Does, והפועל help נשאר בלי s.",
      "hint": "Noa היא אדם אחד. Do או Does?",
      "worked_method": "עם he, she, it, או שם של אדם אחד, פותחים בשאלה ב-Does, והפועל בלי s.\nNoa = she, והפועל כבר help בלי s.\nהתשובה: Does.",
      "distractor_notes": "Do היא הטעות הרגילה עם she. Is בודק ערבוב עם שאלות מסוג be."
    },
    {
      "id": "en02_w1_simple",
      "road": "path_english_bagrut5_02_present",
      "road_title_he": "הווה ויום יום",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en02_ba_simple",
      "can_do": "להשאיר פועל בלי s עם רבים",
      "gap": "t_simple",
      "prompt_he": "השלימו את הפועל בהווה.",
      "body_content": "The boys ___ football.",
      "choices": [
        {
          "id": "a",
          "label": "play"
        },
        {
          "id": "b",
          "label": "plays",
          "feedback": "plays הולך עם אדם אחד. The boys הם they."
        },
        {
          "id": "c",
          "label": "playing",
          "feedback": "playing צריך לפניו are. כאן מתארים הרגל, לכן play."
        }
      ],
      "correct": "a",
      "feedback_ok": "The boys play football.",
      "feedback_try": "The boys הם רבים, כמו they. אחרי they הפועל בהווה נשאר בלי s.",
      "hint": "The boys הם יותר מאחד. מוסיפים s או לא?",
      "worked_method": "אחרי I, you, we, they הפועל בהווה בלי s.\nThe boys = they, לכן play.\nהתשובה: play.",
      "distractor_notes": "אותו כלל הווה, בכיוון ההפוך מהלפני/אחרי (רבים בלי s), עם פועל חדש."
    },
    {
      "id": "en02_w1_there",
      "road": "path_english_bagrut5_02_present",
      "road_title_he": "הווה ויום יום",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en02_ba_there",
      "can_do": "להגיד There is על דבר אחד",
      "gap": "t_there",
      "prompt_he": "יש כאן דבר אחד. מה חסר?",
      "body_content": "There ___ a bell on the wall.",
      "choices": [
        {
          "id": "a",
          "label": "is"
        },
        {
          "id": "b",
          "label": "are",
          "feedback": "are הולך עם רבים. a bell הוא פעמון אחד."
        },
        {
          "id": "c",
          "label": "am",
          "feedback": "am הולך רק עם I, לא עם There."
        }
      ],
      "correct": "a",
      "feedback_ok": "There is a bell.",
      "feedback_try": "a bell הוא דבר אחד, לכן There is.",
      "hint": "כמה פעמונים יש במשפט?",
      "worked_method": "a bell = אחד, לכן There is, לא There are.\nהתשובה: is.",
      "distractor_notes": "אותו כלל, הפעם ביחיד, עם עצם ומקום חדשים."
    },
    {
      "id": "en02_w3_question",
      "road": "path_english_bagrut5_02_present",
      "road_title_he": "הווה ויום יום",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en02_ba_question",
      "can_do": "לשאול שאלה עם Do ועם they, והפועל בלי s",
      "gap": "t_q",
      "prompt_he": "איך פותחים את השאלה?",
      "body_content": "___ they play near the river?",
      "choices": [
        {
          "id": "a",
          "label": "Do"
        },
        {
          "id": "b",
          "label": "Does",
          "feedback": "Does הולך עם he, she, it. they הולך עם Do."
        },
        {
          "id": "c",
          "label": "Is",
          "feedback": "Is לא פותח שאלת הרגל עם play. כאן צריך Do."
        }
      ],
      "correct": "a",
      "feedback_ok": "Do they play near the river?",
      "feedback_try": "עם they פותחים ב-Do, והפועל play נשאר בלי s.",
      "hint": "השאלה על they. Do או Does?",
      "worked_method": "עם I, you, we, they פותחים ב-Do.\nהפועל כבר בלי s: play.\nהתשובה: Do.",
      "distractor_notes": "אותה מיומנות שאלה, עם they במקום שם יחיד, כדי לא לשכפל את Does Noa help."
    },
    {
      "id": "en02_w3_simple",
      "road": "path_english_bagrut5_02_present",
      "road_title_he": "הווה ויום יום",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en02_ba_simple",
      "can_do": "להוסיף s לפועל עם שם של גבר אחד",
      "gap": "t_simple",
      "prompt_he": "השלימו את הפועל בהווה.",
      "body_content": "Omar ___ a bike.",
      "choices": [
        {
          "id": "a",
          "label": "ride",
          "feedback": "Omar הוא he. בהווה רגיל מוסיפים s: rides."
        },
        {
          "id": "b",
          "label": "rides"
        },
        {
          "id": "c",
          "label": "riding",
          "feedback": "riding צריך לפניו is. כאן מתארים הרגל, לכן rides."
        }
      ],
      "correct": "b",
      "feedback_ok": "Omar rides a bike.",
      "feedback_try": "Omar הוא אדם אחד, כמו he. בהווה רגיל מוסיפים s: rides.",
      "hint": "Omar הוא he. מה קורה לפועל?",
      "worked_method": "Omar = he, לכן הפועל מקבל s: rides.\nהתשובה: rides.",
      "distractor_notes": "אותו כלל s ליחיד כמו בפריט הלפני/אחרי, עם שם, פועל ומושא חדשים."
    },
    {
      "id": "en02_w7_there",
      "road": "path_english_bagrut5_02_present",
      "road_title_he": "הווה ויום יום",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en02_ba_there",
      "can_do": "להגיד There are על כמה דברים",
      "gap": "t_there",
      "prompt_he": "יש כאן כמה דברים. מה חסר?",
      "body_content": "There ___ six plates on the shelf.",
      "choices": [
        {
          "id": "a",
          "label": "are"
        },
        {
          "id": "b",
          "label": "is",
          "feedback": "is הולך עם דבר אחד. six plates הם רבים."
        },
        {
          "id": "c",
          "label": "am",
          "feedback": "am הולך רק עם I, לא עם There."
        }
      ],
      "correct": "a",
      "feedback_ok": "There are six plates.",
      "feedback_try": "six plates הם יותר מאחד, לכן There are.",
      "hint": "כמה צלחות יש?",
      "worked_method": "six plates הם רבים, לכן There are.\nהתשובה: are.",
      "distractor_notes": "אותו כלל רבים כמו הלפני/אחרי, עם מספר, עצם ומקום חדשים."
    },
    {
      "id": "en02_w7_question",
      "road": "path_english_bagrut5_02_present",
      "road_title_he": "הווה ויום יום",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en02_ba_question",
      "can_do": "לשאול שאלה עם Does ועם she, והפועל בלי s",
      "gap": "t_q",
      "prompt_he": "איך פותחים את השאלה?",
      "body_content": "___ she sit near the window?",
      "choices": [
        {
          "id": "a",
          "label": "Does"
        },
        {
          "id": "b",
          "label": "Do",
          "feedback": "Do הולך עם I, you, we, they. עם she שואלים Does."
        },
        {
          "id": "c",
          "label": "Are",
          "feedback": "Are לא פותח שאלת הרגל עם sit. כאן צריך Does, והפועל נשאר בלי s."
        }
      ],
      "correct": "a",
      "feedback_ok": "Does she sit near the window?",
      "feedback_try": "עם she פותחים ב-Does, והפועל sit נשאר בלי s.",
      "hint": "השאלה על she. הפועל כבר בלי s.",
      "worked_method": "she הולך עם Does. הפועל בשאלה נשאר בלי s: sit, לא sits.\nהתשובה: Does.",
      "distractor_notes": "חוזר על Does ליחיד אחרי כמה ימים, עם כינוי she ופועל חדש, לא עם השם Noa."
    }
  ]
}
```
