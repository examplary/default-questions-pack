import { fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { dragOnto, dragToNowhere } from "../.tests/dnd";
import { renderAssessment } from "../.tests/render-assessment";

vi.mock("@dnd-kit/core", async (importOriginal) => {
  const { dndCoreMock } = await import("../.tests/dnd");
  return dndCoreMock(importOriginal as any);
});

const AssessmentComponent = (await import("./component-assessment")).default;

const settings = { options: ["First", "Second", "Third"] };
const answer = { value: ["First", "Second", "Third"] };

const rows = () =>
  Array.from(document.querySelectorAll<HTMLElement>('[data-type="option"]'));

const shown = () =>
  rows().map((row) => row.querySelector(".flex-1")?.textContent);

const button = (index: number, target: "up" | "down" | "handle") =>
  rows()[index].querySelector<HTMLButtonElement>(`[data-focus="${target}"]`)!;

describe("unchanged order", () => {
  it("saves the displayed order as the answer on mount", () => {
    const harness = renderAssessment(AssessmentComponent, { settings });

    expect(harness.lastSaved()).toEqual({ value: shown(), completed: true });
  });

  it("keeps an existing answer", () => {
    const harness = renderAssessment(AssessmentComponent, {
      settings,
      answer,
    });

    expect(harness.saved).toEqual([]);
    expect(shown()).toEqual(["First", "Second", "Third"]);
  });

  it("does not save in review mode", () => {
    const harness = renderAssessment(AssessmentComponent, {
      settings,
      reviewMode: true,
    });

    expect(harness.saved).toEqual([]);
  });
});

describe("move buttons", () => {
  it("moves an item up", () => {
    const harness = renderAssessment(AssessmentComponent, { settings, answer });

    fireEvent.click(button(1, "up"));

    expect(harness.lastSaved()?.value).toEqual(["Second", "First", "Third"]);
    expect(shown()).toEqual(["Second", "First", "Third"]);
    expect(document.activeElement).toBe(button(0, "handle"));
  });

  it("moves an item down and keeps focus on its down button", () => {
    const harness = renderAssessment(AssessmentComponent, { settings, answer });

    fireEvent.click(button(0, "down"));

    expect(harness.lastSaved()?.value).toEqual(["Second", "First", "Third"]);
    expect(document.activeElement).toBe(button(1, "down"));
  });

  it("disables moving past the ends of the list", () => {
    renderAssessment(AssessmentComponent, { settings, answer });

    expect(button(0, "up").disabled).toBe(true);
    expect(button(2, "down").disabled).toBe(true);
  });
});

describe("dragging", () => {
  it("saves the new order on drop", () => {
    const harness = renderAssessment(AssessmentComponent, { settings, answer });

    dragOnto("0", "2");

    expect(harness.lastSaved()?.value).toEqual(["Second", "Third", "First"]);
  });

  it("ignores a drop outside the list", () => {
    const harness = renderAssessment(AssessmentComponent, { settings, answer });

    dragToNowhere("0");

    expect(harness.saved).toEqual([]);
  });
});
