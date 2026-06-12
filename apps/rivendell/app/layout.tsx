import type { Metadata } from 'next';
// @ts-expect-error: side-effect import has no type declarations
import 'styles/globals.css';
// @ts-expect-error: side-effect import has no type declarations
import '@laerindor/sigils/history.css';

export const metadata: Metadata = {
  title: 'Rivendell',
  description: 'Rivendell -- Dev sandbox',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
