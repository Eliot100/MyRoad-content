import {
  drawAgreement,
  drawArabicReading,
  drawArabicVerb,
  drawArabicVocab,
  drawPress,
} from "./bank/arabic";
import type { Drawn } from "./bank/draw";
import {
  drawListening,
  drawLiterature,
  drawOral,
  drawReading,
  drawVocab,
  drawWriting,
} from "./bank/english";
import {
  drawDerivative,
  drawExp,
  drawIntegral,
  drawMathCapstone,
  drawProbability,
  drawQuadratic,
  drawSequence,
  drawTrig,
} from "./bank/math";
import {
  drawAtom,
  drawCircuit,
  drawEnergy,
  drawKinematics,
  drawLab,
  drawNewton,
  drawOhm,
  drawPhoton,
  drawPhysicsCapstone,
} from "./bank/physics";
import { AR_TOPICS, AR_WORDS } from "./bank/vocab-ar";
import { EN_TOPICS, EN_WORDS } from "./bank/vocab-en";

export type { Drawn };

export type SkillStat = {
  seen: number;
  correct: number;
  levels: Record<string, { seen: number; correct: number }>;
  topics: Record<string, { seen: number; correct: number }>;
};

export type Practice = {
  id: string;
  title: string;
  kind: "vocab" | "generator";
  /** Attempts that count as prolonged practice for this skill. */
  target: number;
  topics: { id: string; title: string }[];
  levels: { level: number; teaches: string }[];
  draw: (seed: number, level: number) => Drawn;
};

const LEVELS = [
  { level: 1, teaches: "צעד אחד, מספרים נוחים" },
  { level: 2, teaches: "אותו נושא, בלי רמז מיותר" },
  { level: 3, teaches: "המהלך שהשאלון באמת נותן עליו נקודות" },
  { level: 4, teaches: "מסיח שנראה נכון" },
  { level: 5, teaches: "שרשרת: שני צעדים מהחומר" },
];

function spec(
  id: string,
  title: string,
  kind: Practice["kind"],
  target: number,
  topics: { id: string; title: string }[],
  draw: Practice["draw"],
  levels: Practice["levels"] = LEVELS,
): Practice {
  return { id, title, kind, target, topics, levels, draw };
}

