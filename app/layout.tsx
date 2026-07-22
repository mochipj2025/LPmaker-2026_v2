import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

const title = "LPmaker 2026 v2｜答えた瞬間から、LPが見えてくる";
const description = "5つの質問からLP初稿をその場でプレビュー。内容を確認してからCodexへ渡し、編集可能なHTMLとして完成させます。";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const image = new URL("/og-preview-first.png", `${protocol}://${host}`).toString();

  return {
    title,
    description,
    openGraph: { title, description, type: "website", images: [{ url: image, width: 1680, height: 945, alt: "LPmaker 2026 v2 — 5つの質問からLP初稿を表示" }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
