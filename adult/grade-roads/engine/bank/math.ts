import { irand, makeRng, mcq, pick, type Drawn } from "./draw";

function nums(correct: number, rand: () => number): string[] {
  const pool = [correct + 1, correct - 1, correct + 2, correct * 2, correct + 3, -correct || correct + 4];
  const wrong: string[] = [];
  for (const value of pool) {
    if (value !== correct && !wrong.includes(String(value))) wrong.push(String(value));
    if (wrong.length === 3) break;
  }
  while (wrong.length < 3) wrong.push(String(correct + 5 + wrong.length + Math.floor(rand() * 3)));
  return wrong;
}

export function drawSequence(seed: number, level: number): Drawn {
  const rand = makeRng(seed);
  const a1 = irand(rand, 2, 12);
  const d = irand(rand, 2, 8) * (rand() < 0.25 ? -1 : 1);
  const n = irand(rand, 6, 12);
  const an = a1 + (n - 1) * d;
  const sn = (n * (2 * a1 + (n - 1) * d)) / 2;
  if (level <= 2) {
    return mcq({
      prompt: `סדרה חשבונית. האיבר הראשון ${a1}, וההפרש ${d}. מהו האיבר במקום ${n}?`,
      correct: String(an),
      wrong: nums(an, rand),
      solution: `האיבר ה-n הוא a1 + (n−1)·d = ${a1} + ${n - 1}·${d} = ${an}. לא מחשבים a1 + n·d.`,
      level,
      topicId: "arith-term",
      topicTitle: "איבר בסדרה חשבונית",
    });
  }
  if (level === 3) {
    return mcq({
      prompt: `סדרה חשבונית. a1 = ${a1}, d = ${d}. מה סכום ${n} האיברים הראשונים?`,
      correct: String(sn),
      wrong: nums(sn, rand),
      solution: `S_n = n/2 · (2a1 + (n−1)d) = ${n}/2 · (2·${a1} + ${n - 1}·${d}) = ${sn}.`,
      level,
      topicId: "arith-sum",
      topicTitle: "סכום סדרה חשבונית",
    });
  }
  const b1 = irand(rand, 2, 5);
  const q = pick(rand, [2, 3]);
  const m = irand(rand, 4, 6);
  const bn = b1 * q ** (m - 1);
  if (level === 4) {
    return mcq({
      prompt: `סדרה הנדסית. האיבר הראשון ${b1}, והמנה ${q}. מהו האיבר במקום ${m}?`,
      correct: String(bn),
      wrong: nums(bn, rand),
      solution: `בסדרה הנדסית כופלים, לא מחברים. a_m = ${b1} · ${q}^${m - 1} = ${bn}.`,
      level,
      topicId: "geom-term",
      topicTitle: "איבר בסדרה הנדסית",
    });
  }
  const first = a1;
  const second = a1 + d;
  return mcq({
    prompt: `שני איברים עוקבים בסדרה חשבונית: ${first} ואז ${second}. הסכום של ${n} האיברים הראשונים, כשהראשון הוא ${first}, הוא…`,
    correct: String(sn),
    wrong: nums(sn, rand),
    solution: `מההפרש בין עוקבים: d = ${second} − ${first} = ${d}. אחר כך S_${n} = ${sn}. בשאלון מחשבים את d לפני הסכום.`,
    level,
    topicId: "arith-two-step",
    topicTitle: "סדרה בשני צעדים",
  });
}

