import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'appmaestro — your writing, end-to-end, signed by the author',
  description:
    'appmaestro is the productized layer over mae and verum. The Obsidian extension, the mobile companion, the publish pipeline that holds your authorship across every surface.',
  metadataBase: new URL('https://appmaestro.ai'),
  openGraph: {
    title: 'appmaestro',
    description: 'Your writing, end-to-end. Signed by the author. Verified by the reader.',
    url: 'https://appmaestro.ai',
    siteName: 'appmaestro',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'appmaestro',
    description: 'Your writing, end-to-end. Signed by the author. Verified by the reader.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
