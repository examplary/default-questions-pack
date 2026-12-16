import { describe, expect, it } from "vitest";

import validateQuestion from "./validate-question";

const validate = (settings: Record<string, unknown> | undefined) =>
  validateQuestion({
    question: { id: "q_1", type: "matching", title: "Q", settings },
  } as any);

const left = ["Apple", "Banana", "Grapes"];
const right = ["Purple", "Red", "Yellow"];
const correctAnswer = ["Apple = Red", "Banana = Yellow", "Grapes = Purple"];

describe("validateQuestion", () => {
  it("accepts a question where every left item has its own match", () => {
    expect(validate({ left, right, correctAnswer })).toEqual({ valid: true });
  });

  it("accepts a match that is repeated for every left item that needs it", () => {
    expect(
      validate({
        left: ["Cherry", "Banana", "Strawberry"],
        right: ["Red", "Yellow", "Red"],
        correctAnswer: ["Cherry = Red", "Banana = Yellow", "Strawberry = Red"],
      }),
    ).toEqual({ valid: true });
  });

  it("rejects a shared match that is not repeated", () => {
    expect(
      validate({
        left: ["Cherry", "Banana", "Strawberry"],
        right: ["Red", "Yellow"],
        correctAnswer: ["Cherry = Red", "Banana = Yellow", "Strawberry = Red"],
      }),
    ).toEqual({
      valid: false,
      error:
        'The right items need to contain "Red" once for every left item it matches, written exactly the same.',
    });
  });

  it("rejects a match that is not exactly one of the right items", () => {
    expect(
      validate({ left, right: ["Purple", "red", "Yellow"], correctAnswer }),
    ).toEqual({
      valid: false,
      error:
        'The right items need to contain "Red" once for every left item it matches, written exactly the same.',
    });
  });

  it("accepts items that contain the pair separator", () => {
    expect(
      validate({
        left: ["x = 1", "x = 2"],
        right: ["y = 4", "y = 2"],
        correctAnswer: ["x = 1 = y = 2", "x = 2 = y = 4"],
      }),
    ).toEqual({ valid: true });
  });

  it("needs exactly one pair for every left item", () => {
    const error =
      "The correct answer needs exactly one pair for every left item, with the left item written exactly the same.";
    expect(
      validate({ left, right, correctAnswer: correctAnswer.slice(1) }),
    ).toEqual({ valid: false, error });
    expect(
      validate({
        left,
        right,
        correctAnswer: ["apple = Red", "Banana = Yellow", "Grapes = Purple"],
      }),
    ).toEqual({ valid: false, error });
    expect(
      validate({
        left,
        right,
        correctAnswer: [...correctAnswer, "Apple = Yellow"],
      }),
    ).toEqual({ valid: false, error });
  });

  it("rejects missing, empty or non-string items", () => {
    const error =
      "The left items, right items and correct answer need to be arrays of non-empty strings.";
    expect(validate(undefined)).toEqual({ valid: false, error });
    expect(validate({ left: [], right, correctAnswer })).toEqual({
      valid: false,
      error,
    });
    expect(
      validate({ left, right: ["Purple", "Red", " "], correctAnswer }),
    ).toEqual({ valid: false, error });
  });

  it("rejects the same left item twice", () => {
    expect(
      validate({
        left: ["Apple", "Apple"],
        right: ["Red", "Green"],
        correctAnswer: ["Apple = Red", "Apple = Green"],
      }),
    ).toEqual({ valid: false, error: "All left items need to be unique." });
  });
});
