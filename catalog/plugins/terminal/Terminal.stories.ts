import type { Meta, StoryObj } from "@storybook/svelte-vite";
import { expect, within, userEvent, waitFor } from "storybook/test";
import TerminalDemo from "../../support/terminal/TerminalDemo.svelte";
import { cleanupCatalog } from "../../support/lifecycle";
import { terminalReview } from "../../support/terminal/review";

/**
 * The bundled shared Terminal plugin over Desktop's host adapter
 * (LD-TERM-001..003). An in-memory native host stands in for the app-core
 * commands; the plain renderer keeps terminal text readable.
 */
const meta = {
  title: "Desktop/Terminal",
  component: TerminalDemo,
  tags: ["visual-pending", "!autodocs"],
  beforeEach: () => cleanupCatalog,
} satisfies Meta<typeof TerminalDemo>;
export default meta;
type Story = StoryObj<typeof meta>;

async function ready(element: HTMLElement) {
  await waitFor(
    () =>
      expect(element.querySelector('[data-notes-ready="true"]')).not.toBeNull(),
    { timeout: 30_000 },
  );
  await waitFor(() => terminalReview(element).readable());
  return within(element);
}
const surface = (canvas: ReturnType<typeof within>) =>
  canvas.getAllByTestId("terminal-surface").at(-1)!;
async function shows(canvas: ReturnType<typeof within>, text: string) {
  await waitFor(() => expect(surface(canvas)).toHaveTextContent(text), {
    timeout: 15_000,
  });
}
async function open(element: HTMLElement) {
  const canvas = await ready(element);
  await userEvent.click(canvas.getByRole("button", { name: "Open Terminal" }));
  await shows(canvas, "Lapis Terminal");
  return canvas;
}
const inspect = (element: HTMLElement) => terminalReview(element).inspect();

export const ColdStartLaunchesNothing: Story = {
  play: async ({ canvasElement }) => {
    const canvas = await ready(canvasElement);
    const review = terminalReview(canvasElement);
    expect(review.fixture.app?.workspace.getLeavesOfType("terminal")).toEqual(
      [],
    );
    expect(review.fixture.calls).not.toContain("desktop_terminal_command");
    expect(canvas.getByRole("button", { name: "Open Terminal" })).toBeEnabled();
  },
};

export const DockRetention: Story = {
  play: async ({ canvasElement }) => {
    const canvas = await open(canvasElement);
    const panel = canvas.getByRole("complementary", { name: "Bottom panel" });
    await userEvent.click(
      within(panel).getByRole("button", { name: "Close bottom panel" }),
    );
    await waitFor(() =>
      expect(
        canvas.queryByRole("complementary", { name: "Bottom panel" }),
      ).toBeNull(),
    );
    expect((await inspect(canvasElement)).sessions).toBe(1);
    await userEvent.click(
      canvas.getByRole("button", { name: "Open bottom panel" }),
    );
    await shows(canvas, "Lapis Terminal");
    await terminalReview(canvasElement).move();
    await shows(canvas, "Lapis Terminal");
    expect((await inspect(canvasElement)).sessions).toBe(1);
    await terminalReview(canvasElement).close();
    await waitFor(async () =>
      expect((await inspect(canvasElement)).sessions).toBe(0),
    );
  },
};

export const RestoredStart: Story = {
  play: async ({ canvasElement }) => {
    const canvas = await ready(canvasElement);
    await terminalReview(canvasElement).restore();
    const start = await canvas.findByTestId(
      "terminal-start",
      {},
      { timeout: 15_000 },
    );
    expect((await inspect(canvasElement)).sessions).toBe(0);
    await userEvent.click(within(start).getByRole("button", { name: "Start" }));
    await shows(canvas, "Lapis Terminal");
    expect((await inspect(canvasElement)).sessions).toBe(1);
  },
};

export const Exited: Story = {
  play: async ({ canvasElement }) => {
    await open(canvasElement);
    const review = terminalReview(canvasElement);
    review.fixture.exit(0);
    // The shared plugin closes a tab whose shell exited.
    await waitFor(
      () =>
        expect(
          review.fixture.app?.workspace.getLeavesOfType("terminal"),
        ).toEqual([]),
      { timeout: 15_000 },
    );
  },
};

export const SettingsSource: Story = {
  args: { scenario: "installed-copy" },
  play: async ({ canvasElement }) => {
    const canvas = await ready(canvasElement);
    await userEvent.click(
      canvas.getByRole("button", { name: "Open left sidebar" }),
    );
    await userEvent.click(
      canvas.getByRole("button", { name: "Open settings" }),
    );
    await userEvent.click(
      await canvas.findByRole("button", { name: "Terminal" }),
    );
    const shell = await canvas.findByRole("textbox", { name: "Shell path" });
    await userEvent.clear(shell);
    await userEvent.type(shell, "/bin/zsh");
    await userEvent.tab();
    await userEvent.keyboard("{Escape}");
    await waitFor(async () => {
      const { preferences, data } = await inspect(canvasElement);
      expect(preferences).toContain('"shell":"/bin/zsh"');
      expect(data).toContain('"shell":"/bin/zsh"');
    });
  },
};

export const Unavailable: Story = {
  args: { scenario: "unavailable" },
  play: async ({ canvasElement }) => {
    const canvas = await ready(canvasElement);
    await userEvent.click(
      canvas.getByRole("button", { name: "Open Terminal" }),
    );
    await canvas.findByText(/Terminal service unavailable/, undefined, {
      timeout: 15_000,
    });
    expect((await inspect(canvasElement)).sessions).toBe(0);
  },
};

export const HighOutput: Story = {
  args: { scenario: "high-output" },
  play: async ({ canvasElement }) => {
    const canvas = await ready(canvasElement);
    await userEvent.click(
      canvas.getByRole("button", { name: "Open Terminal" }),
    );
    await shows(canvas, "build step 180");
  },
};

export const Disabled: Story = {
  args: { scenario: "disabled" },
  play: async ({ canvasElement }) => {
    const canvas = await ready(canvasElement).catch(() =>
      within(canvasElement),
    );
    expect(canvas.queryByRole("button", { name: "Open Terminal" })).toBeNull();
  },
};
export const SafeMode: Story = {
  ...Disabled,
  args: { scenario: "safe-mode" },
};
export const InstalledDisabled: Story = {
  ...Disabled,
  args: { scenario: "installed-disabled" },
};

export const InstalledCopyPrecedence: Story = {
  args: { scenario: "installed-copy" },
  play: async ({ canvasElement }) => {
    const canvas = await open(canvasElement);
    expect(
      canvas.getAllByRole("button", { name: "Open Terminal" }),
    ).toHaveLength(1);
    const { sessions, preferences, data } = await inspect(canvasElement);
    expect(sessions).toBe(1);
    expect(preferences).toContain('"shell":"/bin/sh"');
    expect(preferences).toContain('"cwd":"notes"');
    // The retired Rex plugin's settings now belong to Terminal.
    expect(preferences).toContain('"rexPlacement":"bottom"');
    expect(data).toContain('"retainedExtra":true');
  },
};

export const MultipleTerminals: Story = {
  play: async ({ canvasElement }) => {
    await open(canvasElement);
    await terminalReview(canvasElement).fixture.app?.commands.executeCommand(
      "terminal:new",
    );
    await waitFor(async () =>
      expect((await inspect(canvasElement)).sessions).toBe(2),
    );
    await terminalReview(canvasElement).close();
    await waitFor(async () =>
      expect((await inspect(canvasElement)).sessions).toBe(1),
    );
  },
};
