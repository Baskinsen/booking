import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { ArrowUpRight } from 'lucide-react';
import { Mark } from '@/components/mark';
import { ThemeSwitch } from '@/components/theme-switch';
import { SITE } from '@/constants/site';
import { DEFAULT_THEME, THEME_INIT_SCRIPT } from '@/constants/theme';
import '@baskinsen/booking/styles.css';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: `Book a call · ${SITE.ownerName}`,
  description: SITE.description,
  openGraph: {
    type: 'website',
    siteName: SITE.ownerName,
    title: `Book a call with ${SITE.ownerName}`,
    description: SITE.description,
  },
};

// Next.js requires the root layout to be a default export.
export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        {/* Sets the saved or system theme before first paint, so there is no flash. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <header className="mx-auto flex w-full max-w-[1120px] items-center justify-between px-5 py-5 sm:px-8">
          <a href={SITE.portfolioUrl} className="flex items-center gap-2 font-mono text-[13px] text-fg">
            <Mark className="size-5 text-accent" />
            <span>
              ~/{SITE.handle}
              <span className="text-faint">/book</span>
            </span>
          </a>
          <div className="flex items-center gap-4">
            <a
              href={SITE.portfolioUrl}
              className="hidden items-center gap-1 font-mono text-[13px] text-muted transition-colors hover:text-fg sm:inline-flex"
            >
              portfolio <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
            </a>
            <ThemeSwitch />
          </div>
        </header>
        <main id="main" className="flex-1">
          {children}
        </main>
        <footer className="mx-auto w-full max-w-[1120px] px-5 py-8 font-mono text-[12px] text-faint sm:px-8">
          {SITE.handle}@lagos:~$ echo &quot;let&apos;s build&quot;
        </footer>
      </body>
    </html>
  );
}
