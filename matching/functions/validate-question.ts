import { type Question } from "@examplary/schemas";

import { assignPairsToSlots } from "../shared";

type ValidateQuestionResult = {
  valid: boolean;
  error?: string;
};

type Settings = {
  left?: unknown;
  right?: unknown;
  correctAnswer?: unknown;
};

const invalid = (error: string): ValidateQuestionResult => ({
  valid: false,
  error,
});

const isFilledStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) &&
  value.length > 0 &&
  value.every((item) => typeof item === "string" && item.trim());

export default function validateQuestion(input: {
  question: Question;
}): ValidateQuestionResult {
  const { left, right, correctAnswer } = (input.question.settings ??
    {}) as Settings;

  if (
    !isFilledStringArray(left) ||
    !isFilledStringArray(right) ||
    !isFilledStringArray(correctAnswer)
  ) {
    return invalid(
      "The left items, right items and correct answer need to be arrays of non-empty strings.",
    );
  }
  if (new Set(left).size !== left.length) {
    return invalid("All left items need to be unique.");
  }

  const matches = assignPairsToSlots(
    left.map((value) => ({ value })),
    correctAnswer,
  );
  if (correctAnswer.length !== left.length || matches.includes(undefined)) {
    return invalid(
      "The correct answer needs exactly one pair for every left item, with the left item written exactly the same.",
    );
  }

  // The student can place each right item only once
  const unplaced = [...right];
  for (const match of matches as string[]) {
    const index = unplaced.indexOf(match);
    if (index === -1) {
      return invalid(
        `The right items need to contain "${match}" once for every left item it matches, written exactly the same.`,
      );
    }
    unplaced.splice(index, 1);
  }

  return { valid: true };
}
