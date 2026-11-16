import { irand, makeRng, mcq, pick, type Drawn } from "./draw";

function near(correct: number, rand: () => number): string[] {
  const pool = [correct + 1, correct - 1, correct * 2, correct + 2, Math.abs(correct - 3)];
  const wrong: string[] = [];
  for (const value of pool) {
    const label = String(value);
    if (value !== correct && !wrong.includes(label)) wrong.push(label);
  }
  while (wrong.length < 3) wrong.push(String(correct + 4 + wrong.length + Math.floor(rand() * 2)));
  return wrong;
}

export function drawKinematics(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 3);
  const v = irand(rand, 2, 12);
  const t = irand(rand, 2, 10);
  const s = v * t;
  if (level <= 2) {
    return mcq({
      prompt: `גוף נע במהירות קבועה ${v} מטר לשנייה במשך ${t} שניות. מה הדרך?`,
      correct: `${s} מטר`,
      wrong: near(s, rand).map((item) => `${item} מטר`),
      solution: `בלי תאוצה s = v·t = ${v}·${t} = ${s}. לא מחברים מהירות וזמן.`,
      level,
      topicId: "const-v",
      topicTitle: "מהירות קבועה",
    });
  }
  const a = pick(rand, [2, 3, 4, 5]);
  const tt = pick(rand, [2, 4, 5]);
  const vv = a * tt;
  const ss = 0.5 * a * tt * tt;
  if (level === 3) {
    return mcq({
      prompt: `יוצאים ממצב מנוחה בתאוצה ${a} מטר לשנייה בריבוע במשך ${tt} שניות. מה המהירות בסוף?`,
      correct: `${vv} מטר לשנייה`,
      wrong: near(vv, rand).map((item) => `${item} מטר לשנייה`),
      solution: `v = v0 + at = 0 + ${a}·${tt} = ${vv}. הדרך לא נדרשת כאן.`,
      level,
      topicId: "accel-v",
      topicTitle: "תאוצה ומהירות",
    });
  }
  return mcq({
    prompt: `ממצב מנוחה, תאוצה ${a} מטר לשנייה בריבוע, במשך ${tt} שניות. מה הדרך?`,
    correct: `${ss} מטר`,
    wrong: [`${vv} מטר`, `${a * tt * tt} מטר`, `${a + tt} מטר`],
    solution: `s = v0·t + ½at² = ½·${a}·${tt}² = ${ss}. ${vv} הוא המהירות בסוף, לא הדרך. בלי החצי מנפחים את הדרך.`,
    level,
    topicId: "accel-s",
    topicTitle: "דרך עם תאוצה",
  });
}

export function drawNewton(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 9);
  const m = irand(rand, 2, 8);
  const a = irand(rand, 2, 6);
  const f = m * a;
  if (level <= 3) {
    return mcq({
      prompt: `מסה ${m} ק״ג נעה בתאוצה ${a} מטר לשנייה בריבוע. מה הכוח השקול?`,
      correct: `${f} ניוטון`,
      wrong: near(f, rand).map((item) => `${item} ניוטון`),
      solution: `החוק השני: F = ma = ${m}·${a} = ${f} ניוטון. היחידה ניוטון, לא ק״ג.`,
      level,
      topicId: "f-ma",
      topicTitle: "החוק השני",
    });
  }
  const big = irand(rand, 8, 16);
  const small = irand(rand, 2, big - 2);
  const net = big - small;
  return mcq({
    prompt: `שני כוחות הפוכים על אותו גוף: ${big} ניוטון ו-${small} ניוטון. מה גודל השקול?`,
    correct: `${net} ניוטון`,
    wrong: [`${big + small} ניוטון`, `${big} ניוטון`, `${small} ניוטון`],
    solution: `הפוכים: מחסרים. ${big} − ${small} = ${net} בכיוון הכוח הגדול. סכום ${big + small} היה נכון רק אם היו באותו כיוון.`,
    level,
    topicId: "net-force",
    topicTitle: "כוח שקול",
  });
}

export function drawEnergy(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 11);
  const pairs = [
    [5, 10],
    [20, 20],
    [45, 30],
  ] as const;
  const [h, v] = pick(rand, pairs);
  const m = pick(rand, [2, 4, 5]);
  if (level <= 3) {
    return mcq({
      prompt: `גוף נופל ממנוחה מגובה ${h} מטר. g = 10. מה מהירותו למטה, בלי חיכוך?`,
      correct: `${v} מטר לשנייה`,
      wrong: near(v, rand).map((item) => `${item} מטר לשנייה`),
      solution: `mgh = ½mv², המסה מצטמצמת. 10·${h} = ½v², לכן v² = ${2 * 10 * h}, v = ${v}.`,
      level,
      topicId: "mgh",
      topicTitle: "אנרגיה מכנית",
    });
  }
  const ke = 0.5 * m * v * v;
  return mcq({
    prompt: `מסה ${m} ק״ג במהירות ${v} מטר לשנייה. מה האנרגיה הקינטית?`,
    correct: `${ke} ג׳ול`,
    wrong: near(ke, rand).map((item) => `${item} ג׳ול`),
    solution: `E = ½mv² = ½·${m}·${v}² = ${ke}. בלי החצי זו לא האנרגיה.`,
    level,
    topicId: "kinetic",
    topicTitle: "אנרגיה קינטית",
  });
}

