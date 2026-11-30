function required(name: string, value: string | undefined) {
  if (!value) {
    throw new Error(`${name} が設定されていません。環境変数を設定してください。`);
  }
  return value;
}

export const frontendConfig = {
  apiBaseUri: required("NEXT_PUBLIC_API_BASE_URI", process.env.NEXT_PUBLIC_API_BASE_URI),
  oidcAuthority: required("NEXT_PUBLIC_OIDC_AUTHORITY", process.env.NEXT_PUBLIC_OIDC_AUTHORITY),
  oidcClientId: required("NEXT_PUBLIC_OIDC_CLIENT_ID", process.env.NEXT_PUBLIC_OIDC_CLIENT_ID),
} as const;
