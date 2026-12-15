# סיכום מאגרי הפריטים השמורים: אנגלית 01 עד 08

**status: planning.** תאריך: 2026-12-08. מחכה לסקירה של אליוט.

מסמך סיכום בלבד. הוא לא מוסיף פריטים ולא משנה מאגר קיים. אין כאן JSON של דרך, ואין שינוי לקבצי `adult/*.json`. המעמיס קורא רק קבצי `*.json`, לכן הקובץ הזה לא נטען כדרך. לא למזג ל main בלי אישור מפורש של אליוט, ובלי מיזוג אוטומטי.

מסמך 12 בריפו הפלטפורמה (`docs/product/12-הערכה-עצמית-ושיטות-למידה-לפיילוט.md`, טיוטת PR #260 ב MyRoad) עדיין **לא אושר**. הסיכום הזה מסודר כך שאפשר יהיה לממש ממנו את מנגנון הלפני/אחרי והחימום כשיגיע אישור, אבל הוא לא מימוש ולא החלטה.

## מה יש כאן

שמונה דרכי הוראה באנגלית 5 יחידות. לכל דרך תשעה פריטים שמורים: שלושה פריטי לפני ואחרי, ושני פריטי חימום איזומורפיים לכל אחד מהם, במרווחים של יום, שלושה ימים ושבוע. סך הכול 72 פריטים.

| דרך | מזהה דרך | קובץ המאגר | לפני ואחרי | חימום | חלקים (gap) שנבדקים |
|---|---|---|---|---|---|
| מאפס | `path_english_bagrut5_01_zero` | [pilot-reserved-items-english-01-02.md](./pilot-reserved-items-english-01-02.md) | 3 | 6 | `t_letters`, `t_be`, `t_sent` |
| הווה ויום יום | `path_english_bagrut5_02_present` | [pilot-reserved-items-english-01-02.md](./pilot-reserved-items-english-01-02.md) | 3 | 6 | `t_simple`, `t_there`, `t_q` |
| זמן וסיפור | `path_english_bagrut5_03_time` | [pilot-reserved-items-english-03.md](./pilot-reserved-items-english-03.md) | 3 | 6 | `t_irreg`, `t_fut`, `t_story` |
| דיוק | `path_english_bagrut5_04_accuracy` | [pilot-reserved-items-english-04.md](./pilot-reserved-items-english-04.md) | 3 | 6 | `t_perf`, `t_if`, `t_for` |
| שאלון E | `path_english_bagrut5_05_module_e` | [pilot-reserved-items-english-05.md](./pilot-reserved-items-english-05.md) | 3 | 6 | `t_read`, `t_ref`, `t_infer` |
| שאלון G | `path_english_bagrut5_06_module_g` | [pilot-reserved-items-english-06.md](./pilot-reserved-items-english-06.md) | 3 | 6 | `t_read`, `t_body`, `t_close` |
| ספרות ודיבור | `path_english_bagrut5_07_literature_oral` | [pilot-reserved-items-english-07.md](./pilot-reserved-items-english-07.md) | 3 | 6 | `t_story`, `t_poem`, `t_essay` |
| בחינה מלאה | `path_english_bagrut5_08_exam` | [pilot-reserved-items-english-08.md](./pilot-reserved-items-english-08.md) | 3 | 6 | `t_mix`, `t_read2`, `t_write2` |

## שדות שכל פריט נושא

| שדה | מובן | שימוש במימוש |
|---|---|---|
| `id` | מזהה יציב של הפריט, למשל `en05_ba_idea` | מפתח לרישום אירוע מדידה. לא מוצג ללומד |
| `road` | מזהה הדרך בקבצי `adult/` | קישור לדרך בשרשרת ובנתיב |
| `use` | `before_after` או `warmup` | קובע מתי הפריט מוצג: לפני ואחרי הדרך, או בחימום הסשן |
| `interval_days` | 1, 3 או 7 לפריט חימום; ריק לפריט לפני ואחרי | מרווח מאז סגירת הדרך או החלק |
| `isomorphic_of` | מזהה פריט הלפני/אחרי שאותה משפחת `can_do` נבדקת בו | מאפשר להשוות שמירה מול לפני/אחרי על אותו `can_do` |
| `can_do` | מה הלומד יכול לעשות אחרי הפריט | תווית ל"מיומנות שנשלטה" ולרשימת מה נשאר פתוח |
| `gap` | מזהה נושא קיים בדרך (`topics[].id`) | מסמן איזה חלק לחזור אליו כשיש כשל |
| `prompt_he`, `body_content` | הוראה בעברית וגוף באנגלית | הצגה |
| `choices`, `correct` | שלוש אפשרויות ומזהה התשובה הנכונה | בדיקה |
| `feedback_ok`, `feedback_try`, `hint`, `worked_method` | משוב, רמז ושיטת פתרון בעברית | פתרון מלא אחרי טעות |
| `distractor_notes` | למה כל מסיח נבחר | לסקירה של כותב התוכן, לא למסך |

## כללי שימוש מוצעים למימוש (לפי מסמך 12, רק אחרי אישור)

1. לפני תחילת דרך הוראה ואחרי בדיקת הסיום שלה: שלושת פריטי `before_after` של אותה דרך, בלי הסבר. אם הלומד הגיע אחרי מבדק השמה ויש כבר שלושה פריטים שמורים מאותו פער באותו יום, אפשר לדלג על "לפני".
2. חימום בתחילת סשן: שתיים עד שלוש שאלות ישנות. בוחרים רק מדרכים או חלקים שכבר נסגרו, לפי המרווח: אחרי יום פריטי `interval_days` = 1, אחרי שלושה ימים 3, אחרי שבוע 7. אם אין פריט שהגיע זמנו, אין חימום, ולא לוקחים פריט מדרך שעוד לא נלמדה.
3. כשל בשמירה מסמן את החלק (`gap`) לתרגול נוסף. הוא לא נועל מחדש דרך שכבר נפתחה. החלק הזה נשאר ההמלצה עד שהשמירה מצליחה.
4. שאלת ביטחון (לא בטוח, די בטוח, בטוח) אחרי המענה ולפני המשוב, רק בפריטי מדידה ובבדיקת הסיום. היא מנגנון פלטפורמה, ואין לה שדה בפריט.
5. פריטים שמורים לא מופיעים בהסבר, בתרגול או בבדיקת הסיום של הדרך.
6. אין ציון מדומה, אין רצף ימים, אין לוח.

## כל הפריטים

### מאפס (`path_english_bagrut5_01_zero`)

| מזהה | שימוש | מרווח | איזומורפי ל | gap | can_do | תשובה נכונה |
|---|---|---|---|---|---|---|
| `en01_ba_letters` | לפני ואחרי |  |  | `t_letters` | לזהות את האות הראשונה במילה | f |
| `en01_ba_be` | לפני ואחרי |  |  | `t_be` | להתאים is לגוף יחיד אחרי שם של אדם | is |
| `en01_ba_sentence` | לפני ואחרי |  |  | `t_sent` | לזהות משפט שלם עם are | We are on the hill. |
| `en01_w1_letters` | חימום | יום 1 | `en01_ba_letters` | `t_letters` | לזהות את האות הראשונה במילה | v |
| `en01_w1_be` | חימום | יום 1 | `en01_ba_be` | `t_be` | להתאים is לגוף יחיד אחרי דבר אחד | is |
| `en01_w3_sentence` | חימום | יום 3 | `en01_ba_sentence` | `t_sent` | לזהות משפט שלם עם are | They are at the gate. |
| `en01_w3_letters` | חימום | יום 3 | `en01_ba_letters` | `t_letters` | לזהות את האות הראשונה במילה | j |
| `en01_w7_be` | חימום | יום 7 | `en01_ba_be` | `t_be` | להתאים are לגוף רבים שכולל I | are |
| `en01_w7_sentence` | חימום | יום 7 | `en01_ba_sentence` | `t_sent` | לזהות משפט שלם עם is | The lid is wet. |

### הווה ויום יום (`path_english_bagrut5_02_present`)

| מזהה | שימוש | מרווח | איזומורפי ל | gap | can_do | תשובה נכונה |
|---|---|---|---|---|---|---|
| `en02_ba_simple` | לפני ואחרי |  |  | `t_simple` | להוסיף s לפועל עם שם של אישה אחת | sings |
| `en02_ba_there` | לפני ואחרי |  |  | `t_there` | להגיד There are על כמה דברים | are |
| `en02_ba_question` | לפני ואחרי |  |  | `t_q` | לשאול שאלה עם Does ועם שם של אדם אחד, והפועל בלי s | Does |
| `en02_w1_simple` | חימום | יום 1 | `en02_ba_simple` | `t_simple` | להשאיר פועל בלי s עם רבים | play |
| `en02_w1_there` | חימום | יום 1 | `en02_ba_there` | `t_there` | להגיד There is על דבר אחד | is |
| `en02_w3_question` | חימום | יום 3 | `en02_ba_question` | `t_q` | לשאול שאלה עם Do ועם they, והפועל בלי s | Do |
| `en02_w3_simple` | חימום | יום 3 | `en02_ba_simple` | `t_simple` | להוסיף s לפועל עם שם של גבר אחד | rides |
| `en02_w7_there` | חימום | יום 7 | `en02_ba_there` | `t_there` | להגיד There are על כמה דברים | are |
| `en02_w7_question` | חימום | יום 7 | `en02_ba_question` | `t_q` | לשאול שאלה עם Does ועם she, והפועל בלי s | Does |

### זמן וסיפור (`path_english_bagrut5_03_time`)

| מזהה | שימוש | מרווח | איזומורפי ל | gap | can_do | תשובה נכונה |
|---|---|---|---|---|---|---|
| `en03_ba_past` | לפני ואחרי |  |  | `t_irreg` | לבחור פועל חריג בעבר לפי מילת זמן | bought |
| `en03_ba_future` | לפני ואחרי |  |  | `t_fut` | לכתוב will ופועל בסיסי לעתיד | will move |
| `en03_ba_story` | לפני ואחרי |  |  | `t_story` | להסיק מה קרה מרמזים בקטע קצר | It rained on the way to work. |
| `en03_w1_past` | חימום | יום 1 | `en03_ba_past` | `t_irreg` | לבחור פועל חריג בעבר לפי מילת זמן | met |
| `en03_w1_future` | חימום | יום 1 | `en03_ba_future` | `t_fut` | לכתוב will ופועל בסיסי לעתיד | will send |
| `en03_w3_past` | חימום | יום 3 | `en03_ba_past` | `t_irreg` | לבחור פועל חריג בעבר לפי מילת זמן | wrote |
| `en03_w3_story` | חימום | יום 3 | `en03_ba_story` | `t_story` | להסיק מה קרה מרמזים בקטע קצר | He has to get up early tomorrow. |
| `en03_w7_future` | חימום | יום 7 | `en03_ba_future` | `t_fut` | לכתוב will ופועל בסיסי לעתיד | will study |
| `en03_w7_story` | חימום | יום 7 | `en03_ba_story` | `t_story` | להסיק מה קרה מרמזים בקטע קצר | The wind moved the pages. |

### דיוק (`path_english_bagrut5_04_accuracy`)

| מזהה | שימוש | מרווח | איזומורפי ל | gap | can_do | תשובה נכונה |
|---|---|---|---|---|---|---|
| `en04_ba_perf` | לפני ואחרי |  |  | `t_perf` | לבחור זמן פתוח (have או has עם V3) כשאין זמן סגור | has written |
| `en04_ba_if` | לפני ואחרי |  |  | `t_if` | לכתוב הווה פשוט אחרי if בתנאי ראשון | is |
| `en04_ba_for` | לפני ואחרי |  |  | `t_for` | לבחור for למשך זמן ו since לנקודת התחלה | for |
| `en04_w1_perf` | חימום | יום 1 | `en04_ba_perf` | `t_perf` | לבחור זמן פתוח (have או has עם V3) כשאין זמן סגור | has won |
| `en04_w1_if` | חימום | יום 1 | `en04_ba_if` | `t_if` | לכתוב הווה פשוט אחרי if בתנאי ראשון | leave |
| `en04_w3_perf` | חימום | יום 3 | `en04_ba_perf` | `t_perf` | לבחור זמן פתוח (have או has עם V3) כשאין זמן סגור | have drunk |
| `en04_w3_for` | חימום | יום 3 | `en04_ba_for` | `t_for` | לבחור for למשך זמן ו since לנקודת התחלה | since |
| `en04_w7_if` | חימום | יום 7 | `en04_ba_if` | `t_if` | לכתוב הווה פשוט אחרי if בתנאי ראשון | gets |
| `en04_w7_for` | חימום | יום 7 | `en04_ba_for` | `t_for` | לבחור for למשך זמן ו since לנקודת התחלה | for |

### שאלון E (`path_english_bagrut5_05_module_e`)

| מזהה | שימוש | מרווח | איזומורפי ל | gap | can_do | תשובה נכונה |
|---|---|---|---|---|---|---|
| `en05_ba_idea` | לפני ואחרי |  |  | `t_read` | לזהות את הרעיון המרכזי של קטע לא מוכר, כולל הצד השני שהכותב מציג | A change that helps most riders can leave some riders behind. |
| `en05_ba_ref` | לפני ואחרי |  |  | `t_ref` | למצוא למה מתייחסת מילת ייחוס, גם כשהשם הקרוב אליה הוא לא התשובה | the city |
| `en05_ba_infer` | לפני ואחרי |  |  | `t_infer` | להסיק מסקנה שלא כתובה במילים מכמה רמזים בקטע | He probably does not have a smartphone. |
| `en05_w1_idea` | חימום | יום 1 | `en05_ba_idea` | `t_read` | לזהות את הרעיון המרכזי של קטע לא מוכר, כולל הצד השני שהכותב מציג | The park is popular, but it also causes a problem. |
| `en05_w1_ref` | חימום | יום 1 | `en05_ba_ref` | `t_ref` | למצוא למה מתייחסת מילת ייחוס, גם כשהשם הקרוב אליה הוא לא התשובה | the bicycle |
| `en05_w3_idea` | חימום | יום 3 | `en05_ba_idea` | `t_read` | לזהות את הרעיון המרכזי של קטע לא מוכר, כולל הצד השני שהכותב מציג | Online classes save time, but students may ask fewer questions. |
| `en05_w3_infer` | חימום | יום 3 | `en05_ba_infer` | `t_infer` | להסיק מסקנה שלא כתובה במילים מכמה רמזים בקטע | He did not have enough money. |
| `en05_w7_ref` | חימום | יום 7 | `en05_ba_ref` | `t_ref` | למצוא למה מתייחסת מילת ייחוס, גם כשהשם הקרוב אליה הוא לא התשובה | the museum |
| `en05_w7_infer` | חימום | יום 7 | `en05_ba_infer` | `t_infer` | להסיק מסקנה שלא כתובה במילים מכמה רמזים בקטע | She will go shopping for food. |

### שאלון G (`path_english_bagrut5_06_module_g`)

| מזהה | שימוש | מרווח | איזומורפי ל | gap | can_do | תשובה נכונה |
|---|---|---|---|---|---|---|
| `en06_ba_purpose` | לפני ואחרי |  |  | `t_read` | לזהות את מטרת הכותב בקטע דעה לא מוכר | To argue that the library should stay open later. |
| `en06_ba_reason` | לפני ואחרי |  |  | `t_body` | לבחור משפט גוף שנותן סיבה אמיתית לדעה, ולא הגדרה או חזרה | Children who eat in the morning can focus better in their first lessons. |
| `en06_ba_close` | לפני ואחרי |  |  | `t_close` | לבחור משפט סיום שסוגר את הדעה עם הסיבות, בלי להעתיק את הפתיחה | For these reasons, more trees would make busy streets cooler and healthier. |
| `en06_w1_purpose` | חימום | יום 1 | `en06_ba_purpose` | `t_read` | לזהות את מטרת הכותב בקטע דעה לא מוכר | To suggest that shops collect old phones. |
| `en06_w1_reason` | חימום | יום 1 | `en06_ba_reason` | `t_body` | לבחור משפט גוף שנותן סיבה אמיתית לדעה, ולא הגדרה או חזרה | Workers who start later avoid traffic and arrive less tired. |
| `en06_w3_reason` | חימום | יום 3 | `en06_ba_reason` | `t_body` | לבחור משפט גוף שנותן סיבה אמיתית לדעה, ולא הגדרה או חזרה | Safe lanes would get more people to ride short distances instead of driving. |
| `en06_w3_close` | חימום | יום 3 | `en06_ba_close` | `t_close` | לבחור משפט סיום שסוגר את הדעה עם הסיבות, בלי להעתיק את הפתיחה | For all these reasons, a summer job is a useful first step into adult life. |
| `en06_w7_purpose` | חימום | יום 7 | `en06_ba_purpose` | `t_read` | לזהות את מטרת הכותב בקטע דעה לא מוכר | To recommend shorter homework. |
| `en06_w7_close` | חימום | יום 7 | `en06_ba_close` | `t_close` | לבחור משפט סיום שסוגר את הדעה עם הסיבות, בלי להעתיק את הפתיחה | To sum up, charging for bags would cut waste without hurting shoppers. |

### ספרות ודיבור (`path_english_bagrut5_07_literature_oral`)

| מזהה | שימוש | מרווח | איזומורפי ל | gap | can_do | תשובה נכונה |
|---|---|---|---|---|---|---|
| `en07_ba_change` | לפני ואחרי |  |  | `t_story` | לזהות מה משתנה בסוף סיפור קצר לא מוכר | Mrs. Levi stops shouting and becomes friendly with the boys. |
| `en07_ba_image` | לפני ואחרי |  |  | `t_poem` | לזהות את התמונה בשיר קצר שבו חפץ עושה מעשה של אדם | It wakes the house like a person calling. |
| `en07_ba_evidence` | לפני ואחרי |  |  | `t_essay` | לבחור סיבה לטענה על טקסט מתוך מה שקורה בטקסט, ולא מעובדה כללית או מניחוש על הכותב | After the pot breaks, she gives the boys tea instead of shouting. |
| `en07_w1_change` | חימום | יום 1 | `en07_ba_change` | `t_story` | לזהות מה משתנה בסוף סיפור קצר לא מוכר | Dan starts to share what he once kept to himself. |
| `en07_w1_image` | חימום | יום 1 | `en07_ba_image` | `t_poem` | לזהות את התמונה בשיר קצר שבו חפץ עושה מעשה של אדם | It complains like a person but still protects the home. |
| `en07_w3_evidence` | חימום | יום 3 | `en07_ba_evidence` | `t_essay` | לבחור סיבה לטענה על טקסט מתוך מה שקורה בטקסט, ולא מעובדה כללית או מניחוש על הכותב | He buys a second lock so she can keep using the bike. |
| `en07_w3_change` | חימום | יום 3 | `en07_ba_change` | `t_story` | לזהות מה משתנה בסוף סיפור קצר לא מוכר | The class stops laughing and listens to her. |
| `en07_w7_image` | חימום | יום 7 | `en07_ba_image` | `t_poem` | לזהות את התמונה בשיר קצר שבו חפץ עושה מעשה של אדם | It keeps watch like a guard and goes to sleep in the morning. |
| `en07_w7_evidence` | חימום | יום 7 | `en07_ba_evidence` | `t_essay` | לבחור סיבה לטענה על טקסט מתוך מה שקורה בטקסט, ולא מעובדה כללית או מניחוש על הכותב | She does not raise her voice, and by winter the room is quiet when she speaks. |

### בחינה מלאה (`path_english_bagrut5_08_exam`)

| מזהה | שימוש | מרווח | איזומורפי ל | gap | can_do | תשובה נכונה |
|---|---|---|---|---|---|---|
| `en08_ba_idea` | לפני ואחרי |  |  | `t_mix` | לבחור את הרעיון המרכזי של קטע לא מוכר שבו שינוי אחד עוזר לצד אחד ופוגע בצד אחר | Closing the street helped the cafes but hurt the bakery. |
| `en08_ba_infer` | לפני ואחרי |  |  | `t_read2` | לבחור מסקנה שהקטע תומך בה, ולא מסקנה רחבה מדי או כזו שהקטע סותר | Shops that live on quick stops lose out when cars cannot stop. |
| `en08_ba_rules` | לפני ואחרי |  |  | `t_write2` | לדעת איפה הדיוק נספר בבחינה ואיך בודקים את האורך מול הטווח | The answer keeps its reading points, because spelling alone does not take them away. |
| `en08_w1_idea` | חימום | יום 1 | `en08_ba_idea` | `t_mix` | לבחור את הרעיון המרכזי של קטע לא מוכר שבו שינוי אחד עוזר לצד אחד ופוגע בצד אחר | The move helped teenagers and made life harder for families with small children. |
| `en08_w1_infer` | חימום | יום 1 | `en08_ba_infer` | `t_read2` | לבחור מסקנה שהקטע תומך בה, ולא מסקנה רחבה מדי או כזו שהקטע סותר | Some adults stopped coming because of the new price. |
| `en08_w3_idea` | חימום | יום 3 | `en08_ba_idea` | `t_mix` | לבחור את הרעיון המרכזי של קטע לא מוכר שבו שינוי אחד עוזר לצד אחד ופוגע בצד אחר | The shorter week is good for the workers but costs the factory some customers. |
| `en08_w3_rules` | חימום | יום 3 | `en08_ba_rules` | `t_write2` | לדעת איפה הדיוק נספר בבחינה ואיך בודקים את האורך מול הטווח | It is a little too short. |
| `en08_w7_infer` | חימום | יום 7 | `en08_ba_infer` | `t_read2` | לבחור מסקנה שהקטע תומך בה, ולא מסקנה רחבה מדי או כזו שהקטע סותר | People use a box more when it is easy to reach. |
| `en08_w7_rules` | חימום | יום 7 | `en08_ba_rules` | `t_write2` | לדעת איפה הדיוק נספר בבחינה ואיך בודקים את האורך מול הטווח | In the essay, where accuracy is part of the score. |

## מפת איזומורפיות ומרווחים

בכל דרך: שלושה `can_do`, וכל אחד מהם מופיע פעמיים בחימום. בכל מרווח (יום, שלושה ימים, שבוע) יש שני פריטים, על שני `can_do` שונים.

| דרך | לפני ואחרי | יום 1 | יום 3 | שבוע |
|---|---|---|---|---|
| 01_zero | `en01_ba_letters` | `en01_w1_letters` | `en01_w3_letters` |  |
| 01_zero | `en01_ba_be` | `en01_w1_be` |  | `en01_w7_be` |
| 01_zero | `en01_ba_sentence` |  | `en01_w3_sentence` | `en01_w7_sentence` |
| 02_present | `en02_ba_simple` | `en02_w1_simple` | `en02_w3_simple` |  |
| 02_present | `en02_ba_there` | `en02_w1_there` |  | `en02_w7_there` |
| 02_present | `en02_ba_question` |  | `en02_w3_question` | `en02_w7_question` |
| 03_time | `en03_ba_past` | `en03_w1_past` | `en03_w3_past` |  |
| 03_time | `en03_ba_future` | `en03_w1_future` |  | `en03_w7_future` |
| 03_time | `en03_ba_story` |  | `en03_w3_story` | `en03_w7_story` |
| 04_accuracy | `en04_ba_perf` | `en04_w1_perf` | `en04_w3_perf` |  |
| 04_accuracy | `en04_ba_if` | `en04_w1_if` |  | `en04_w7_if` |
| 04_accuracy | `en04_ba_for` |  | `en04_w3_for` | `en04_w7_for` |
| 05_module_e | `en05_ba_idea` | `en05_w1_idea` | `en05_w3_idea` |  |
| 05_module_e | `en05_ba_ref` | `en05_w1_ref` |  | `en05_w7_ref` |
| 05_module_e | `en05_ba_infer` |  | `en05_w3_infer` | `en05_w7_infer` |
| 06_module_g | `en06_ba_purpose` | `en06_w1_purpose` |  | `en06_w7_purpose` |
| 06_module_g | `en06_ba_reason` | `en06_w1_reason` | `en06_w3_reason` |  |
| 06_module_g | `en06_ba_close` |  | `en06_w3_close` | `en06_w7_close` |
| 07_literature_oral | `en07_ba_change` | `en07_w1_change` | `en07_w3_change` |  |
| 07_literature_oral | `en07_ba_image` | `en07_w1_image` |  | `en07_w7_image` |
| 07_literature_oral | `en07_ba_evidence` |  | `en07_w3_evidence` | `en07_w7_evidence` |
| 08_exam | `en08_ba_idea` | `en08_w1_idea` | `en08_w3_idea` |  |
| 08_exam | `en08_ba_infer` | `en08_w1_infer` |  | `en08_w7_infer` |
| 08_exam | `en08_ba_rules` |  | `en08_w3_rules` | `en08_w7_rules` |

## חלקים שלא נכנסו לשלושת פריטי הלפני/אחרי

| דרך | מה לא נבדק במאגר |
|---|---|
| מאפס | שלילה עם not (`t_not`), you ו we לחוד (`t_you`), קריאת מילה קצרה (`t_word`). חלקם נבדקים בעקיפין דרך משפט שלם. |
| הווה ויום יום | קטע קצר על יום רגיל (`t_day`), שלילה בהווה עם don't/doesn't (`t_neg`), always ו never (`t_freq`). מועמד למאגר משלים. |
| זמן וסיפור | ago, שאלות who ו where (`t_ago`, `t_who`), did not. |
| דיוק | מילות יידוע a, an, the (`t_art`, `t_an`), סדר מילים (`t_order`). |
| שאלון E | פרט (`t_detail`), מילה מהקשר (`t_vocab`, `t_band`). אפשר להוסיף פריט רביעי למילה מהקשר. |
| שאלון G | אורך (`t_rubric`) ואוצר לחיבור (`t_words`). הפריטים הם בחירה, לא כתיבת חיבור מלא. |
| ספרות ודיבור | דיבור (`t_speak`, `t_turn`), כי אין שדה אודיו בסכמה. טון של שיר. |
| בחינה מלאה | דיבור (`t_oral`), כי אין שדה אודיו. צורת החיבור (`t_write`) ומשפט הסיום (`t_last`), כי מאגר 06 כבר בודק אותם. |

## בדיקות שנעשו על הסיכום

- כל 72 המזהים ייחודיים.
- כל `isomorphic_of` מצביע על פריט לפני ואחרי באותה דרך, ואותו `gap`.
- כל `gap` הוא מזהה נושא קיים ב-`topics` של הדרך ב main.
- בכל דרך: 3 לפני ואחרי, 6 חימום, ושני פריטי חימום בכל מרווח.
- הסיכום נבנה אוטומטית מבלוקי ה JSON של שבעת קבצי המאגר, לא בהעתקה ידנית.

## מפתח נתונים

מטא נתונים בלבד, בלי נוסח הפריטים. הנוסח המלא נשאר בקבצי המאגר.

```json
{
  "status": "planning",
  "date": "2026-12-08",
  "title": "Index of reserved self-assessment item pools, English roads 01 to 08",
  "schema_note": "Markdown planning only. Metadata index, no item text. Not path JSON. Not loaded by the content loader.",
  "doc12_status": "draft, not approved (MyRoad PR #260)",
  "counts": {
    "roads": 8,
    "before_after_per_road": 3,
    "warmup_per_road": 6,
    "total_items": 72
  },
  "items": [
    {
      "id": "en01_ba_letters",
      "road": "path_english_bagrut5_01_zero",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_letters",
      "can_do": "לזהות את האות הראשונה במילה",
      "pool_file": "planning/pilot-reserved-items-english-01-02.md"
    },
    {
      "id": "en01_ba_be",
      "road": "path_english_bagrut5_01_zero",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_be",
      "can_do": "להתאים is לגוף יחיד אחרי שם של אדם",
      "pool_file": "planning/pilot-reserved-items-english-01-02.md"
    },
    {
      "id": "en01_ba_sentence",
      "road": "path_english_bagrut5_01_zero",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_sent",
      "can_do": "לזהות משפט שלם עם are",
      "pool_file": "planning/pilot-reserved-items-english-01-02.md"
    },
    {
      "id": "en01_w1_letters",
      "road": "path_english_bagrut5_01_zero",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en01_ba_letters",
      "gap": "t_letters",
      "can_do": "לזהות את האות הראשונה במילה",
      "pool_file": "planning/pilot-reserved-items-english-01-02.md"
    },
    {
      "id": "en01_w1_be",
      "road": "path_english_bagrut5_01_zero",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en01_ba_be",
      "gap": "t_be",
      "can_do": "להתאים is לגוף יחיד אחרי דבר אחד",
      "pool_file": "planning/pilot-reserved-items-english-01-02.md"
    },
    {
      "id": "en01_w3_sentence",
      "road": "path_english_bagrut5_01_zero",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en01_ba_sentence",
      "gap": "t_sent",
      "can_do": "לזהות משפט שלם עם are",
      "pool_file": "planning/pilot-reserved-items-english-01-02.md"
    },
    {
      "id": "en01_w3_letters",
      "road": "path_english_bagrut5_01_zero",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en01_ba_letters",
      "gap": "t_letters",
      "can_do": "לזהות את האות הראשונה במילה",
      "pool_file": "planning/pilot-reserved-items-english-01-02.md"
    },
    {
      "id": "en01_w7_be",
      "road": "path_english_bagrut5_01_zero",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en01_ba_be",
      "gap": "t_be",
      "can_do": "להתאים are לגוף רבים שכולל I",
      "pool_file": "planning/pilot-reserved-items-english-01-02.md"
    },
    {
      "id": "en01_w7_sentence",
      "road": "path_english_bagrut5_01_zero",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en01_ba_sentence",
      "gap": "t_sent",
      "can_do": "לזהות משפט שלם עם is",
      "pool_file": "planning/pilot-reserved-items-english-01-02.md"
    },
    {
      "id": "en02_ba_simple",
      "road": "path_english_bagrut5_02_present",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_simple",
      "can_do": "להוסיף s לפועל עם שם של אישה אחת",
      "pool_file": "planning/pilot-reserved-items-english-01-02.md"
    },
    {
      "id": "en02_ba_there",
      "road": "path_english_bagrut5_02_present",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_there",
      "can_do": "להגיד There are על כמה דברים",
      "pool_file": "planning/pilot-reserved-items-english-01-02.md"
    },
    {
      "id": "en02_ba_question",
      "road": "path_english_bagrut5_02_present",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_q",
      "can_do": "לשאול שאלה עם Does ועם שם של אדם אחד, והפועל בלי s",
      "pool_file": "planning/pilot-reserved-items-english-01-02.md"
    },
    {
      "id": "en02_w1_simple",
      "road": "path_english_bagrut5_02_present",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en02_ba_simple",
      "gap": "t_simple",
      "can_do": "להשאיר פועל בלי s עם רבים",
      "pool_file": "planning/pilot-reserved-items-english-01-02.md"
    },
    {
      "id": "en02_w1_there",
      "road": "path_english_bagrut5_02_present",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en02_ba_there",
      "gap": "t_there",
      "can_do": "להגיד There is על דבר אחד",
      "pool_file": "planning/pilot-reserved-items-english-01-02.md"
    },
    {
      "id": "en02_w3_question",
      "road": "path_english_bagrut5_02_present",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en02_ba_question",
      "gap": "t_q",
      "can_do": "לשאול שאלה עם Do ועם they, והפועל בלי s",
      "pool_file": "planning/pilot-reserved-items-english-01-02.md"
    },
    {
      "id": "en02_w3_simple",
      "road": "path_english_bagrut5_02_present",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en02_ba_simple",
      "gap": "t_simple",
      "can_do": "להוסיף s לפועל עם שם של גבר אחד",
      "pool_file": "planning/pilot-reserved-items-english-01-02.md"
    },
    {
      "id": "en02_w7_there",
      "road": "path_english_bagrut5_02_present",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en02_ba_there",
      "gap": "t_there",
      "can_do": "להגיד There are על כמה דברים",
      "pool_file": "planning/pilot-reserved-items-english-01-02.md"
    },
    {
      "id": "en02_w7_question",
      "road": "path_english_bagrut5_02_present",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en02_ba_question",
      "gap": "t_q",
      "can_do": "לשאול שאלה עם Does ועם she, והפועל בלי s",
      "pool_file": "planning/pilot-reserved-items-english-01-02.md"
    },
    {
      "id": "en03_ba_past",
      "road": "path_english_bagrut5_03_time",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_irreg",
      "can_do": "לבחור פועל חריג בעבר לפי מילת זמן",
      "pool_file": "planning/pilot-reserved-items-english-03.md"
    },
    {
      "id": "en03_ba_future",
      "road": "path_english_bagrut5_03_time",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_fut",
      "can_do": "לכתוב will ופועל בסיסי לעתיד",
      "pool_file": "planning/pilot-reserved-items-english-03.md"
    },
    {
      "id": "en03_ba_story",
      "road": "path_english_bagrut5_03_time",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_story",
      "can_do": "להסיק מה קרה מרמזים בקטע קצר",
      "pool_file": "planning/pilot-reserved-items-english-03.md"
    },
    {
      "id": "en03_w1_past",
      "road": "path_english_bagrut5_03_time",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en03_ba_past",
      "gap": "t_irreg",
      "can_do": "לבחור פועל חריג בעבר לפי מילת זמן",
      "pool_file": "planning/pilot-reserved-items-english-03.md"
    },
    {
      "id": "en03_w1_future",
      "road": "path_english_bagrut5_03_time",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en03_ba_future",
      "gap": "t_fut",
      "can_do": "לכתוב will ופועל בסיסי לעתיד",
      "pool_file": "planning/pilot-reserved-items-english-03.md"
    },
    {
      "id": "en03_w3_past",
      "road": "path_english_bagrut5_03_time",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en03_ba_past",
      "gap": "t_irreg",
      "can_do": "לבחור פועל חריג בעבר לפי מילת זמן",
      "pool_file": "planning/pilot-reserved-items-english-03.md"
    },
    {
      "id": "en03_w3_story",
      "road": "path_english_bagrut5_03_time",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en03_ba_story",
      "gap": "t_story",
      "can_do": "להסיק מה קרה מרמזים בקטע קצר",
      "pool_file": "planning/pilot-reserved-items-english-03.md"
    },
    {
      "id": "en03_w7_future",
      "road": "path_english_bagrut5_03_time",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en03_ba_future",
      "gap": "t_fut",
      "can_do": "לכתוב will ופועל בסיסי לעתיד",
      "pool_file": "planning/pilot-reserved-items-english-03.md"
    },
    {
      "id": "en03_w7_story",
      "road": "path_english_bagrut5_03_time",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en03_ba_story",
      "gap": "t_story",
      "can_do": "להסיק מה קרה מרמזים בקטע קצר",
      "pool_file": "planning/pilot-reserved-items-english-03.md"
    },
    {
      "id": "en04_ba_perf",
      "road": "path_english_bagrut5_04_accuracy",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_perf",
      "can_do": "לבחור זמן פתוח (have או has עם V3) כשאין זמן סגור",
      "pool_file": "planning/pilot-reserved-items-english-04.md"
    },
    {
      "id": "en04_ba_if",
      "road": "path_english_bagrut5_04_accuracy",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_if",
      "can_do": "לכתוב הווה פשוט אחרי if בתנאי ראשון",
      "pool_file": "planning/pilot-reserved-items-english-04.md"
    },
    {
      "id": "en04_ba_for",
      "road": "path_english_bagrut5_04_accuracy",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_for",
      "can_do": "לבחור for למשך זמן ו since לנקודת התחלה",
      "pool_file": "planning/pilot-reserved-items-english-04.md"
    },
    {
      "id": "en04_w1_perf",
      "road": "path_english_bagrut5_04_accuracy",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en04_ba_perf",
      "gap": "t_perf",
      "can_do": "לבחור זמן פתוח (have או has עם V3) כשאין זמן סגור",
      "pool_file": "planning/pilot-reserved-items-english-04.md"
    },
    {
      "id": "en04_w1_if",
      "road": "path_english_bagrut5_04_accuracy",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en04_ba_if",
      "gap": "t_if",
      "can_do": "לכתוב הווה פשוט אחרי if בתנאי ראשון",
      "pool_file": "planning/pilot-reserved-items-english-04.md"
    },
    {
      "id": "en04_w3_perf",
      "road": "path_english_bagrut5_04_accuracy",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en04_ba_perf",
      "gap": "t_perf",
      "can_do": "לבחור זמן פתוח (have או has עם V3) כשאין זמן סגור",
      "pool_file": "planning/pilot-reserved-items-english-04.md"
    },
    {
      "id": "en04_w3_for",
      "road": "path_english_bagrut5_04_accuracy",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en04_ba_for",
      "gap": "t_for",
      "can_do": "לבחור for למשך זמן ו since לנקודת התחלה",
      "pool_file": "planning/pilot-reserved-items-english-04.md"
    },
    {
      "id": "en04_w7_if",
      "road": "path_english_bagrut5_04_accuracy",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en04_ba_if",
      "gap": "t_if",
      "can_do": "לכתוב הווה פשוט אחרי if בתנאי ראשון",
      "pool_file": "planning/pilot-reserved-items-english-04.md"
    },
    {
      "id": "en04_w7_for",
      "road": "path_english_bagrut5_04_accuracy",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en04_ba_for",
      "gap": "t_for",
      "can_do": "לבחור for למשך זמן ו since לנקודת התחלה",
      "pool_file": "planning/pilot-reserved-items-english-04.md"
    },
    {
      "id": "en05_ba_idea",
      "road": "path_english_bagrut5_05_module_e",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_read",
      "can_do": "לזהות את הרעיון המרכזי של קטע לא מוכר, כולל הצד השני שהכותב מציג",
      "pool_file": "planning/pilot-reserved-items-english-05.md"
    },
    {
      "id": "en05_ba_ref",
      "road": "path_english_bagrut5_05_module_e",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_ref",
      "can_do": "למצוא למה מתייחסת מילת ייחוס, גם כשהשם הקרוב אליה הוא לא התשובה",
      "pool_file": "planning/pilot-reserved-items-english-05.md"
    },
    {
      "id": "en05_ba_infer",
      "road": "path_english_bagrut5_05_module_e",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_infer",
      "can_do": "להסיק מסקנה שלא כתובה במילים מכמה רמזים בקטע",
      "pool_file": "planning/pilot-reserved-items-english-05.md"
    },
    {
      "id": "en05_w1_idea",
      "road": "path_english_bagrut5_05_module_e",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en05_ba_idea",
      "gap": "t_read",
      "can_do": "לזהות את הרעיון המרכזי של קטע לא מוכר, כולל הצד השני שהכותב מציג",
      "pool_file": "planning/pilot-reserved-items-english-05.md"
    },
    {
      "id": "en05_w1_ref",
      "road": "path_english_bagrut5_05_module_e",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en05_ba_ref",
      "gap": "t_ref",
      "can_do": "למצוא למה מתייחסת מילת ייחוס, גם כשהשם הקרוב אליה הוא לא התשובה",
      "pool_file": "planning/pilot-reserved-items-english-05.md"
    },
    {
      "id": "en05_w3_idea",
      "road": "path_english_bagrut5_05_module_e",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en05_ba_idea",
      "gap": "t_read",
      "can_do": "לזהות את הרעיון המרכזי של קטע לא מוכר, כולל הצד השני שהכותב מציג",
      "pool_file": "planning/pilot-reserved-items-english-05.md"
    },
    {
      "id": "en05_w3_infer",
      "road": "path_english_bagrut5_05_module_e",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en05_ba_infer",
      "gap": "t_infer",
      "can_do": "להסיק מסקנה שלא כתובה במילים מכמה רמזים בקטע",
      "pool_file": "planning/pilot-reserved-items-english-05.md"
    },
    {
      "id": "en05_w7_ref",
      "road": "path_english_bagrut5_05_module_e",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en05_ba_ref",
      "gap": "t_ref",
      "can_do": "למצוא למה מתייחסת מילת ייחוס, גם כשהשם הקרוב אליה הוא לא התשובה",
      "pool_file": "planning/pilot-reserved-items-english-05.md"
    },
    {
      "id": "en05_w7_infer",
      "road": "path_english_bagrut5_05_module_e",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en05_ba_infer",
      "gap": "t_infer",
      "can_do": "להסיק מסקנה שלא כתובה במילים מכמה רמזים בקטע",
      "pool_file": "planning/pilot-reserved-items-english-05.md"
    },
    {
      "id": "en06_ba_purpose",
      "road": "path_english_bagrut5_06_module_g",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_read",
      "can_do": "לזהות את מטרת הכותב בקטע דעה לא מוכר",
      "pool_file": "planning/pilot-reserved-items-english-06.md"
    },
    {
      "id": "en06_ba_reason",
      "road": "path_english_bagrut5_06_module_g",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_body",
      "can_do": "לבחור משפט גוף שנותן סיבה אמיתית לדעה, ולא הגדרה או חזרה",
      "pool_file": "planning/pilot-reserved-items-english-06.md"
    },
    {
      "id": "en06_ba_close",
      "road": "path_english_bagrut5_06_module_g",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_close",
      "can_do": "לבחור משפט סיום שסוגר את הדעה עם הסיבות, בלי להעתיק את הפתיחה",
      "pool_file": "planning/pilot-reserved-items-english-06.md"
    },
    {
      "id": "en06_w1_purpose",
      "road": "path_english_bagrut5_06_module_g",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en06_ba_purpose",
      "gap": "t_read",
      "can_do": "לזהות את מטרת הכותב בקטע דעה לא מוכר",
      "pool_file": "planning/pilot-reserved-items-english-06.md"
    },
    {
      "id": "en06_w1_reason",
      "road": "path_english_bagrut5_06_module_g",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en06_ba_reason",
      "gap": "t_body",
      "can_do": "לבחור משפט גוף שנותן סיבה אמיתית לדעה, ולא הגדרה או חזרה",
      "pool_file": "planning/pilot-reserved-items-english-06.md"
    },
    {
      "id": "en06_w3_reason",
      "road": "path_english_bagrut5_06_module_g",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en06_ba_reason",
      "gap": "t_body",
      "can_do": "לבחור משפט גוף שנותן סיבה אמיתית לדעה, ולא הגדרה או חזרה",
      "pool_file": "planning/pilot-reserved-items-english-06.md"
    },
    {
      "id": "en06_w3_close",
      "road": "path_english_bagrut5_06_module_g",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en06_ba_close",
      "gap": "t_close",
      "can_do": "לבחור משפט סיום שסוגר את הדעה עם הסיבות, בלי להעתיק את הפתיחה",
      "pool_file": "planning/pilot-reserved-items-english-06.md"
    },
    {
      "id": "en06_w7_purpose",
      "road": "path_english_bagrut5_06_module_g",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en06_ba_purpose",
      "gap": "t_read",
      "can_do": "לזהות את מטרת הכותב בקטע דעה לא מוכר",
      "pool_file": "planning/pilot-reserved-items-english-06.md"
    },
    {
      "id": "en06_w7_close",
      "road": "path_english_bagrut5_06_module_g",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en06_ba_close",
      "gap": "t_close",
      "can_do": "לבחור משפט סיום שסוגר את הדעה עם הסיבות, בלי להעתיק את הפתיחה",
      "pool_file": "planning/pilot-reserved-items-english-06.md"
    },
    {
      "id": "en07_ba_change",
      "road": "path_english_bagrut5_07_literature_oral",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_story",
      "can_do": "לזהות מה משתנה בסוף סיפור קצר לא מוכר",
      "pool_file": "planning/pilot-reserved-items-english-07.md"
    },
    {
      "id": "en07_ba_image",
      "road": "path_english_bagrut5_07_literature_oral",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_poem",
      "can_do": "לזהות את התמונה בשיר קצר שבו חפץ עושה מעשה של אדם",
      "pool_file": "planning/pilot-reserved-items-english-07.md"
    },
    {
      "id": "en07_ba_evidence",
      "road": "path_english_bagrut5_07_literature_oral",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_essay",
      "can_do": "לבחור סיבה לטענה על טקסט מתוך מה שקורה בטקסט, ולא מעובדה כללית או מניחוש על הכותב",
      "pool_file": "planning/pilot-reserved-items-english-07.md"
    },
    {
      "id": "en07_w1_change",
      "road": "path_english_bagrut5_07_literature_oral",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en07_ba_change",
      "gap": "t_story",
      "can_do": "לזהות מה משתנה בסוף סיפור קצר לא מוכר",
      "pool_file": "planning/pilot-reserved-items-english-07.md"
    },
    {
      "id": "en07_w1_image",
      "road": "path_english_bagrut5_07_literature_oral",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en07_ba_image",
      "gap": "t_poem",
      "can_do": "לזהות את התמונה בשיר קצר שבו חפץ עושה מעשה של אדם",
      "pool_file": "planning/pilot-reserved-items-english-07.md"
    },
    {
      "id": "en07_w3_evidence",
      "road": "path_english_bagrut5_07_literature_oral",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en07_ba_evidence",
      "gap": "t_essay",
      "can_do": "לבחור סיבה לטענה על טקסט מתוך מה שקורה בטקסט, ולא מעובדה כללית או מניחוש על הכותב",
      "pool_file": "planning/pilot-reserved-items-english-07.md"
    },
    {
      "id": "en07_w3_change",
      "road": "path_english_bagrut5_07_literature_oral",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en07_ba_change",
      "gap": "t_story",
      "can_do": "לזהות מה משתנה בסוף סיפור קצר לא מוכר",
      "pool_file": "planning/pilot-reserved-items-english-07.md"
    },
    {
      "id": "en07_w7_image",
      "road": "path_english_bagrut5_07_literature_oral",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en07_ba_image",
      "gap": "t_poem",
      "can_do": "לזהות את התמונה בשיר קצר שבו חפץ עושה מעשה של אדם",
      "pool_file": "planning/pilot-reserved-items-english-07.md"
    },
    {
      "id": "en07_w7_evidence",
      "road": "path_english_bagrut5_07_literature_oral",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en07_ba_evidence",
      "gap": "t_essay",
      "can_do": "לבחור סיבה לטענה על טקסט מתוך מה שקורה בטקסט, ולא מעובדה כללית או מניחוש על הכותב",
      "pool_file": "planning/pilot-reserved-items-english-07.md"
    },
    {
      "id": "en08_ba_idea",
      "road": "path_english_bagrut5_08_exam",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_mix",
      "can_do": "לבחור את הרעיון המרכזי של קטע לא מוכר שבו שינוי אחד עוזר לצד אחד ופוגע בצד אחר",
      "pool_file": "planning/pilot-reserved-items-english-08.md"
    },
    {
      "id": "en08_ba_infer",
      "road": "path_english_bagrut5_08_exam",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_read2",
      "can_do": "לבחור מסקנה שהקטע תומך בה, ולא מסקנה רחבה מדי או כזו שהקטע סותר",
      "pool_file": "planning/pilot-reserved-items-english-08.md"
    },
    {
      "id": "en08_ba_rules",
      "road": "path_english_bagrut5_08_exam",
      "use": "before_after",
      "interval_days": null,
      "isomorphic_of": null,
      "gap": "t_write2",
      "can_do": "לדעת איפה הדיוק נספר בבחינה ואיך בודקים את האורך מול הטווח",
      "pool_file": "planning/pilot-reserved-items-english-08.md"
    },
    {
      "id": "en08_w1_idea",
      "road": "path_english_bagrut5_08_exam",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en08_ba_idea",
      "gap": "t_mix",
      "can_do": "לבחור את הרעיון המרכזי של קטע לא מוכר שבו שינוי אחד עוזר לצד אחד ופוגע בצד אחר",
      "pool_file": "planning/pilot-reserved-items-english-08.md"
    },
    {
      "id": "en08_w1_infer",
      "road": "path_english_bagrut5_08_exam",
      "use": "warmup",
      "interval_days": 1,
      "isomorphic_of": "en08_ba_infer",
      "gap": "t_read2",
      "can_do": "לבחור מסקנה שהקטע תומך בה, ולא מסקנה רחבה מדי או כזו שהקטע סותר",
      "pool_file": "planning/pilot-reserved-items-english-08.md"
    },
    {
      "id": "en08_w3_idea",
      "road": "path_english_bagrut5_08_exam",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en08_ba_idea",
      "gap": "t_mix",
      "can_do": "לבחור את הרעיון המרכזי של קטע לא מוכר שבו שינוי אחד עוזר לצד אחד ופוגע בצד אחר",
      "pool_file": "planning/pilot-reserved-items-english-08.md"
    },
    {
      "id": "en08_w3_rules",
      "road": "path_english_bagrut5_08_exam",
      "use": "warmup",
      "interval_days": 3,
      "isomorphic_of": "en08_ba_rules",
      "gap": "t_write2",
      "can_do": "לדעת איפה הדיוק נספר בבחינה ואיך בודקים את האורך מול הטווח",
      "pool_file": "planning/pilot-reserved-items-english-08.md"
    },
    {
      "id": "en08_w7_infer",
      "road": "path_english_bagrut5_08_exam",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en08_ba_infer",
      "gap": "t_read2",
      "can_do": "לבחור מסקנה שהקטע תומך בה, ולא מסקנה רחבה מדי או כזו שהקטע סותר",
      "pool_file": "planning/pilot-reserved-items-english-08.md"
    },
    {
      "id": "en08_w7_rules",
      "road": "path_english_bagrut5_08_exam",
      "use": "warmup",
      "interval_days": 7,
      "isomorphic_of": "en08_ba_rules",
      "gap": "t_write2",
      "can_do": "לדעת איפה הדיוק נספר בבחינה ואיך בודקים את האורך מול הטווח",
      "pool_file": "planning/pilot-reserved-items-english-08.md"
    }
  ]
}
```
