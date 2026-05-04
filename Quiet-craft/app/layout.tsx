import type { Metadata } from 'next';

import './globals.css';

import { ThemeProvider } from 'next-themes';
import { cn } from '@/lib/utils';
import { fontVariables } from '@/lib/fontVaiables';
import { TooltipProvider } from '@/components/ui/tooltip';

export const metadata: Metadata = {
  title: {
    default: 'Quiet Craft',
    template: '%s — Quiet Craft',
  },
  description:
    'Quiet Craft is the personal design & development space of Uzwal — a curated collection of UI components, experiments, and ideas built with intention.',
  authors: [{ name: 'Uzwal', url: 'https://github.com/isuzwal' }],
  creator: 'Uzwal',
  metadataBase: new URL('https://quietcraft.uzwal.dev'),
  keywords: [
    'Quiet Craft',
    'Uzwal',
    'personal brand',
    'UI components',
    'design system',
    'Next.js',
    'React',
    'TailwindCSS',
    'dark mode',
    'component library',
    'frontend',
    'accessibility',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://quietcraft.uzwal.dev',
    siteName: 'Quiet Craft',
    title: 'Quiet Craft — Designed & built by Uzwal',
    description:
      'A personal space for UI experiments, components, and thoughtful design. Built with Next.js and a quiet obsession for craft.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Quiet Craft — by Uzwal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Quiet Craft — Designed & built by Uzwal',
    description: 'A personal space for UI experiments, components, and thoughtful design.',
    creator: '@isuzwal',
    images: ['/og-image.png'],
  },
  icons: [
    { rel: 'icon', url: '/favicon.ico' },
    { rel: 'apple-touch-icon', url: '/apple-touch-icon.png' },
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn('antialiased bg-gray-100 dark:bg-neutral-950/80', fontVariables)}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>{children}</TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
