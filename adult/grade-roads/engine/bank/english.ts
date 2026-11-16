import { irand, makeRng, mcq, pick, type Drawn } from "./draw";
import { EN_TOPICS, EN_WORDS, type EnWord } from "./vocab-en";

function wordsAt(level: number): EnWord[] {
  const exact = EN_WORDS.filter((word) => word.level === level);
  return exact.length ? exact : EN_WORDS;
}

export function drawVocab(seed: number, level: number): Drawn {
  const rand = makeRng(seed);
  const band = wordsAt(Math.min(5, Math.max(1, level)));
  const word = pick(rand, band);
  const others = EN_WORDS.filter((item) => item.id !== word.id);
  const distractors = [0, 1, 2].map(() => pick(rand, others).he);
  const mode = irand(rand, 1, 3);
  if (mode === 1) {
    return mcq({
      prompt: `מה המשמעות של ${word.word}?`,
      correct: word.he,
      wrong: distractors,
      solution: `${word.word} = ${word.he}. במשפט: ${word.example}`,
      level,
      topicId: word.topic,
      topicTitle: EN_TOPICS.find((topic) => topic.id === word.topic)?.title ?? word.topic,
    });
  }
  if (mode === 2) {
    const blank = word.example.replace(word.word, "_____");
    return mcq({
      prompt: `איזו מילה משלימה את המשפט?\n${blank}`,
      correct: word.word,
      wrong: [0, 1, 2].map(() => pick(rand, others).word),
      solution: `${word.example}. ${word.word} פירושו ${word.he}.`,
      level,
      topicId: word.topic,
      topicTitle: EN_TOPICS.find((topic) => topic.id === word.topic)?.title ?? word.topic,
    });
  }
  return mcq({
    prompt: `${word.example}\nבמשפט הזה, ${word.word} קרוב אל…`,
    correct: word.he,
    wrong: distractors,
    solution: `המשמעות נקבעת מהמשפט. ${word.word} כאן הוא ${word.he}.`,
    level,
    topicId: word.topic,
    topicTitle: EN_TOPICS.find((topic) => topic.id === word.topic)?.title ?? word.topic,
  });
}

