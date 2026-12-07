import { invoke } from "@tauri-apps/api/core";
import {
  createPluginOAuthHost,
  type OAuthAuthorizer,
  type OAuthSecretStore,
  type PluginOAuthHost,
  type PluginSecretsHost,
} from "@lapis-notes/api";
import { nativeError } from "./native-error.ts";
import type { NativeCall } from "./vault-client.ts";

/** The loopback port registered in the consent flow; the redirect is fixed to it. */
export const DESKTOP_OAUTH_PORT = 53682;
const REDIRECT_URI = `http://127.0.0.1:${DESKTOP_OAUTH_PORT}/oauth/callback`;
const SECRET_NAME = "oauth.connections";

/**
 * Build-time configuration: `VITE_LAPIS_OAUTH_GOOGLE_CLIENT_ID` and, for
 * Google Desktop clients, `VITE_LAPIS_OAUTH_GOOGLE_CLIENT_SECRET` (issued by
 * Google, not confidential).
 */
export type DesktopOAuthConfig = Readonly<Record<string, unknown>>;

const setting = (config: DesktopOAuthConfig, name: string) => {
  const value = config[name];
  return typeof value === "string" ? value.trim() : "";
};

/** System-browser consent: the native side binds the loopback port and opens the URL. */
export function createLoopbackAuthorizer(
  call: NativeCall = invoke,
): OAuthAuthorizer {
  return {
    redirectUri: REDIRECT_URI,
    async authorize(authorizationUrl) {
      try {
        return await call<string>("desktop_oauth_authorize", {
          authorizationUrl,
          port: DESKTOP_OAUTH_PORT,
        });
      } catch (error) {
        throw nativeError(error);
      }
    },
  };
}

/**
 * OAuth state is stored in the OS keychain through the admitted plugin
 * secrets host; the key `oauth/<plugin>` selects the plugin's secret scope.
 */
export function oauthSecretsOver(host: PluginSecretsHost): OAuthSecretStore {
  const open = async (key: string) => {
    const plugin = key.split("/")[1] ?? "";
    if (!host.allows(plugin))
      throw new Error("Plugin secret storage is unavailable");
    return host.open(plugin);
  };
  const withSecrets = async <T>(
    key: string,
    use: (secrets: Awaited<ReturnType<typeof open>>["secrets"]) => Promise<T>,
  ) => {
    const lease = await open(key);
    try {
      return await use(lease.secrets);
    } finally {
      await lease.close();
    }
  };
  return {
    get: async (key) =>
      (await withSecrets(key, (s) => s.get(SECRET_NAME))) ?? undefined,
    set: (key, value) => withSecrets(key, (s) => s.set(SECRET_NAME, value)),
    delete: (key) => withSecrets(key, (s) => s.delete(SECRET_NAME)),
  };
}

/**
 * Google sign-in for the contacts plugin. Offered only when a client id is
 * configured and the host admits `contacts` to keychain secrets.
 */
export function prepareDesktopPluginOAuth(
  config: DesktopOAuthConfig,
  secrets: PluginSecretsHost | undefined,
  call: NativeCall = invoke,
): PluginOAuthHost | undefined {
  const clientId = setting(config, "VITE_LAPIS_OAUTH_GOOGLE_CLIENT_ID");
  if (!clientId || !secrets?.allows("contacts")) return undefined;
  const clientSecret = setting(config, "VITE_LAPIS_OAUTH_GOOGLE_CLIENT_SECRET");
  return createPluginOAuthHost({
    providers: [
      {
        id: "google",
        clientId,
        ...(clientSecret && { clientSecret }),
        authorizeUrl: "https://accounts.google.com/o/oauth2/v2/auth",
        tokenUrl: "https://oauth2.googleapis.com/token",
        revokeUrl: "https://oauth2.googleapis.com/revoke",
        userInfoUrl: "https://openidconnect.googleapis.com/v1/userinfo",
        scopes: [
          "https://www.googleapis.com/auth/contacts.readonly",
          "https://www.googleapis.com/auth/contacts",
        ],
        identityScopes: ["openid", "email"],
        origins: ["https://people.googleapis.com"],
        plugins: ["contacts"],
        authorizeParams: { access_type: "offline", prompt: "consent" },
      },
    ],
    authorizer: createLoopbackAuthorizer(call),
    secrets: oauthSecretsOver(secrets),
  });
}