export function drawOhm(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 13);
  const r = pick(rand, [2, 4, 5, 6]);
  const i = irand(rand, 2, 6);
  const volts = i * r;
  if (level <= 3) {
    return mcq({
      prompt: `מתח ${volts} וולט על נגד של ${r} אוהם. מה הזרם?`,
      correct: `${i} אמפר`,
      wrong: near(i, rand).map((item) => `${item} אמפר`),
      solution: `I = V/R = ${volts}/${r} = ${i} אמפר.`,
      level,
      topicId: "ohm",
      topicTitle: "חוק אום",
    });
  }
  const r2 = pick(rand, [2, 3, 4, 5]);
  const sum = r + r2;
  return mcq({
    prompt: `שני נגדים בטור: ${r} אוהם ו-${r2} אוהם. מה ההתנגדות הכוללת?`,
    correct: `${sum} אוהם`,
    wrong: [`${r * r2} אוהם`, `${Math.min(r, r2)} אוהם`, `${(r * r2) / (r + r2)} אוהם`],
    solution: `בטור מחברים: ${r} + ${r2} = ${sum}. ${(r * r2) / (r + r2)} היה נכון למקביל, לא לטור.`,
    level,
    topicId: "series",
    topicTitle: "נגדים בטור",
  });
}

export function drawCircuit(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 19);
  const r1 = pick(rand, [2, 4, 6]);
  const r2 = pick(rand, [3, 6, 12]);
  const parallel = (r1 * r2) / (r1 + r2);
  const shown = Number.isInteger(parallel) ? String(parallel) : String(parallel);
  if (level <= 3) {
    return mcq({
      prompt: `בטור, הזרם בשני הנגדים…`,
      correct: "זהה",
      wrong: ["מתחלק חצי חצי תמיד", "גדול יותר בנגד הקטן", "אפס באחד מהם"],
      solution: `בטור אין פיצול. אותו זרם עובר בשני הנגדים. המתח הוא זה שמתחלק.`,
      level,
      topicId: "series-current",
      topicTitle: "זרם בטור",
    });
  }
  return mcq({
    prompt: `שני נגדים במקביל, ${r1} אוהם ו-${r2} אוהם. מה ההתנגדות השקולה?`,
    correct: `${shown} אוהם`,
    wrong: [`${r1 + r2} אוהם`, `${r1 * r2} אוהם`, `${Math.max(r1, r2)} אוהם`],
    solution: `במקביל 1/R = 1/${r1} + 1/${r2}, לכן R = ${shown}. סכום ${r1 + r2} הוא טור.`,
    level,
    topicId: "parallel",
    topicTitle: "נגדים במקביל",
  });
}

export function drawPhoton(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 23);
  const options = [
    { lambda: 620, e: 2 },
    { lambda: 310, e: 4 },
    { lambda: 248, e: 5 },
  ];
  const row = pick(rand, options);
  if (level <= 2) {
    return mcq({
      prompt: `מה מעלה את אנרגיית הפוטון הבודד?`,
      correct: "תדירות גבוהה יותר",
      wrong: ["אור חזק יותר", "יותר פוטונים", "מרחק גדול יותר מהמקור"],
      solution: `E = hf. העוצמה משנה כמה פוטונים יש, לא את האנרגיה של אחד מהם.`,
      level,
      topicId: "photon-e",
      topicTitle: "אנרגיית פוטון",
    });
  }
  if (level === 3) {
    return mcq({
      prompt: `השתמשו בקירוב E (באלקטרון־וולט) = 1240 / λ (בננומטר). מה אנרגיית פוטון באורך גל ${row.lambda} ננומטר?`,
      correct: `${row.e} eV`,
      wrong: [`${row.lambda} eV`, `${row.e * 2} eV`, `${row.e + 3} eV`],
      solution: `1240 / ${row.lambda} = ${row.e}. אורך הגל עצמו אינו האנרגיה.`,
      level,
      topicId: "e-lambda",
      topicTitle: "אנרגיה מאורך גל",
    });
  }
  const work = 1;
  const ke = row.e - work;
  return mcq({
    prompt: `פוטון של ${row.e} eV פוגע במתכת שפונקציית העבודה שלה ${work} eV. מה האנרגיה הקינטית המרבית של האלקטרון?`,
    correct: `${ke} eV`,
    wrong: [`${row.e} eV`, `${row.e + work} eV`, `${work} eV`],
    solution: `KE = E − W = ${row.e} − ${work} = ${ke}. אם E היה קטן מ-W, לא היה נפלט אלקטרון.`,
    level,
    topicId: "photoelectric",
    topicTitle: "האפקט הפוטואלקטרי",
  });
}