const PASSAGES = [
  {
    level: 1,
    topicId: "cause",
    topicTitle: "סיבה מפורשת",
    text: "Dana missed the last bus, so she walked home in the rain.",
    ask: "Why did Dana walk home?",
    correct: "She missed the last bus.",
    wrong: ["She likes rain.", "The bus was new.", "Her home is the school."],
    solution: "so קושר תוצאה לסיבה. היא הלכה כי פספסה את האוטובוס. השאר לא כתוב.",
  },
  {
    level: 1,
    topicId: "cause",
    topicTitle: "סיבה מפורשת",
    text: "The library closes at six. Rami arrived at seven, so he could not borrow the book.",
    ask: "What stopped Rami from borrowing the book?",
    correct: "He arrived after the library closed.",
    wrong: ["The book was too heavy.", "He does not like reading.", "The library opens at seven."],
    solution: "הוא הגיע בשבע, אחרי הסגירה בשש.",
  },
  {
    level: 2,
    topicId: "pronoun",
    topicTitle: "מי הפועל",
    text: "Noa lent her coat to Eli because he was cold.",
    ask: "Who was cold?",
    correct: "Eli",
    wrong: ["Noa", "The coat", "Nobody in the sentence"],
    solution: "because מסביר למה Noa השאילה. he מתייחס אל Eli.",
  },
  {
    level: 2,
    topicId: "not-the-distractor",
    topicTitle: "פרט שלא נשאל",
    text: "The town closed the bridge after a crack was found. That summer the town also built a park.",
    ask: "Why did the town close the bridge?",
    correct: "Because a crack was found.",
    wrong: ["Because the town built a park.", "Because bridges are old.", "Because people like walking."],
    solution: "הפארק כתוב, אבל הוא לא הסיבה לסגירה. הנקודות ניתנות על ההתאמה לשאלה.",
  },
  {
    level: 3,
    topicId: "inference",
    topicTitle: "היסק קרוב",
    text: "Maya checked the clock, grabbed her bag, and ran. The classroom door was already shut.",
    ask: "What can we tell?",
    correct: "Maya was late.",
    wrong: ["Maya closed the door.", "The class was cancelled.", "Maya forgot her bag."],
    solution: "היא רצה והדלת כבר סגורה. האיחור הוא ההיסק. ביטול השיעור לא כתוב.",
  },
  {
    level: 3,
    topicId: "purpose",
    topicTitle: "תפקיד משפט",
    text: "The old theater will close in June. The last sentence of the article says: buy your tickets this week.",
    ask: "What is the purpose of the last sentence?",
    correct: "To urge readers to act soon.",
    wrong: ["To describe the building.", "To list the actors.", "To explain how a theater is built."],
    solution: "המשפט האחרון לא מתאר בניין. הוא דוחף לקנות עכשיו.",
  },
  {
    level: 4,
    topicId: "two-paragraphs",
    topicTitle: "שתי פסקאות",
    text: "For years the river flooded the market. Last spring the council built a low wall. The market stayed dry in the next storm. Some shopkeepers still want a higher wall.",
    ask: "What did the wall do in the next storm?",
    correct: "It kept the market dry.",
    wrong: ["It made the river deeper.", "It closed the market.", "It replaced the shopkeepers."],
    solution: "המשפט השלישי עונה: השוק נשאר יבש. הרצון בקיר גבוה יותר הוא דעה, לא מה שהקיר עשה.",
  },
  {
    level: 4,
    topicId: "writer-view",
    topicTitle: "עמדת הכותב",
    text: "A longer school break sounds pleasant. It is also when many students lose the habit of reading. Pleasant is not the same as useful.",
    ask: "What is the writer's view?",
    correct: "A longer break may not be useful.",
    wrong: ["Breaks should be removed completely.", "Reading is pleasant.", "Students never read."],
    solution: "הכותב מבחין בין נעים לבין מועיל. הוא לא אומר לבטל כל הפסקה.",
  },
  {
    level: 5,
    topicId: "metaphor",
    topicTitle: "דימוי",
    text: "In the poem the city is a cage. The speaker watches trains leave and never boards one.",
    ask: "What should a log say about the cage?",
    correct: "The city feels closed; the speaker does not leave.",
    wrong: ["The city is made of metal bars.", "The poem is short.", "Trains are the main rhyme."],
    solution: "דימוי אינו כלוב מברזל. הראיה היא שהוא רואה רכבות ולא עולה עליהן.",
  },
  {
    level: 5,
    topicId: "evidence",
    topicTitle: "ראיה מהטקסט",
    text: "Jonah returned the wallet because it was not his. He was late for work and lost an hour of pay.",
    ask: "Which line supports a claim that honesty had a cost?",
    correct: "He lost an hour of pay.",
    wrong: ["He returned the wallet.", "The wallet was not his.", "Jonah has a name."],
    solution: "ההחזרה מראה את המעשה. אובדן השכר הוא המחיר. טענה על מחיר צריכה את המשפט הזה.",
  },
];

export function drawReading(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 101);
  const band = PASSAGES.filter((item) => item.level === level);
  const pool = band.length ? band : PASSAGES.filter((item) => Math.abs(item.level - level) <= 1);
  const item = pick(rand, pool.length ? pool : PASSAGES);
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

const LISTENS = [
  {
    level: 1,
    topicId: "detail",
    topicTitle: "פרט שנאמר",
    script: "A: What time does the museum close? B: At five. We should leave school at four.",
    ask: "When does the museum close?",
    correct: "At five.",
    wrong: ["At four.", "At school.", "It does not close."],
    solution: "B אומר שהמוזיאון נסגר בחמש. ארבע היא שעת היציאה מבית הספר.",
  },
  {
    level: 2,
    topicId: "plan",
    topicTitle: "תוכנית",
    script: "A: Are you coming to the match? B: I can't. I have to finish my history project.",
    ask: "Why is B not coming?",
    correct: "B has to finish a project.",
    wrong: ["B does not like sport.", "The match was cancelled.", "B is already at the match."],
    solution: "I can't ואז הסיבה: פרויקט בהיסטוריה. אין כאן ביטול משחק.",
  },
  {
    level: 3,
    topicId: "opinion",
    topicTitle: "עמדה שנאמרה",
    script: "A: Should we buy the cheaper tickets? B: Yes. The view is the same, and we can save money for the train.",
    ask: "What does B think?",
    correct: "The cheaper tickets are a good idea.",
    wrong: ["The view is worse.", "They should not travel.", "Trains are free."],
    solution: "B אומר כן, ונותן שתי סיבות. זו העמדה.",
  },
  {
    level: 4,
    topicId: "imply",
    topicTitle: "מה שלא נאמר במפורש",
    script: "A: Did you hear the results? B: I don't want to talk about it. I studied for weeks.",
    ask: "How does B sound?",
    correct: "Disappointed.",
    wrong: ["Proud of a high grade.", "Unsure what a result is.", "Excited to talk."],
    solution: "הסירוב לדבר אחרי שבועות של לימוד מרמז על אכזבה. ציון גבוה לא נאמר.",
  },
  {
    level: 5,
    topicId: "speaker-purpose",
    topicTitle: "למה נאמר",
    script: "Teacher: The bus leaves at seven, not at eight. If you arrive at eight, you will miss it. Tell your group tonight.",
    ask: "Why does the teacher repeat the time?",
    correct: "To stop the group from missing the bus.",
    wrong: ["To cancel the trip.", "To teach how clocks work.", "To ask who owns a bus."],
    solution: "החזרה על השעה והבקשה לספר לקבוצה נועדו למנוע איחור. זו לא הוראת שעון.",
  },
];