export const PRACTICE: Record<string, Practice> = {
  "en-e-read": spec("en-e-read", "קריאה", "generator", 24, [
    { id: "cause", title: "סיבה מפורשת" },
    { id: "pronoun", title: "כינוי" },
    { id: "not-the-distractor", title: "פרט שלא נשאל" },
    { id: "inference", title: "היסק" },
  ], drawReading),
  "en-e-vocab": spec("en-e-vocab", "אוצר מילים", "vocab", 48, EN_TOPICS, drawVocab),
  "en-f-lit": spec("en-f-lit", "ספרות", "generator", 20, [
    { id: "story-log", title: "לוג סיפור" },
    { id: "poem", title: "לוג שיר" },
    { id: "report", title: "דוח קריאה" },
  ], drawLiterature),
  "en-g-read": spec("en-g-read", "קריאה ארוכה", "generator", 24, [
    { id: "two-paragraphs", title: "שתי פסקאות" },
    { id: "writer-view", title: "עמדת כותב" },
    { id: "evidence", title: "ראיה" },
    { id: "purpose", title: "תפקיד משפט" },
  ], drawReading),
  "en-g-write": spec("en-g-write", "כתיבה", "generator", 20, [
    { id: "task", title: "מענה למשימה" },
    { id: "reasons", title: "שתי סיבות" },
    { id: "length", title: "אורך" },
    { id: "link", title: "קישור" },
    { id: "close", title: "סיום" },
  ], drawWriting),
  "en-oral-listen": spec("en-oral-listen", "הבנת הנשמע", "generator", 20, [
    { id: "detail", title: "פרט" },
    { id: "plan", title: "תוכנית" },
    { id: "opinion", title: "עמדה" },
    { id: "imply", title: "רמיזה" },
    { id: "speaker-purpose", title: "כוונת הדובר" },
  ], drawListening),
  "en-oral-talk": spec("en-oral-talk", "שיח", "generator", 16, [
    { id: "answer", title: "מענה" },
    { id: "on-topic", title: "על השאלה" },
    { id: "detail", title: "פרט" },
    { id: "follow", title: "שאלת המשך" },
    { id: "order", title: "סדר" },
  ], drawOral),
  "ma-seq": spec("ma-seq", "סדרות", "generator", 30, [
    { id: "arith-term", title: "איבר חשבוני" },
    { id: "arith-sum", title: "סכום" },
    { id: "geom-term", title: "איבר הנדסי" },
    { id: "arith-two-step", title: "שני צעדים" },
  ], drawSequence),
  "ma-trig": spec("ma-trig", "טריגונומטריה", "generator", 30, [
    { id: "pythagoras", title: "פיתגורס" },
    { id: "sin-def", title: "סינוס" },
    { id: "special-angles", title: "זוויות מיוחדות" },
    { id: "trig-two-step", title: "שני צעדים" },
  ], drawTrig),
  "ma-quad": spec("ma-quad", "פרבולה", "generator", 24, [
    { id: "quad-value", title: "הצבה" },
    { id: "quad-vertex", title: "קודקוד" },
    { id: "quad-roots", title: "שורשים" },
  ], drawQuadratic),
  "ma-deriv": spec("ma-deriv", "נגזרת", "generator", 30, [
    { id: "deriv-point", title: "שיפוע בנקודה" },
    { id: "critical", title: "קיצון" },
    { id: "deriv-roots", title: "אפסי נגזרת" },
    { id: "value-vs-slope", title: "ערך מול שיפוע" },
  ], drawDerivative),
  "ma-int": spec("ma-int", "אינטגרל", "generator", 24, [
    { id: "def-integral", title: "אינטגרל מסוים" },
    { id: "area-motion", title: "שטח כהעתק" },
  ], drawIntegral),
  "ma-exp": spec("ma-exp", "חזקה ולוג", "generator", 24, [
    { id: "exp-value", title: "חזקה" },
    { id: "log", title: "לוגריתם" },
    { id: "exp-growth", title: "גידול" },
  ], drawExp),
  "ma-prob": spec("ma-prob", "הסתברות", "generator", 24, [
    { id: "simple-p", title: "הסתברות אחידה" },
    { id: "no-replace", title: "בלי החזרה" },
  ], drawProbability),
  "ma-cap-581": spec("ma-cap-581", "שאלה מורכבת 581", "generator", 16, [
    { id: "capstone", title: "סדרה ואז נגזרת" },
  ], drawMathCapstone, [
    { level: 1, teaches: "חימום בסדרה" },
    { level: 5, teaches: "איבר מהסדרה הופך למקדם, ואז שיפוע" },
  ]),
  "ma-cap-582": spec("ma-cap-582", "שאלה מורכבת 582", "generator", 16, [
    { id: "capstone", title: "סדרה ואז נגזרת" },
    { id: "value-vs-slope", title: "ערך מול שיפוע" },
  ], drawMathCapstone),
  "ph-kin": spec("ph-kin", "תנועה", "generator", 24, [
    { id: "const-v", title: "מהירות קבועה" },
    { id: "accel-v", title: "מהירות עם תאוצה" },
    { id: "accel-s", title: "דרך עם תאוצה" },
  ], drawKinematics),
  "ph-newton": spec("ph-newton", "כוחות", "generator", 24, [
    { id: "f-ma", title: "החוק השני" },
    { id: "net-force", title: "שקול" },
  ], drawNewton),
  "ph-energy": spec("ph-energy", "אנרגיה", "generator", 20, [
    { id: "mgh", title: "גובה ומהירות" },
    { id: "kinetic", title: "קינטית" },
  ], drawEnergy),
  "ph-ohm": spec("ph-ohm", "חוק אום", "generator", 20, [
    { id: "ohm", title: "חוק אום" },
    { id: "series", title: "טור" },
  ], drawOhm),
  "ph-circuit": spec("ph-circuit", "מעגל", "generator", 20, [
    { id: "series-current", title: "זרם בטור" },
    { id: "parallel", title: "מקביל" },
  ], drawCircuit),
  "ph-photon": spec("ph-photon", "פוטון", "generator", 20, [
    { id: "photon-e", title: "אנרגיית פוטון" },
    { id: "e-lambda", title: "אורך גל" },
    { id: "photoelectric", title: "פוטואלקטרי" },
  ], drawPhoton),
  "ph-atom": spec("ph-atom", "אטום", "generator", 16, [
    { id: "emission", title: "פליטה" },
    { id: "absorption", title: "בליעה" },
  ], drawAtom),
  "ph-lab": spec("ph-lab", "מעבדה", "generator", 20, [
    { id: "measure", title: "מדידה" },
    { id: "mean", title: "ממוצע" },
    { id: "slope", title: "שיפוע" },
  ], drawLab),
  "ph-cap": spec("ph-cap", "שרשרת מכניקה", "generator", 16, [
    { id: "mech-chain", title: "כוח, תאוצה, דרך" },
  ], drawPhysicsCapstone),
  "ar-vocab-1": spec("ar-vocab-1", "אוצר בסיס", "vocab", 36, AR_TOPICS, drawArabicVocab),
  "ar-vocab-3": spec("ar-vocab-3", "אוצר ביניים", "vocab", 36, AR_TOPICS, drawArabicVocab),
  "ar-vocab-5": spec("ar-vocab-5", "אוצר שאלון", "vocab", 40, AR_TOPICS, drawArabicVocab),
  "ar-verb": spec("ar-verb", "פועל", "generator", 28, [
    { id: "past", title: "עבר" },
    { id: "present", title: "הווה" },
    { id: "she-past", title: "גוף היא" },
    { id: "tense-choice", title: "בחירת זמן" },
  ], drawArabicVerb),
  "ar-agree": spec("ar-agree", "התאמה", "generator", 20, [
    { id: "adj", title: "תואר" },
    { id: "adj-error", title: "טעות" },
  ], drawAgreement),
  "ar-read": spec("ar-read", "הבנת הנקרא", "generator", 24, [
    { id: "fact", title: "עובדה" },
    { id: "cause", title: "סיבה" },
    { id: "link", title: "קישור" },
    { id: "paragraph", title: "פסקה" },
  ], drawArabicReading),
  "ar-press": spec("ar-press", "עיתונות", "generator", 20, [
    { id: "headline", title: "כותרת" },
    { id: "press-score", title: "מה נמדד" },
    { id: "press-link", title: "מילת דיווח" },
  ], drawPress),
};

