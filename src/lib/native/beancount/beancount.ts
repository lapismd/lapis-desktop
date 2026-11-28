import type {
  BeancountServiceReply,
  BeancountServiceRequest,
  NativeBeancount,
} from "@lapis-notes/api/native-beancount";
import { invoke } from "@tauri-apps/api/core";
import { nativeError } from "../native-error.ts";
import type { NativeCall, VaultDescriptor } from "../vault-client.ts";

/** App observation only; Core retains accepted work and durable replay state. */
export function createNativeBeancount(
  selected: Pick<VaultDescriptor, "sessionId">,
  call: NativeCall = invoke,
): NativeBeancount {
  return {
    async request(request: BeancountServiceRequest) {
      try {
        return await call<BeancountServiceReply>("vault_beancount", {
          sessionId: selected.sessionId,
          request,
        });
      } catch (error) {
        throw nativeError(error);
      }
    },
  };
}
