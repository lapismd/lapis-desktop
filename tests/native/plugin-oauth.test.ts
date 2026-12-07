import { describe, expect, it, vi } from "vitest";
import type { PluginSecretsHost } from "@lapis-notes/api";

// The full API entry loads browser-only assets; the OAuth host is self-contained.
vi.mock(
  "@lapis-notes/api",
  () => import("../../node_modules/@lapis-notes/api/dist/plugin-oauth-host.js"),
);
import {
  DESKTOP_OAUTH_PORT,
  createLoopbackAuthorizer,
  oauthSecretsOver,
  prepareDesktopPluginOAuth,
} from "../../src/lib/native/plugin-oauth.ts";

function secretsHost(allowed: string[]) {
  const values = new Map<string, string>();
  const closed = vi.fn();
  const host: PluginSecretsHost = {
    allows: (id) => allowed.includes(id),
    open: async (plugin) => ({
      secrets: {
        get: async (name) => values.get(plugin + "/" + name) ?? null,
        set: async (name, value) => void values.set(plugin + "/" + name, value),
        delete: async (name) => void values.delete(plugin + "/" + name),
      },
      close: closed,
    }),
  };
  return { host, values, closed };
}

describe("desktop plugin OAuth", () => {
  it("offers nothing without a client id or a contacts secrets grant", () => {
    const { host } = secretsHost(["contacts"]);
    expect(prepareDesktopPluginOAuth({}, host)).toBeUndefined();
    expect(
      prepareDesktopPluginOAuth(
        { VITE_LAPIS_OAUTH_GOOGLE_CLIENT_ID: "c" },
        undefined,
      ),
    ).toBeUndefined();
    expect(
      prepareDesktopPluginOAuth(
        { VITE_LAPIS_OAUTH_GOOGLE_CLIENT_ID: "c" },
        secretsHost(["other"]).host,
      ),
    ).toBeUndefined();
    const offered = prepareDesktopPluginOAuth(
      { VITE_LAPIS_OAUTH_GOOGLE_CLIENT_ID: "c" },
      host,
    )!;
    expect(offered.allows("contacts")).toBe(true);
    expect(offered.allows("other")).toBe(false);
  });

  it("asks Google for the identity scopes the userinfo lookup needs", async () => {
    const { host } = secretsHost(["contacts"]);
    let consent = "";
    const call = vi.fn(async (_command: string, args: unknown) => {
      consent = (args as { authorizationUrl: string }).authorizationUrl;
      throw new Error("consent declined");
    });
    const offered = prepareDesktopPluginOAuth(
      { VITE_LAPIS_OAUTH_GOOGLE_CLIENT_ID: "c" },
      host,
      call as never,
    )!;
    const { oauth } = await offered.open("contacts");
    await expect(
      oauth.connect({
        provider: "google",
        scopes: ["https://www.googleapis.com/auth/contacts.readonly"],
      }),
    ).rejects.toThrow();
    expect(new URL(consent).searchParams.get("scope")?.split(" ")).toEqual([
      "https://www.googleapis.com/auth/contacts.readonly",
      "openid",
      "email",
    ]);
  });

  it("asks the native side to open consent on the fixed loopback port", async () => {
    const call = vi.fn(
      async () => "http://127.0.0.1:53682/oauth/callback?code=1",
    );
    const authorizer = createLoopbackAuthorizer(call as never);
    expect(authorizer.redirectUri).toBe(
      "http://127.0.0.1:53682/oauth/callback",
    );
    await expect(
      authorizer.authorize("https://accounts.google.com/x"),
    ).resolves.toContain("code=1");
    expect(call).toHaveBeenCalledWith("desktop_oauth_authorize", {
      authorizationUrl: "https://accounts.google.com/x",
      port: DESKTOP_OAUTH_PORT,
    });
  });

  it("stores OAuth state in the plugin's keychain scope and closes each lease", async () => {
    const { host, values, closed } = secretsHost(["contacts"]);
    const store = oauthSecretsOver(host);
    expect(await store.get("oauth/contacts")).toBeUndefined();
    await store.set("oauth/contacts", "state");
    expect(values.get("contacts/oauth.connections")).toBe("state");
    expect(await store.get("oauth/contacts")).toBe("state");
    await store.delete("oauth/contacts");
    expect(values.size).toBe(0);
    expect(closed).toHaveBeenCalledTimes(4);
    await expect(store.get("oauth/other")).rejects.toThrow("unavailable");
  });
});
