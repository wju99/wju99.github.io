import '@fontsource-variable/inter';
import '@fontsource-variable/newsreader';
import type { Metadata, Viewport } from 'next';
import { siteConfig } from '@/lib/site';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f7f9fc',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: '/',
  },
  title: {
    default: siteConfig.name,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-svh bg-paper text-ink antialiased selection:bg-mercor-tint selection:text-ink">
        {children}
      </body>
    </html>
  );
}