export function drawAtom(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 31);
  const high = irand(rand, 3, 6);
  const low = irand(rand, 1, high - 1);
  if (level <= 3) {
    return mcq({
      prompt: `אלקטרון יורד מרמה ${high} לרמה ${low}. מה קורה?`,
      correct: "האטום פולט פוטון",
      wrong: ["האטום בולע פוטון בהכרח", "הגרעין מתפרק", "לא משתנה דבר, כי המטען זהה"],
      solution: `ירידת רמה משחררת את הפרש האנרגיה כפוטון. בליעה היא המעבר ההפוך, כלפי מעלה.`,
      level,
      topicId: "emission",
      topicTitle: "פליטה ובליעה",
    });
  }
  return mcq({
    prompt: `פוטון נבלע והאלקטרון עבר מרמה ${low} לרמה ${high}. מה זה אומר על אנרגיית הפוטון?`,
    correct: "היא שווה להפרש בין הרמות",
    wrong: ["היא תמיד גדולה יותר ככל שהאור חזק", "היא אפס כי האלקטרון נשאר באטום", "היא תלויה רק במספר הפרוטונים"],
    solution: `בליעה מתרחשת כשאנרגיית הפוטון מתאימה להפרש שבין רמה ${low} לרמה ${high}. עוצמה לא משנה את גודל המדרגה.`,
    level,
    topicId: "absorption",
    topicTitle: "בליעה לפי הפרש",
  });
}

export function drawLab(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 37);
  const a = irand(rand, 8, 15);
  const b = a + pick(rand, [2, 4]);
  const mean = (a + b) / 2;
  if (level <= 2) {
    return mcq({
      prompt: `איזו תוצאה אפשר לרשום בטבלה?`,
      correct: `${a}.0 ס״מ, נמדד שלוש פעמים`,
      wrong: ["בערך ארוך", `${a} בלי יחידה`, "הקו נראה ישר"],
      solution: `מדידה כוללת מספר, יחידה, וחזרה. בלי זה אין מה לחשב ציון על הניסוי.`,
      level,
      topicId: "measure",
      topicTitle: "מדידה",
    });
  }
  if (level === 3) {
    return mcq({
      prompt: `שתי מדידות: ${a}.0 ס״מ ו-${b}.0 ס״מ. מה הממוצע?`,
      correct: `${mean} ס״מ`,
      wrong: [`${b}.0 ס״מ`, `${a + b} ס״מ`, `${b - a} ס״מ`],
      solution: `(${a} + ${b}) / 2 = ${mean}. לא בוחרים את הגדולה ולא מחברים.`,
      level,
      topicId: "mean",
      topicTitle: "ממוצע",
    });
  }
  const rise = irand(rand, 4, 12);
  const run = pick(rand, [2, 4]);
  const slope = rise / run;
  return mcq({
    prompt: `על גרף, כש-x גדל ב-${run} היחידות, y גדל ב-${rise}. מה השיפוע?`,
    correct: String(slope),
    wrong: [String(rise), String(run), String(rise * run)],
    solution: `שיפוע = Δy / Δx = ${rise}/${run} = ${slope}. ${rise} לבד הוא הפרש, לא שיפוע.`,
    level,
    topicId: "slope",
    topicTitle: "שיפוע גרף",
  });
}

export function drawPhysicsCapstone(seed: number, level: number): Drawn {
  const rand = makeRng(seed + 43);
  const m = pick(rand, [2, 4, 5]);
  const a = pick(rand, [2, 3]);
  const t = pick(rand, [2, 4]);
  const f = m * a;
  const s = 0.5 * a * t * t;
  if (level < 4) return drawKinematics(seed, level);
  return mcq({
    prompt: `מסה ${m} ק״ג יוצאת ממנוחה. הכוח השקול ${f} ניוטון למשך ${t} שניות. מה הדרך?`,
    correct: `${s} מטר`,
    wrong: [`${f} מטר`, `${a} מטר`, `${m * t} מטר`],
    solution: `קודם תאוצה מהחוק השני: a = F/m = ${f}/${m} = ${a}. אחר כך דרך ממנוחה: s = ½at² = ½·${a}·${t}² = ${s}. ${f} הוא כוח, לא דרך.`,
    level,
    topicId: "mech-chain",
    topicTitle: "שרשרת מכניקה",
  });
}
