"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export function OidcCallback() {
  const { status, error, signIn } = useAuth();
  const failed = status === "unauthenticated" && error !== null;

  return (
    <main className="callback-screen">
      <div className="callback-mark" aria-hidden="true">M</div>
      <p className="eyebrow">KEYCLOAK / OIDC CALLBACK</p>
      <h1>{failed ? "認証を完了できません" : "ログインを確認しています"}</h1>
      <p className={failed ? "callback-error" : "callback-message"} role={failed ? "alert" : "status"}>
        {failed ? error : "安全なセッションを準備しています。"}
      </p>
      {failed && (
        <div className="callback-actions">
          <button className="button button-primary" onClick={() => void signIn()}>
            もう一度ログイン
          </button>
          <Link className="callback-link" href="/">ホームへ戻る</Link>
        </div>
      )}
    </main>
  );
}