export function skillMastery(stat: SkillStat | undefined, specItem: Practice): number | null {
  if (!stat || stat.seen === 0) return null;
  const accuracy = stat.correct / stat.seen;
  const volume = 1 - Math.exp(-stat.seen / specItem.target);
  const touched = specItem.topics.filter((topic) => stat.topics[topic.id]?.seen).length;
  const breadth = touched / Math.max(specItem.topics.length, 1);
  let highSeen = 0;
  let highCorrect = 0;
  for (const level of [3, 4, 5]) {
    const row = stat.levels[String(level)];
    if (!row) continue;
    highSeen += row.seen;
    highCorrect += row.correct;
  }
  const examReady =
    highSeen === 0 ? 0.35 : 0.5 + 0.5 * (highCorrect / highSeen) * (1 - Math.exp(-highSeen / (specItem.target * 0.45)));
  return accuracy * volume * (0.45 + 0.55 * breadth) * examReady;
}

export function nextLevel(stat: SkillStat | undefined): number {
  if (!stat) return 1;
  for (let level = 1; level <= 5; level += 1) {
    const row = stat.levels[String(level)];
    if (!row || row.seen < 4 || row.correct / row.seen < 0.75) return level;
  }
  return 5;
}

export function bumpStat(stat: SkillStat | undefined, level: number, topicId: string, correct: boolean): SkillStat {
  const base: SkillStat = stat ?? { seen: 0, correct: 0, levels: {}, topics: {} };
  const levelKey = String(level);
  const levelRow = base.levels[levelKey] ?? { seen: 0, correct: 0 };
  const topicRow = base.topics[topicId] ?? { seen: 0, correct: 0 };
  return {
    seen: base.seen + 1,
    correct: base.correct + (correct ? 1 : 0),
    levels: {
      ...base.levels,
      [levelKey]: { seen: levelRow.seen + 1, correct: levelRow.correct + (correct ? 1 : 0) },
    },
    topics: {
      ...base.topics,
      [topicId]: { seen: topicRow.seen + 1, correct: topicRow.correct + (correct ? 1 : 0) },
    },
  };
}

export function catalog() {
  return {
    vocab: {
      english: EN_WORDS.map(({ id, word, he, level, topic }) => ({ id, word, he, level, topic })),
      arabic: AR_WORDS.map(({ id, ar, he, level, topic }) => ({ id, ar, he, level, topic })),
    },
    skills: Object.values(PRACTICE).map((item) => ({
      id: item.id,
      title: item.title,
      kind: item.kind,
      target: item.target,
      topics: item.topics,
      levels: item.levels,
    })),
  };
}
