import "./globals.css";

export const metadata = {
  title: "🐱 루이 & 코코 | Louis & Coco",
  description: "세상에서 가장 귀여운 랙돌 루이와 브리티쉬 숏헤어 코코를 소개합니다!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
