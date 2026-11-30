"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { getMembers } from "@/features/member/api/getMembers";
import type { Member } from "@/features/member/types";

export function MemberDirectory() {
  const { status, username, error: authError, signIn, signOut, getAccessToken } = useAuth();
  const [members, setMembers] = useState<readonly Member[]>([]);
  const [requestState, setRequestState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState("");

  async function loadMembers() {
    setRequestState("loading");
    setError("");
    try {
      const accessToken = await getAccessToken();
      setMembers(await getMembers(accessToken));
      setRequestState("done");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "API 呼び出しに失敗しました。");
      setRequestState("idle");
    }
  }

  async function handleSignIn() {
    setError("");
    try {
      await signIn();
    } catch {
      setError("Keycloak へのログインを開始できませんでした。");
    }
  }

  async function handleSignOut() {
    try {
      await signOut();
    } catch {
      setError("ログアウトを完了できませんでした。");
    }
  }

  const visibleError = error || authError;

  return (
    <main className="app-shell">
      <header className="topbar">
        <Link className="brand" href="/" aria-label="Member Desk home">
          <span className="brand-mark" aria-hidden="true">M</span>
          <span>Member Desk</span>
        </Link>
        <div className="realm-indicator"><span /> LEARNING REALM</div>
      </header>

      <section className="workspace">
        <div className="page-heading">
          <div>
            <p className="eyebrow">IDENTITY PLAYGROUND <span> / </span> API ACCESS</p>
            <h1>会員ディレクトリ</h1>
            <p className="intro">Keycloak の access token で保護された会員 API に接続します。</p>
          </div>
          {status === "authenticated" && (
            <button className="button button-quiet" onClick={handleSignOut} title="ログアウト">
              <span className="logout-label">ログアウト</span><span aria-hidden="true">↗</span>
            </button>
          )}
        </div>

        {visibleError && <div className="notice notice-error" role="alert">{visibleError}</div>}

        {status === "loading" ? (
          <div className="loading-line"><span className="loader" /> セッションを確認中</div>
        ) : status === "unauthenticated" ? (
          <section className="login-panel" aria-labelledby="login-title">
            <div className="login-copy">
              <span className="section-index">01</span>
              <h2 id="login-title">認証して接続</h2>
              <p>learning realm にサインインすると、会員一覧 API を呼び出せます。</p>
            </div>
            <button className="button button-primary" onClick={handleSignIn}>
              <span className="button-icon" aria-hidden="true">→</span>
              Keycloak でログイン
            </button>
            <div className="flow-note">
              <span>OIDC</span><i /><span>Authorization Code</span><i /><span>PKCE S256</span>
            </div>
          </section>
        ) : (
          <>
            <section className="session-strip">
              <div className="identity-chip"><span className="avatar">{(username?.[0] ?? "U").toUpperCase()}</span>
                <div><small>認証済みユーザー</small><strong>{username ?? "signed-in user"}</strong></div>
              </div>
              <div className="token-state"><span className="status-dot" /> ACCESS TOKEN ACTIVE</div>
              <button className="button button-primary" onClick={loadMembers} disabled={requestState === "loading"}>
                {requestState === "loading" ? "取得中..." : "会員一覧を取得"}
                <span className="button-icon" aria-hidden="true">↓</span>
              </button>
            </section>

            <section className="results" aria-live="polite">
              <div className="results-heading">
                <div><p className="eyebrow">PROTECTED RESOURCE</p><h2>Members</h2></div>
                <span className="result-count">{requestState === "done" ? `${members.length} 件` : "待機中"}</span>
              </div>
              {requestState !== "done" ? (
                <div className="empty-state"><span className="empty-icon" aria-hidden="true">◎</span><p>「会員一覧を取得」で API にリクエストします</p></div>
              ) : members.length === 0 ? (
                <div className="empty-state"><span className="empty-icon" aria-hidden="true">—</span><p>会員データはありません</p></div>
              ) : (
                <div className="table-wrap"><table><thead><tr><th>会員</th><th>メールアドレス</th><th>生年月日</th></tr></thead>
                  <tbody>{members.map((member) => <tr key={member.id}><td><span className="member-name">{member.familyName} {member.givenName}</span><small className="member-id">{member.id}</small></td><td>{member.email}</td><td>{member.birthDate}</td></tr>)}</tbody>
                </table></div>
              )}
            </section>
          </>
        )}

        <footer className="page-footer"><span>API</span> <code>GET /members</code><span className="footer-divider">·</span><span>ISSUER</span> <code>localhost:8000/realms/learning</code></footer>
      </section>
    </main>
  );
}
