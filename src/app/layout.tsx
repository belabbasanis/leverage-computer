import type { Metadata } from 'next';

import './globals.css';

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
    <html lang="en">
      <body className="text-white bg-[#08090a] antialiased">{children}</body>
    </html>
  );
}
