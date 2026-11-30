import type { Metadata } from "next";
import { Providers } from "@/contexts/Providers";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Member Desk | Keycloak Learning",
  description: "Keycloak access token で会員 API を確認する学習用フロントエンド",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
