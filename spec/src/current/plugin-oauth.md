# Desktop plugin OAuth

Google sign-in for the `contacts` plugin uses the shared plugin OAuth host from
`@lapis-notes/api`. Desktop supplies the system-browser authorizer and the
Keychain-backed secret store. Verification is in
[Plugin OAuth verification](../verification/plugin-oauth.md).

## Requirements

| ID          | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LD-PLUG-005 | Desktop MUST offer Google plugin OAuth only to approved plugins, only when a client id is configured and the plugin holds a Keychain approval. Consent MUST open an admitted https provider URL whose redirect is the local loopback callback in the system browser, bound before the browser opens, and tokens MUST stay in plugin Keychain scope without entering renderer plugin state. Consent MUST also request `openid email` for the account lookup without granting them to plugins. |
