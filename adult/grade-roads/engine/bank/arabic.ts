import { irand, makeRng, mcq, pick, type Drawn } from "./draw";
import { AR_TOPICS, AR_VERBS, AR_WORDS, type ArWord } from "./vocab-ar";

function wordsAt(level: number): ArWord[] {
  const exact = AR_WORDS.filter((word) => word.level === level);
  return exact.length ? exact : AR_WORDS;
}

export function drawArabicVocab(seed: number, level: number): Drawn {
  const rand = makeRng(seed);
  const band = wordsAt(Math.min(5, Math.max(1, level)));
  const word = pick(rand, band);
  const others = AR_WORDS.filter((item) => item.id !== word.id);
  const mode = irand(rand, 1, 2);
  const topicTitle = AR_TOPICS.find((topic) => topic.id === word.topic)?.title ?? word.topic;
  if (mode === 1) {
    return mcq({
      prompt: `מה פירוש ${word.ar}?`,
      correct: word.he,
      wrong: [0, 1, 2].map(() => pick(rand, others).he),
      solution: `${word.ar} = ${word.he}. במשפט: ${word.example}`,
      level,
      topicId: word.topic,
      topicTitle,
    });
  }
  return mcq({
    prompt: `${word.example}\nאיזו מילה במשפט פירושה ${word.he}?`,
    correct: word.ar,
    wrong: [0, 1, 2].map(() => pick(rand, others).ar),
    solution: `המילה היא ${word.ar}. לא בוחרים מילה שנשמעת דומה בעברית אם היא לא במשפט.`,
    level,
    topicId: word.topic,
    topicTitle,
  });
}

export function drawArabicVerb(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 11);
  const verb = pick(rand, AR_VERBS);
  if (level <= 2) {
    return mcq({
      prompt: `${verb.past} الولد. מה עשה?`,
      correct: `${verb.he} (עבר)`,
      wrong: [`${verb.heNow} עכשיו`, "לא עשה כלום", "ישאל שאלה"],
      solution: `${verb.past} הוא עבר של ${verb.he}. ${verb.present} הוא ההווה.`,
      level,
      topicId: "past",
      topicTitle: "עבר",
    });
  }
  if (level === 3) {
    return mcq({
      prompt: `הפעולה קורית עכשיו, גוף הוא, השורש של ${verb.he}. מה הצורה?`,
      correct: verb.present,
      wrong: [verb.past, verb.she, "كتاب"],
      solution: `${verb.present} הוא הווה בגוף הוא. ${verb.past} הוא עבר.`,
      level,
      topicId: "present",
      topicTitle: "הווה",
    });
  }
  if (level === 4) {
    return mcq({
      prompt: `הילדה ${verb.he} אתמול. מה הצורה?`,
      correct: verb.she,
      wrong: [verb.past, verb.present, "البنت"],
      solution: `${verb.she} הוא עבר בגוף היא. ${verb.past} הוא גוף הוא.`,
      level,
      topicId: "she-past",
      topicTitle: "עבר, גוף היא",
    });
  }
  return mcq({
    prompt: `אתמול الولد ${verb.past}، واليوم هو ${verb.present}. איזה משפט מתרגם נכון את אתמול?`,
    correct: `אתמול הילד ${verb.he}.`,
    wrong: [`היום הילד ${verb.he}.`, `אתמול הילד ${verb.heNow}.`, "אין כאן פועל."],
    solution: `${verb.past} מסמן את אתמול. ${verb.present} הוא היום. לא מחליפים זמן.`,
    level,
    topicId: "tense-choice",
    topicTitle: "בחירת זמן",
  });
}

