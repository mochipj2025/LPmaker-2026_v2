import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

const title = "LPmaker｜入力からLP完成まで、迷わず進める";
const description = "質問に答えてLPの設計図をつくり、ZIPでCodexへ渡す。準備・入力・制作・共有までの流れがひと目でわかります。";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const image = new URL("/og-workflow.png", `${protocol}://${host}`).toString();

  return {
    title,
    description,
    openGraph: { title, description, type: "website", images: [{ url: image, width: 1733, height: 909, alt: "LPmaker — 入力からLP完成までの5ステップ" }] },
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
