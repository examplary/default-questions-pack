import { useState } from "react";

import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import AssessmentComponent from "./component-assessment";
import ResultsComponent from "./component-results";
import SettingsAreaComponent from "./component-settings-area";
import { renderAssessment } from "../.tests/render-assessment";

const keyed = {
  options: [
    { id: "opt_a", url: "https://x.test/a.jpg" },
    { id: "opt_b", url: "https://x.test/b.jpg" },
  ],
  correctAnswer: "opt_b",
};
// What the player endpoints send, and what a previous release's tab renders
const served = {
  options: ["https://x.test/a.jpg", "https://x.test/b.jpg"],
  optionIds: ["opt_a", "opt_b"],
};
const legacy = { options: served.options };

const radios = () => screen.getAllByRole("radio");

describe("picture choice assessment", () => {
  it.each([
    ["keyed options", keyed],
    ["served options", served],
  ])("saves the option ID with %s", (_, settings) => {
    const { lastSaved } = renderAssessment(AssessmentComponent, { settings });

    fireEvent.click(radios()[1]);

    expect(lastSaved()?.value).toBe("opt_b");
  });

  it("saves the URL when the options have no ID", () => {
    const { lastSaved } = renderAssessment(AssessmentComponent, {
      settings: legacy,
    });

    fireEvent.click(radios()[1]);

    expect(lastSaved()?.value).toBe("https://x.test/b.jpg");
  });

  it("checks the option a served URL answer points to", () => {
    renderAssessment(AssessmentComponent, {
      settings: served,
      answer: { value: "https://x.test/b.jpg" },
    });

    expect(radios()[1].getAttribute("aria-checked")).toBe("true");
  });
});

describe("picture choice results", () => {
  it("shows the image of the picked option ID", () => {
    const Component = ResultsComponent as any;
    render(
      <Component question={{ settings: keyed }} answer={{ value: "opt_b" }} />,
    );

    expect(screen.getByRole("img").getAttribute("src")).toBe(
      "https://x.test/b.jpg",
    );
  });
});

const renderSettingsArea = (initialSettings: Record<string, any>) => {
  const current = { settings: initialSettings };

  const Host = () => {
    const [settings, setSettings] = useState(initialSettings);
    // oxlint-disable-next-line react/immutability -- the test reads the latest settings
    current.settings = settings;
    const Component = SettingsAreaComponent as any;
    return (
      <Component
        settings={settings}
        setMultipleSettings={(changes: Record<string, any>) =>
          setSettings((settings) => ({ ...settings, ...changes }))
        }
        api={{
          uploadFile: async () => ({ url: "https://x.test/new.jpg" }),
        }}
        t={(key: string) => key}
      />
    );
  };

  render(<Host />);
  return current;
};

describe("picture choice settings", () => {
  it("keeps an option's ID when its image is replaced", async () => {
    const current = renderSettingsArea(keyed);

    fireEvent.click(
      screen.getAllByTitle("change-image")[1].querySelector("button")!,
    );

    await waitFor(() =>
      expect(current.settings.options[1]).toEqual({
        id: "opt_b",
        url: "https://x.test/new.jpg",
      }),
    );
    expect(current.settings.correctAnswer).toBe("opt_b");
  });

  it("gives URL options IDs when they're edited", async () => {
    const current = renderSettingsArea({
      options: served.options,
      correctAnswer: "https://x.test/b.jpg",
    });

    fireEvent.click(screen.getByText("upload-image"));

    await waitFor(() => expect(current.settings.options).toHaveLength(3));
    const { options, correctAnswer } = current.settings;
    expect(options.map((option: any) => option.url)).toEqual([
      ...served.options,
      "https://x.test/new.jpg",
    ]);
    expect(new Set(options.map((option: any) => option.id)).size).toBe(3);
    expect(correctAnswer).toBe(options[1].id);
  });

  it("gives an option added to keyed options its own ID", async () => {
    const current = renderSettingsArea(keyed);

    fireEvent.click(screen.getByText("upload-image"));

    await waitFor(() => expect(current.settings.options).toHaveLength(3));
    const ids = current.settings.options.map((option: any) => option.id);
    expect(new Set(ids).size).toBe(3);
    expect(current.settings.correctAnswer).toBe("opt_b");
  });
});
