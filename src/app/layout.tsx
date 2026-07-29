import type { Metadata } from 'next';
import { Lato } from 'next/font/google';

import './globals.css';

const lato = Lato({
  weight: ['400', '700', '900'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-lato',
});

export const metadata: Metadata = {
  title: 'Leverage — first run',
  description:
    'Prototype: Leverage Computer first-run experience. Slack-style workspace baseline, auth removed, data mocked.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={lato.variable}>
      <body className="text-white bg-[#08090a] antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-3 focus:py-2 focus:rounded-md focus:bg-[#e4f222] focus:text-black focus:text-[13px] focus:font-bold"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