export function drawTrig(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 17);
  const triples = [
    [3, 4, 5],
    [6, 8, 10],
    [5, 12, 13],
    [8, 15, 17],
    [7, 24, 25],
  ] as const;
  const [a, b, c] = pick(rand, triples);
  if (level <= 2) {
    return mcq({
      prompt: `במשולש ישר זווית הניצבים ${a} ו-${b}. מה אורך היתר?`,
      correct: String(c),
      wrong: nums(c, rand),
      solution: `פיתגורס: ${a}² + ${b}² = ${a * a + b * b} = ${c}². היתר ${c}. לא מחברים את הניצבים.`,
      level,
      topicId: "pythagoras",
      topicTitle: "פיתגורס",
    });
  }
  if (level === 3) {
    const sin = `${a}/${c}`;
    return mcq({
      prompt: `במשולש ישר זווית, הניצב מול הזווית הוא ${a}, והיתר ${c}. מה sin של הזווית?`,
      correct: sin,
      wrong: [`${b}/${c}`, `${a}/${b}`, `${c}/${a}`],
      solution: `sin = ניצב מול / יתר = ${a}/${c}. ${b}/${c} הוא הניצב השני, ו-${c}/${a} הוא היחס ההפוך.`,
      level,
      topicId: "sin-def",
      topicTitle: "הגדרת סינוס",
    });
  }
  const angle = pick(rand, [30, 45, 60]);
  const value = angle === 30 ? "1/2" : angle === 45 ? "√2/2" : "√3/2";
  const wrong = angle === 30 ? ["√3/2", "√2/2", "1"] : angle === 45 ? ["1/2", "√3/2", "1"] : ["1/2", "√2/2", "√3"];
  if (level === 4) {
    return mcq({
      prompt: `מה הערך של sin ${angle}°?`,
      correct: value,
      wrong,
      solution: `הערכים הקבועים בשאלון: sin 30 = 1/2, sin 45 = √2/2, sin 60 = √3/2. כאן ${value}.`,
      level,
      topicId: "special-angles",
      topicTitle: "זוויות מיוחדות",
    });
  }
  return mcq({
    prompt: `במשולש ישר זווית היתר ${c} והניצב שמול הזווית ${a}. אחר כך שואלים את אורך הניצב השני. מהו?`,
    correct: String(b),
    wrong: nums(b, rand),
    solution: `קודם מזהים יתר ${c}. הניצב השני מפיתגורס: √(${c}² − ${a}²) = ${b}. sin לבד לא נותן את האורך אם לא כופלים ביתר.`,
    level,
    topicId: "trig-two-step",
    topicTitle: "טריגונומטריה בשני צעדים",
  });
}

export function drawQuadratic(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 29);
  const s = irand(rand, -4, 5) || 1;
  const axis = s;
  const a = pick(rand, [1, 2, -1]);
  const vertexY = irand(rand, -3, 6);
  if (level <= 2) {
    const x = irand(rand, -2, 4);
    const y = a * (x - s) ** 2 + vertexY;
    return mcq({
      prompt: `f(x) = ${a}(x − ${s})² + ${vertexY}. מה f(${x})?`,
      correct: String(y),
      wrong: nums(y, rand),
      solution: `מציבים בסוגריים לפני החזקה: ${a}·(${x} − ${s})² + ${vertexY} = ${y}.`,
      level,
      topicId: "quad-value",
      topicTitle: "הצבה בפרבולה",
    });
  }
  if (level <= 4) {
    return mcq({
      prompt: `f(x) = ${a}(x − ${s})² + ${vertexY}. מה נקודת הקיצון?`,
      correct: `(${axis}, ${vertexY})`,
      wrong: [`(${axis}, ${a})`, `(${vertexY}, ${axis})`, `(0, ${vertexY})`],
      solution: `בכתיב הקודקוד (x − ${s})² הקודקוד הוא x = ${s}, וערך הפונקציה שם ${vertexY}. הסימן של ${a} אומר אם זה מינימום או מקסימום, לא את מקום ה-x.`,
      level,
      topicId: "quad-vertex",
      topicTitle: "קודקוד",
    });
  }
  const root1 = s;
  const root2 = s + irand(rand, 2, 5);
  const sum = root1 + root2;
  const prod = root1 * root2;
  return mcq({
    prompt: `למשוואה x² − ${sum}x + ${prod} = 0 שני שורשים. מהם?`,
    correct: `${root1} ו-${root2}`,
    wrong: [`${sum} ו-${prod}`, `${root1} ו-${sum}`, `0 ו-${prod}`],
    solution: `סכום השורשים ${sum} ומכפלה ${prod}. הזוג שמקיים את שניהם הוא ${root1} ו-${root2}. אפשר גם לפרק (x − ${root1})(x − ${root2}).`,
    level,
    topicId: "quad-roots",
    topicTitle: "שורשי פרבולה",
  });
}

