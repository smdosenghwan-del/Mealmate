
import type { Metadata } from "next";
import "./globals.css";
import "../styles/globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "MealMate - 아침/점심/저녁 자동 식단 추천",
  description: "가정 주부를 위한 완벽한 식단 도우미: 재료 기반 레시피, 즐겨찾기, 주간 식단표, 쇼핑리스트.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <link rel="manifest" href="/manifest.webmanifest" />
        <script dangerouslySetInnerHTML={{__html: `
          if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js'));
          }
        `}} />
    
        <Nav />
        <main className="container py-6">{children}</main>
        <footer className="border-t text-center text-sm text-gray-500 py-6">
          © {new Date().getFullYear()} MealMate
        </footer>
      </body>
    </html>
  );
}
