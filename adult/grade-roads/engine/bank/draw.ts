export type Drawn = {
  id: string;
  prompt: string;
  choices: { id: string; label: string }[];
  correctId: string;
  solution: string;
  level: number;
  topicId: string;
  topicTitle: string;
  submit: boolean;
};

export function makeRng(seed: number) {
  let state = (seed >>> 0) || 1;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function irand(rand: () => number, lo: number, hi: number) {
  return lo + Math.floor(rand() * (hi - lo + 1));
}

export function pick<T>(rand: () => number, items: readonly T[]): T {
  return items[Math.floor(rand() * items.length)]!;
}

export function mcq(args: {
  prompt: string;
  correct: string;
  wrong: string[];
  solution: string;
  level: number;
  topicId: string;
  topicTitle: string;
}): Drawn {
  const wrong: string[] = [];
  for (const label of args.wrong) {
    if (label !== args.correct && !wrong.includes(label)) wrong.push(label);
  }
  let salt = 1;
  while (wrong.length < 3) {
    const filler = `${args.correct}+${salt}`;
    salt += 1;
    if (!wrong.includes(filler) && filler !== args.correct) wrong.push(filler);
  }
  return {
    id: `${args.topicId}-l${args.level}`,
    prompt: args.prompt,
    choices: [
      { id: "a", label: args.correct },
      ...wrong.slice(0, 3).map((label, index) => ({ id: String.fromCharCode(98 + index), label })),
    ],
    correctId: "a",
    solution: args.solution,
    level: args.level,
    topicId: args.topicId,
    topicTitle: args.topicTitle,
    submit: false,
  };
}