export function drawDerivative(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 41);
  const a = irand(rand, 1, 4);
  const b = irand(rand, -5, 6);
  const c = irand(rand, -4, 5);
  const x = irand(rand, -2, 4);
  if (level <= 2) {
    const slope = 2 * a * x + b;
    return mcq({
      prompt: `f(x) = ${a}x² + ${b}x + ${c}. מה שיפוע המשיק ב-x = ${x}?`,
      correct: String(slope),
      wrong: nums(slope, rand),
      solution: `f'(x) = ${2 * a}x + ${b}. ב-x = ${x} השיפוע ${slope}. לא מציבים את x בפונקציה עצמה כששואלים על שיפוע.`,
      level,
      topicId: "deriv-point",
      topicTitle: "שיפוע בנקודה",
    });
  }
  if (level === 3) {
    const crit = b === 0 ? 0 : -b / (2 * a);
    const label = Number.isInteger(crit) ? String(crit) : String(Math.round(crit * 100) / 100);
    const shown = Number.isInteger(-b / (2 * a)) ? -b / (2 * a) : null;
    if (shown === null) {
      const aa = 1;
      const bb = irand(rand, 1, 5) * 2;
      const point = -bb / 2;
      return mcq({
        prompt: `f(x) = ${aa}x² + ${bb}x. באיזה x יש נקודת קיצון?`,
        correct: String(point),
        wrong: nums(point, rand),
        solution: `f'(x) = ${2 * aa}x + ${bb} = 0, לכן x = ${point}.`,
        level,
        topicId: "critical",
        topicTitle: "נקודת קיצון",
      });
    }
    return mcq({
      prompt: `f(x) = ${a}x² + ${b}x + ${c}. באיזה x יש נקודת קיצון?`,
      correct: label,
      wrong: nums(Number(label), rand),
      solution: `גוזרים: f'(x) = ${2 * a}x + ${b} = 0, לכן x = ${label}.`,
      level,
      topicId: "critical",
      topicTitle: "נקודת קיצון",
    });
  }
  const p = irand(rand, 1, 4);
  const q = p + irand(rand, 1, 4);
  const A = 1;
  const B = -(p + q);
  const C = p * q;
  if (level === 4) {
    return mcq({
      prompt: `f'(x) = (x − ${p})(x − ${q}). באילו ערכי x השיפוע מתאפס?`,
      correct: `${p} ו-${q}`,
      wrong: [`${-B} ו-${C}`, `${p + q} בלבד`, `0 ו-${p}`],
      solution: `הנגזרת מתאפסת בשורשים שלה: x = ${p} ו-x = ${q}. שם ייתכנו קיצון. הפולינום הוא x² ${B >= 0 ? "+" : ""}${B}x + ${C}, אבל לא צריך לפתוח כדי למצוא את האפסים.`,
      level,
      topicId: "deriv-roots",
      topicTitle: "אפסי הנגזרת",
    });
  }
  const slope = 2 * a * x + b;
  const y = a * x * x + b * x + c;
  return mcq({
    prompt: `f(x) = ${a}x² + ${b}x + ${c}. בנקודה x = ${x} הערך הוא ${y}. מה שיפוע המשיק באותה נקודה?`,
    correct: String(slope),
    wrong: [String(y), String(y + slope), String(a)],
    solution: `${y} הוא ערך הפונקציה, לא השיפוע. השיפוע הוא f'(${x}) = ${2 * a}·${x} + ${b} = ${slope}.`,
    level,
    topicId: "value-vs-slope",
    topicTitle: "ערך מול שיפוע",
  });
}

export function drawIntegral(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 53);
  const a = pick(rand, [2, 4, 6]);
  const b = irand(rand, 1, 6);
  const k = irand(rand, 1, 5);
  const area = (a / 2) * k * k + b * k;
  if (level <= 3) {
    return mcq({
      prompt: `חשבו את האינטגרל של ${a}x + ${b} מ-0 עד ${k}.`,
      correct: String(area),
      wrong: nums(area, rand),
      solution: `קודם פונקציה קדומה: ${a / 2}x² + ${b}x. מציבים ${k} ומחסרים את 0: ${area}.`,
      level,
      topicId: "def-integral",
      topicTitle: "אינטגרל מסוים",
    });
  }
  const width = irand(rand, 2, 6);
  const height = irand(rand, 2, 8);
  const rect = width * height;
  return mcq({
    prompt: `המהירות קבועה ${height} מטר לשנייה במשך ${width} שניות, והמיקום בזמן 0 הוא 0. מה המיקום בסוף?`,
    correct: String(rect),
    wrong: nums(rect, rand),
    solution: `מיקום הוא אינטגרל של מהירות. במהירות קבועה זה בסיס כפול גובה: ${width}·${height} = ${rect}.`,
    level,
    topicId: "area-motion",
    topicTitle: "שטח כהעתק",
  });
}

