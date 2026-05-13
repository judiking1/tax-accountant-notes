import type { Metadata } from 'next';
import './globals.css';

import { Footer } from '@/components/footer';
import { Nav } from '@/components/nav';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: '세무사 저장소',
    template: '%s · 세무사 저장소',
  },
  description:
    '세무사 시험(1차·2차) 공부 노트. 법인세·소득세·부가가치세·재무회계·원가관리·국세기본법 등 과목별 정리.',
  openGraph: {
    siteName: '세무사 저장소',
    locale: 'ko_KR',
    type: 'website',
  },
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
        <Nav />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