export function drawListening(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 202);
  const band = LISTENS.filter((item) => item.level === Math.min(5, level));
  const item = pick(rand, band.length ? band : LISTENS);
  return mcq({
    prompt: `הטקסט שנשמע:\n${item.script}\n\n${item.ask}`,
    correct: item.correct,
    wrong: item.wrong,
    solution: item.solution,
    level: item.level,
    topicId: item.topicId,
    topicTitle: item.topicTitle,
  });
}

const WRITING = [
  {
    level: 1,
    topicId: "task",
    topicTitle: "מענה למשימה",
    prompt: "המשימה: Should students have a longer break? איזו פתיחה עונה?",
    correct: "Students should have a longer break, for two reasons.",
    wrong: ["Break is a useful word.", "School starts in the morning.", "I know many English words."],
    solution: "הפתיחה חייבת לענות על השאלה. אוצר מילים בלי עמדה לא עונה.",
  },
  {
    level: 2,
    topicId: "reasons",
    topicTitle: "שתי סיבות",
    prompt: "יש עמדה וסיבה אחת, בלי סיבה שנייה ובלי סיום. מה חסר לציון התוכן?",
    correct: "סיבה שנייה ומשפט סיום",
    wrong: ["עוד חמש מילים קשות", "כותרת", "תאריך"],
    solution: "המחוון מחפש עמדה, שתי סיבות, וסיום.",
  },
  {
    level: 3,
    topicId: "length",
    topicTitle: "אורך",
    prompt: "כמה מילים מבקשים בערך במטלת מודול G?",
    correct: "120 עד 140",
    wrong: ["20 עד 30", "400", "אין הגבלה"],
    solution: "המטלה היא חיבור קצר בטווח הזה.",
  },
  {
    level: 4,
    topicId: "link",
    topicTitle: "קישור",
    prompt: "איזה משפט מקשר סיבה שנייה כמו שמצפים בחיבור?",
    correct: "Another reason is that students return to class more focused.",
    wrong: ["Nice words are important.", "The end.", "School is a noun."],
    solution: "Another reason פותח את הסיבה השנייה וממשיך את העמדה.",
  },
  {
    level: 5,
    topicId: "close",
    topicTitle: "סיום",
    prompt: "איזה סיום סוגר את המשימה, ולא פותח נושא חדש?",
    correct: "For these two reasons, the break should be longer.",
    wrong: ["Phones are also a problem.", "I like pizza.", "Words have many meanings."],
    solution: "הסיום חוזר אל העמדה ואל שתי הסיבות. נושא חדש בסוף לא נספר כסיום.",
  },
];

export function drawWriting(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 303);
  const band = WRITING.filter((item) => item.level === Math.min(5, level));
  const item = pick(rand, band.length ? band : WRITING);
  return mcq({
    prompt: item.prompt,
    correct: item.correct,
    wrong: item.wrong,
    solution: item.solution,
    level: item.level,
    topicId: item.topicId,
    topicTitle: item.topicTitle,
  });
}

