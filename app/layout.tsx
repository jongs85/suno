import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NOIR FRAME STUDIO',
  description: '시네마틱 브랜드 필름 & 영상 제작사 포트폴리오',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
