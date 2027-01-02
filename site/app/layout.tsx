import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "최동우 | 4년차 풀스택 웹 개발자",
  description:
    "화면부터 API·DB까지 끝까지 책임지는 4년차 풀스택 웹 개발자 최동우의 포트폴리오입니다.",
  openGraph: {
    title: "최동우 | 4년차 풀스택 웹 개발자",
    description: "React·TypeScript 프론트엔드와 PHP·MySQL 백엔드, 수치로 확인하는 개선.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