export function drawExp(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 67);
  const base = pick(rand, [2, 3]);
  const exp = irand(rand, 2, 5);
  const value = base ** exp;
  if (level <= 2) {
    return mcq({
      prompt: `חשבו ${base}^${exp}.`,
      correct: String(value),
      wrong: nums(value, rand),
      solution: `${base}^${exp} = ${value}. חזקה היא כפל חוזר, לא ${base}·${exp}.`,
      level,
      topicId: "exp-value",
      topicTitle: "חזקה",
    });
  }
  if (level <= 4) {
    return mcq({
      prompt: `log_${base}(${value}) = ?`,
      correct: String(exp),
      wrong: [String(value), String(base), String(exp + 1)],
      solution: `הלוגריתם שואל לאיזו חזקה מעלים את ${base} כדי לקבל ${value}. התשובה ${exp}.`,
      level,
      topicId: "log",
      topicTitle: "לוגריתם",
    });
  }
  const t = irand(rand, 2, 4);
  const start = irand(rand, 2, 5);
  const grown = start * 2 ** t;
  return mcq({
    prompt: `אוכלוסייה מתחילה ב-${start} ומוכפלת בכל שנה. כמה פרטים אחרי ${t} שנים?`,
    correct: String(grown),
    wrong: nums(grown, rand),
    solution: `הכפלה בכל שנה היא ${start} · 2^${t} = ${grown}, לא ${start} + ${t}.`,
    level,
    topicId: "exp-growth",
    topicTitle: "גידול מעריכי",
  });
}

export function drawProbability(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 71);
  const red = irand(rand, 2, 6);
  const blue = irand(rand, 2, 6);
  const total = red + blue;
  if (level <= 3) {
    return mcq({
      prompt: `בשק ${red} כדורים אדומים ו-${blue} כחולים. מוציאים אחד. מה ההסתברות לאדום?`,
      correct: `${red}/${total}`,
      wrong: [`${red}/${blue}`, `${blue}/${total}`, `${total}/${red}`],
      solution: `מונים מתאימים חלקי כל המקרים: ${red}/${total}. לא מחלקים רק בכחולים.`,
      level,
      topicId: "simple-p",
      topicTitle: "הסתברות אחידה",
    });
  }
  const pRedSecond = red * (red - 1);
  const pTotal = total * (total - 1);
  return mcq({
    prompt: `בשק ${red} אדומים ו-${blue} כחולים. מוציאים שניים בלי החזרה. מה ההסתברות ששניהם אדומים?`,
    correct: `${pRedSecond}/${pTotal}`,
    wrong: [`${red}/${total}`, `${red}/${blue}`, `${pRedSecond}/${red}`],
    solution: `בלי החזרה: (${red}/${total}) · (${red - 1}/${total - 1}) = ${pRedSecond}/${pTotal}. ההסתברות של כדור אחד לא מספיקה.`,
    level,
    topicId: "no-replace",
    topicTitle: "בלי החזרה",
  });
}

export function drawMathCapstone(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 83);
  const a = irand(rand, 1, 3);
  const d = irand(rand, 1, 4);
  const n = irand(rand, 3, 6);
  const an = a + (n - 1) * d;
  const slope = 2 * an;
  if (level < 4) {
    return drawSequence(seed, level);
  }
  return mcq({
    prompt: `בסדרה חשבונית a1 = ${a} ו-d = ${d}. האיבר במקום ${n} הוא המקדם של x² בפונקציה f(x) = a_n·x². מה שיפוע המשיק ל-f ב-x = 1?`,
    correct: String(slope),
    wrong: nums(slope, rand),
    solution: `קודם האיבר: a_${n} = ${a} + ${n - 1}·${d} = ${an}. אז f(x) = ${an}x², ו-f'(x) = ${slope}x. ב-x = 1 השיפוע ${slope}. שאלה מורכבת בשאלון נפתרת לפי הסדר הזה, לא בקפיצה למספר.`,
    level,
    topicId: "capstone",
    topicTitle: "שאלה מורכבת",
  });
}
