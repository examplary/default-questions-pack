import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import AssessmentComponent from "./component-assessment";
import ResultsComponent from "./component-results";
import { renderAssessment } from "../.tests/render-assessment";

const settings = {
  image: "https://example.com/map.png",
  imageDescription: "Map of Europe",
  width: 600,
  height: 500,
  maxChoices: 2,
};

const focusImage = () => {
  const image = screen.getByRole("application", { name: "Map of Europe" });
  fireEvent.focus(image);
  return image;
};

describe("select point assessment by keyboard", () => {
  it("makes the image a named tab stop with instructions", () => {
    renderAssessment(AssessmentComponent, { settings });

    const image = screen.getByRole("application", { name: "Map of Europe" });
    expect(image.getAttribute("tabindex")).toBe("0");
    const instructions = document.getElementById(
      image.getAttribute("aria-describedby")!,
    );
    expect(instructions?.textContent).toBe("place-point-instructions");
  });

  it("falls back to a generic name without a description", () => {
    renderAssessment(AssessmentComponent, {
      settings: { ...settings, imageDescription: undefined },
    });

    expect(screen.getByRole("application", { name: "image" })).toBeTruthy();
  });

  it("shows a crosshair on keyboard focus", () => {
    renderAssessment(AssessmentComponent, { settings });
    focusImage();

    expect(screen.getByTestId("crosshair")).toBeTruthy();
  });

  it("shows no crosshair when the image is focused by a click", () => {
    renderAssessment(AssessmentComponent, { settings });
    const image = screen.getByRole("application");

    fireEvent.pointerDown(image);
    fireEvent.focus(image);

    expect(screen.queryByTestId("crosshair")).toBeNull();
  });

  it("moves the crosshair with the arrow keys and places a point with Enter", () => {
    const { lastSaved } = renderAssessment(AssessmentComponent, { settings });
    const image = focusImage();

    fireEvent.keyDown(image, { key: "ArrowRight" });
    fireEvent.keyDown(image, { key: "ArrowDown", shiftKey: true });
    fireEvent.keyDown(image, { key: "Enter" });

    expect(lastSaved()).toEqual({ value: ["306,310"], completed: true });
  });

  it("starts the crosshair in the middle and places a point with Space", () => {
    const { lastSaved } = renderAssessment(AssessmentComponent, { settings });
    const image = focusImage();

    fireEvent.keyDown(image, { key: " " });

    expect(lastSaved()?.value).toEqual(["300,250"]);
  });

  it("keeps the crosshair on the image", () => {
    const { lastSaved } = renderAssessment(AssessmentComponent, { settings });
    const image = focusImage();

    for (let i = 0; i < 10; i++) {
      fireEvent.keyDown(image, { key: "ArrowLeft", shiftKey: true });
      fireEvent.keyDown(image, { key: "ArrowUp", shiftKey: true });
    }
    fireEvent.keyDown(image, { key: "Enter" });

    expect(lastSaved()?.value).toEqual(["0,0"]);
  });

  it("announces where the crosshair is, and lists points by position", () => {
    const Component = AssessmentComponent as any;
    // Shows the interpolation values, which the shared harness drops
    const t = (key: string, options?: object) =>
      options ? `${key} ${JSON.stringify(options)}` : key;
    const { container } = render(
      <Component
        question={{ settings }}
        answer={{ value: ["150,100"] }}
        saveAnswer={async () => {}}
        t={t}
      />,
    );
    const image = focusImage();
    const liveRegion = container.querySelector("[aria-live]")!;

    fireEvent.keyDown(image, { key: "ArrowRight", shiftKey: true });
    expect(liveRegion.textContent).toBe('position {"x":60,"y":50}');

    fireEvent.keyDown(image, { key: "Enter" });
    expect(liveRegion.textContent).toBe('placed {"x":60,"y":50}');

    expect(screen.getByRole("listitem").textContent).toBe(
      'point-position {"number":1,"x":25,"y":20}',
    );
  });

  it("lists placed points with a button to remove each", () => {
    const { lastSaved } = renderAssessment(AssessmentComponent, {
      settings,
      answer: { value: ["150,100", "450,400"] },
    });

    const list = screen.getByRole("list", { name: "your-points" });
    expect(list.querySelectorAll("li")).toHaveLength(2);

    fireEvent.click(screen.getAllByRole("button", { name: "remove-point" })[0]);

    expect(lastSaved()).toEqual({ value: ["450,400"], completed: true });
  });

  it("moves focus to the previous point when the last one in the list is removed", () => {
    renderAssessment(AssessmentComponent, {
      settings,
      answer: { value: ["150,100", "450,400"] },
    });
    const [first, second] = screen.getAllByRole("button", {
      name: "remove-point",
    });

    second.focus();
    fireEvent.click(second);

    expect(document.activeElement).toBe(first);
  });

  it("moves focus back to the image when the last point is removed", () => {
    renderAssessment(AssessmentComponent, {
      settings,
      answer: { value: ["150,100"] },
    });

    fireEvent.click(screen.getByRole("button", { name: "remove-point" }));

    expect(document.activeElement).toBe(screen.getByRole("application"));
  });
});

describe("select point results", () => {
  it("names the image with its description", () => {
    const Component = ResultsComponent as any;
    render(
      <Component
        question={{ settings }}
        answer={{ value: ["150,100"] }}
        t={(key: string) => key}
      />,
    );

    expect(screen.getByRole("img", { name: "Map of Europe" })).toBeTruthy();
    expect(screen.queryByRole("application")).toBeNull();
  });
});