const READS = [
  {
    level: 1,
    topicId: "fact",
    topicTitle: "עובדה מהקטע",
    text: "الولد يقرأ كتاباً في البيت.",
    ask: "איפה הילד קורא?",
    correct: "בבית",
    wrong: ["בשוק", "בגשר", "לא כתוב מקום"],
    solution: "في البيت = בבית. השאר לא בקטע.",
  },
  {
    level: 2,
    topicId: "cause",
    topicTitle: "סיבה",
    text: "أُغلقت المدرسة بسبب الثلج.",
    ask: "למה נסגר בית הספר?",
    correct: "בגלל השלג",
    wrong: ["בגלל חופשה", "בגלל מבחן", "לא כתובה סיבה"],
    solution: "بسبب מסמן סיבה. الثلج הוא שלג.",
  },
  {
    level: 3,
    topicId: "link",
    topicTitle: "קישור",
    text: "نزل الثلج لذلك أُغلقت المدرسة، لكن السوق بقي مفتوحاً.",
    ask: "מה נשאר פתוח?",
    correct: "השוק",
    wrong: ["בית הספר", "השלג", "העיר כולה"],
    solution: "لذلك מסביר את סגירת בית הספר. لكن מפנה: השוק נשאר פתוח.",
  },
  {
    level: 4,
    topicId: "press",
    topicTitle: "כותרת",
    text: "عنوان الخبر: إغلاق الجسر بعد العاصفة.",
    ask: "על מה הכותרת מדווחת?",
    correct: "הגשר נסגר אחרי הסערה",
    wrong: ["ברכה לקוראים", "פתגם על סבלנות", "שם של ספר לימוד"],
    solution: "כותרת חדשות מדווחת על אירוע. ברכה אינה כותרת.",
  },
  {
    level: 5,
    topicId: "paragraph",
    topicTitle: "פסקה",
    text: "وفق التقرير، أغلقت الحكومة الجسر. أشار الكاتب إلى خطر الشق، وأوضح أن السكان قلقون.",
    ask: "למה הכותב מציין שהתושבים מודאגים?",
    correct: "כדי להראות את השפעת הסכנה",
    wrong: ["כדי לתרגם את המילה جسر", "כי אין בקטע סיבה", "כי הדוח בוטל"],
    solution: "החשש של السكان הוא התוצאה של הסדק. זו לא שאלת תרגום מילה בודדת.",
  },
];

export function drawArabicReading(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 19);
  const band = READS.filter((item) => item.level === Math.min(5, level));
  const item = pick(rand, band.length ? band : READS);
  return mcq({
    prompt: `${item.text}\n\n${item.ask}`,
    correct: item.correct,
    wrong: item.wrong,
    solution: item.solution,
    level: item.level,
    topicId: item.topicId,
    topicTitle: item.topicTitle,
  });
}

export function drawAgreement(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 23);
  const pairs = [
    { phrase: "ولد كبير", he: "ילד גדול", bad: ["ولد كبيرة", "بنت كبير", "كبير ولد"] },
    { phrase: "بنت صغيرة", he: "ילדה קטנה", bad: ["بنت صغير", "ولد صغيرة", "صغيرة بنت"] },
    { phrase: "بيت قديم", he: "בית ישן", bad: ["بيت قديمة", "قديم بيت", "بنت قديم"] },
  ];
  const row = pick(rand, pairs);
  if (level <= 3) {
    return mcq({
      prompt: `איזה צירוף תקין ל${row.he}?`,
      correct: row.phrase,
      wrong: row.bad,
      solution: `התואר בא אחרי השם ומתאים לו. ${row.phrase} הוא הצירוף התקין.`,
      level,
      topicId: "adj",
      topicTitle: "התאמת תואר",
    });
  }
  return mcq({
    prompt: `מה הטעות בצירוף ${row.bad[0]} אם מתכוונים ל${row.he}?`,
    correct: "התואר לא מתאים לשם",
    wrong: ["האותיות משמאל לימין", "אין כאן מילים בערבית", "המשפט ארוך מדי"],
    solution: `${row.bad[0]} שובר התאמה. הצורה התקינה היא ${row.phrase}.`,
    level,
    topicId: "adj-error",
    topicTitle: "טעות התאמה",
  });
}

export function drawPress(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 29);
  void irand(rand, 1, 2);
  if (level <= 2) {
    return mcq({
      prompt: "מה מתאים לכותרת ידיעה?",
      correct: "إغلاق المدرسة بسبب الثلج",
      wrong: ["مرحبا بكم", "كتاب جديد جميل فقط", "كيف حالك؟"],
      solution: "כותרת מדווחת על אירוע. ברכה ושאלה אישית אינן כותרת.",
      level,
      topicId: "headline",
      topicTitle: "כותרת",
    });
  }
  if (level === 3) {
    return mcq({
      prompt: "בשאלון, לשון העיתונות נמדדת כש…",
      correct: "מזהים מה הידיעה מוסרת, לא רק מילה בודדת",
      wrong: ["מעתיקים את כל העמוד", "מתרגמים רק את השם הפרטי", "מדלגים על הכותרת"],
      solution: "20 הנקודות בסעיף הזה ניתנות על הבנת הניסוח העיתונאי.",
      level,
      topicId: "press-score",
      topicTitle: "מה נמדד",
    });
  }
  return mcq({
    prompt: "وفق التقرير، السكان قلقون. ما وظيفة وفق כאן?",
    correct: "לפי המקור",
    wrong: ["בגלל מזג האוויר", "אבל", "אתמול"],
    solution: "وفق = לפי. הוא מצמיד את המידע למקור, לא מחליף את سبب האירוע.",
    level,
    topicId: "press-link",
    topicTitle: "מילת דיווח",
  });
}