const ORAL = [
  {
    level: 1,
    topicId: "answer",
    topicTitle: "מענה ישיר",
    prompt: "השאלה: What do you do after school? איזו תשובה עונה?",
    correct: "I do my homework, and then I walk my dog.",
    wrong: ["School is a building.", "Yes.", "I have finished English."],
    solution: "יש מענה ל-what ופרט אחד. Yes לבד לא עונה.",
  },
  {
    level: 2,
    topicId: "on-topic",
    topicTitle: "נשארים בשאלה",
    prompt: "נשאלת על תחביב וענית על מזג האוויר. מה קורה לציון?",
    correct: "יורד, כי לא נענית לשאלה",
    wrong: ["עולה, כי דיברת", "לא משתנה", "עולה אם המשפט ארוך"],
    solution: "בעל פה נמדד על מענה לשאלה שנשאלה.",
  },
  {
    level: 3,
    topicId: "detail",
    topicTitle: "פרט אחד",
    prompt: "אחרי I like basketball, מה מוסיף פרט בלי לברוח מהשאלה?",
    correct: "I play twice a week with my brother.",
    wrong: ["Basketball is a noun.", "The weather is hot.", "I don't know."],
    solution: "הפרט מרחיב את אותה תשובה: מתי ועם מי.",
  },
  {
    level: 4,
    topicId: "follow",
    topicTitle: "שאלת המשך",
    prompt: "הבוחן אמר שהוא רץ בבוקר. מה מקדם את השיח?",
    correct: "How often do you run?",
    wrong: ["Okay.", "Running is a noun.", "I have finished."],
    solution: "שאלת המשך על מה שנאמר פותחת תור. Okay סוגר.",
  },
  {
    level: 5,
    topicId: "order",
    topicTitle: "קודם עונים",
    prompt: "מתי לא שואלים שאלת המשך?",
    correct: "לפני שענית על מה שנשאלת",
    wrong: ["אחרי משפט תשובה מלא", "כשהבוחן סיפר פרט", "כשנגמר הרעיון שלך"],
    solution: "קודם המענה. שאלה במקום תשובה לא סוגרת את מה שנשאל.",
  },
];

export function drawOral(seed: number, level: number): Drawn {
  const item = ORAL.find((row) => row.level === Math.min(5, level)) ?? ORAL[0]!;
  void irand(makeRng(seed), 0, 1);
  return mcq({
    prompt: item.prompt,
    correct: item.correct,
    wrong: item.wrong,
    solution: item.solution,
    level: item.level,
    topicId: item.topicId,
    topicTitle: item.topicTitle,
  });
}

const LIT = [
  {
    level: 1,
    topicId: "story-log",
    topicTitle: "לוג על סיפור",
    prompt: "מה חייב להופיע ברישום על סיפור כדי שיהיה ציון?",
    correct: "מה הדמות עשתה, ולמה",
    wrong: ["רק שם הסופר", "רשימת מילים חדשות", "האם הסיפור קצר"],
    solution: "הלוג נמדד על מעשה ומניע.",
  },
  {
    level: 2,
    topicId: "story-log",
    topicTitle: "לוג על סיפור",
    prompt: "דמות מחזירה ארנק. איזה משפט מתאים ללוג?",
    correct: "היא החזירה את הארנק כי הוא לא שלה.",
    wrong: ["הסיפור ארוך.", "יש בו מילים קשות.", "הסופר גר בעיר."],
    solution: "המשפט קושר מעשה לסיבה.",
  },
  {
    level: 3,
    topicId: "poem",
    topicTitle: "לוג על שיר",
    prompt: "בשיר, the city is a cage. מה רושמים?",
    correct: "העיר מתוארת כמו מקום סגור, בלי יציאה.",
    wrong: ["העיר עשויה מברזל.", "יש בשיר חרוז.", "השיר קצר."],
    solution: "מסבירים מה הדימוי עושה, לא מעתיקים אותו כעובדה.",
  },
  {
    level: 4,
    topicId: "report",
    topicTitle: "דוח קריאה",
    prompt: "איזה דוח עומד במבנה?",
    correct: "הספר מראה שחברות דורשת מחיר, כי הגיבורה מוותרת על הנסיעה.",
    wrong: ["הספר מתחיל ביום ראשון.", "יש בו 200 עמודים.", "קראתי בערב."],
    solution: "טענה ועוד ראיה מהעלילה. לא תקציר ולא מספר עמודים.",
  },
  {
    level: 5,
    topicId: "report",
    topicTitle: "דוח קריאה",
    prompt: "דוח חלש בדרך כלל כי…",
    correct: "הוא מספר את העלילה בלי טענה",
    wrong: ["הוא כתוב בעבר", "יש בו שם של דמות", "הוא לא בן אלף עמודים"],
    solution: "בלי טענה אין מה להעריך.",
  },
];

export function drawLiterature(seed: number, level: number): Drawn {
  const item = LIT.find((row) => row.level === Math.min(5, level)) ?? LIT[0]!;
  void makeRng(seed);
  return mcq({
    prompt: item.prompt,
    correct: item.correct,
    wrong: item.wrong,
    solution: item.solution,
    level: item.level,
    topicId: item.topicId,
    topicTitle: item.topicTitle,
  });
}
