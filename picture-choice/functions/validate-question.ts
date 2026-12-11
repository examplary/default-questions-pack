import { type Question } from "@examplary/schemas";

type ValidateQuestionResult = {
  valid: boolean;
  error?: string;
};

type Settings = {
  options?: unknown;
  correctAnswer?: unknown;
};

const invalid = (error: string): ValidateQuestionResult => ({
  valid: false,
  error,
});

const isImageUrl = (value: string) => {
  if (/^(data:image\/[^,]+,|media:\/\/)/i.test(value)) {
    return true;
  }

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

export default function validateQuestion(input: {
  question: Question;
}): ValidateQuestionResult {
  const { options, correctAnswer } = (input.question.settings ??
    {}) as Settings;

  if (!Array.isArray(options) || options.length < 2) {
    return invalid("There need to be at least two options.");
  }
  // Options are `{ id, url }` objects, or image URLs
  const parsed = options.map((option) =>
    typeof option === "string"
      ? { id: option, url: option }
      : { id: option?.id, url: option?.url },
  );

  if (
    parsed.some(
      ({ id, url }) =>
        !id || typeof url !== "string" || !url.trim() || !isImageUrl(url),
    )
  ) {
    return invalid("Every option needs to be a non-empty image URL.");
  }
  if (
    new Set(parsed.map(({ id }) => id)).size !== parsed.length ||
    new Set(parsed.map(({ url }) => url)).size !== parsed.length
  ) {
    return invalid("All options need to be unique.");
  }

  if (typeof correctAnswer !== "string" || !correctAnswer) {
    return invalid("The correct answer needs to be set, as a single option.");
  }
  if (!parsed.some(({ id }) => id === correctAnswer)) {
    return invalid(
      `The correct answer "${correctAnswer}" is not one of the options.`,
    );
  }

  return { valid: true };
}
