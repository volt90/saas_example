import type { Metadata } from "next";
import { Inter, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-noto-sans-kr",
});

export const metadata: Metadata = {
  title: "Simri World | 나를 만나는 가장 안전한 시간",
  description: "감정 일기와 표현적 글쓰기를 AI가 분석해 자기이해, 감정 패턴, 관계 통찰, 성장 워크북으로 연결해드립니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${inter.variable} ${notoSansKr.variable} font-sans`}>
      <body className="min-h-screen flex flex-col bg-[#FDFDFD] text-[#111827] antialiased">
        {children}
      </body>
    </html>
  );
}
