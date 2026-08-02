import type { Metadata } from "next";
import "./globals.css";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const socialImage = `${siteUrl}/og.png`;

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: "DESTINY II — 빛과 어둠의 연대기",
  description: "수호자의 탄생부터 최후의 형체까지, Destiny 2의 장대한 빛과 어둠의 서사를 탐험하세요.",
  icons: { icon: socialImage, shortcut: socialImage },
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
