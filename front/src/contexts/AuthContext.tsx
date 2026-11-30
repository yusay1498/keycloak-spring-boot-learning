"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import type { User } from "oidc-client-ts";
import { getUserManager } from "@/lib/oidc";

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

type AuthContextValue = {
  status: AuthStatus;
  username: string | null;
  error: string | null;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  getAccessToken: () => Promise<string>;
};

const AuthContext = createContext<AuthContextValue | null>(null);
let signInCallbackPromise: Promise<User> | null = null;

function getUsername(user: User | null) {
  return user?.profile.preferred_username ?? user?.profile.name ?? null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [status, setStatus] = useState<AuthStatus>("loading");
  const [username, setUsername] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const manager = getUserManager();
    let active = true;

    const handleUserLoaded = (user: User) => {
      setUsername(getUsername(user));
      setStatus("authenticated");
      setError(null);
    };
    const handleUserUnloaded = () => {
      setUsername(null);
      setStatus("unauthenticated");
    };

    manager.events.addUserLoaded(handleUserLoaded);
    manager.events.addUserUnloaded(handleUserUnloaded);
    manager.events.addSilentRenewError(handleUserUnloaded);

    async function initialize() {
      try {
        if (window.location.pathname === "/callback") {
          signInCallbackPromise ??= manager.signinRedirectCallback();
          const callbackUser = await signInCallbackPromise;
          if (!active) return;
          handleUserLoaded(callbackUser);
          router.replace("/");
          return;
        }

        let user = await manager.getUser();
        if (user?.expired) {
          user = await manager.signinSilent();
        }
        if (!active) return;

        if (user) {
          handleUserLoaded(user);
        } else {
          setStatus("unauthenticated");
        }
      } catch {
        if (!active) return;
        setError("セッションを復元できませんでした。もう一度ログインしてください。");
        setStatus("unauthenticated");
      }
    }

    void initialize();

    return () => {
      active = false;
      manager.events.removeUserLoaded(handleUserLoaded);
      manager.events.removeUserUnloaded(handleUserUnloaded);
      manager.events.removeSilentRenewError(handleUserUnloaded);
    };
  }, [router]);

  async function signIn() {
    setError(null);
    try {
      await getUserManager().signinRedirect();
    } catch {
      setStatus("unauthenticated");
      setError("ログインを開始できませんでした。もう一度お試しください。");
    }
  }

  async function signOut() {
    await getUserManager().signoutRedirect();
  }

  async function getAccessToken() {
    const manager = getUserManager();
    let user = await manager.getUser();
    if (!user) {
      throw new Error("ログインが必要です。");
    }

    if (user.expired || (user.expires_at ?? 0) <= Date.now() / 1000 + 30) {
      user = await manager.signinSilent();
    }
    if (!user?.access_token) {
      setUsername(null);
      setStatus("unauthenticated");
      throw new Error("セッションを更新できませんでした。再度ログインしてください。");
    }

    setUsername(getUsername(user));
    setStatus("authenticated");
    return user.access_token;
  }

  return (
    <AuthContext.Provider
      value={{ status, username, error, signIn, signOut, getAccessToken }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth は AuthProvider の内側で使用してください。");
  }
  return context;
}
