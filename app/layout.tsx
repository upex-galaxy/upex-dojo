import type React from 'react';
import { Inter, Playfair_Display } from 'next/font/google';
import { Footer } from '@/components/footer';
import { MainNav } from '@/components/main-nav';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-playfair',
});

export const metadata = {
  title: 'UPEX Obi Wan - QA Academy & Automation Practice',
  description: 'Jedi QA Academy onboarding platform for practicing UI, API, and Kanban board test automation',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans min-h-screen flex flex-col`}>
        <ThemeProvider>
          <div className="flex flex-col min-h-screen" data-testid="app-container">
            <header
              className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60"
              data-testid="app-header"
            >
              <div className="container max-w-7xl mx-auto">
                <MainNav />
              </div>
            </header>
            <main className="flex-grow" data-testid="app-main-content">
              {children}
            </main>
            <Footer />
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
