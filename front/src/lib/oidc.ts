import { UserManager } from "oidc-client-ts";
import { frontendConfig } from "@/config/env";

let userManager: UserManager | undefined;

export function getUserManager() {
  if (!userManager) {
    const origin = window.location.origin;
    userManager = new UserManager({
      authority: frontendConfig.oidcAuthority,
      client_id: frontendConfig.oidcClientId,
      redirect_uri: `${origin}/callback`,
      post_logout_redirect_uri: origin,
      response_type: "code",
      scope: "openid profile email",
      disablePKCE: false,
      automaticSilentRenew: true,
      accessTokenExpiringNotificationTimeInSeconds: 30,
    });
  }
  return userManager;
}
