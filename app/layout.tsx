import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const socialImage = `${origin}/og.png`;

  return {
    metadataBase: new URL(origin),
    title: "DESTINY II — 빛과 어둠의 연대기",
    description: "수호자의 탄생부터 최후의 형체까지, Destiny 2의 장대한 빛과 어둠의 서사를 탐험하세요.",
    icons: { icon: "/og.png", shortcut: "/og.png" },
    openGraph: {
      title: "DESTINY II — 빛과 어둠의 연대기",
      description: "별들 사이에서 쓰인 전설. 그 마지막 장을 펼치다.",
      images: [{ url: socialImage, width: 1730, height: 910, alt: "Destiny II 빛과 어둠의 연대기" }],
      locale: "ko_KR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "DESTINY II — 빛과 어둠의 연대기",
      description: "별들 사이에서 쓰인 전설. 그 마지막 장을 펼치다.",
      images: [socialImage],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
