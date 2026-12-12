import type { App } from "@lapis-notes/api";

export function reportRexError(app: App, error: unknown): void {
  app.notifications.notify({
    id: "rex-error",
    title: "Rex",
    message: error instanceof Error ? error.message : String(error),
    severity: "error",
    source: "rex",
  });
}
