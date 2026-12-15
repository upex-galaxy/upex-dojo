import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { auth } from '@/lib/auth';

const FRAMEWORKS = [
  {
    href: 'https://docs.cypress.io/',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-DeHKQR6zrjNrxmBijhIYF9pgPUoe6e.png',
    alt: 'Cypress',
  },
  {
    href: 'https://playwright.dev/docs/getting-started-vscode',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/playwright_profile-0MyzvaC87RMY6zFrYyXX2V1cHFjKDt.png',
    alt: 'Playwright',
  },
  {
    href: 'https://www.selenium.dev/documentation/',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-94Orl1F184tPDqCzSzUQ3BbBQFIXkQ.png',
    alt: 'Selenium',
  },
];

async function HeroBannerAsync() {
  const session = await auth();
  const isAuthenticated = !!session?.user;

  return (
    <div
      className="relative overflow-hidden border-b border-border/70 bg-gradient-to-b from-sky-50 via-background to-background dark:from-[#060B16] dark:via-[#0B1528] dark:to-background"
      data-testid="hero-banner"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-70 dark:opacity-100"
        data-testid="hero-background"
        aria-hidden="true"
      >
        <div className="absolute -top-24 left-1/4 w-80 md:w-[28rem] h-80 md:h-[28rem] bg-sky-400/20 dark:bg-sky-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/5 w-72 md:w-96 h-72 md:h-96 bg-amber-400/15 dark:bg-amber-500/15 rounded-full blur-3xl" />
        <svg
          className="absolute inset-0 h-full w-full opacity-25 dark:opacity-35"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern id="academy-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.6"
                className="text-sky-700/25 dark:text-sky-400/20"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#academy-grid)" />
        </svg>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-500/60 to-transparent" />
      </div>

      <div
        className="relative z-20 container max-w-5xl mx-auto px-4 py-12 sm:py-16 md:py-24 text-center"
        data-testid="hero-content"
      >
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 dark:bg-sky-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-sky-800 dark:text-sky-300 mb-5">
            <Sparkles className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>UPEX Obi Wan · QA Academy</span>
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-sky-700 to-amber-600 dark:from-white dark:via-sky-300 dark:to-amber-300 leading-tight"
            data-testid="hero-title"
          >
            Train Your QA Craft at UPEX Obi Wan
          </h1>

          <p
            className="text-muted-foreground dark:text-slate-300 max-w-2xl mx-auto mb-8 text-base sm:text-lg leading-relaxed"
            data-testid="hero-description"
          >
            Master real UI components, verify REST API contracts, or launch a private Padawan Kanban board for end-to-end automation drills.
          </p>

          <div
            className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center items-stretch sm:items-center w-full sm:w-auto mb-10"
            data-testid="hero-cta"
          >
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto rounded-full px-7 text-base font-semibold shadow-lg shadow-sky-600/20 dark:shadow-sky-500/25"
              data-testid="explore-components-button"
            >
              <Link href="/#components-section">
                Practice UI
                <ArrowDown className="h-4 w-4 shrink-0" />
              </Link>
            </Button>

            {isAuthenticated
              ? (
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto rounded-full px-7 text-base font-medium border-sky-600/40 dark:border-sky-400/40 bg-card/85 hover:bg-accent"
                    data-testid="go-to-dashboard-button"
                  >
                    <Link href="/dashboard">
                      Practice board
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </Link>
                  </Button>
                )
              : (
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto rounded-full px-7 text-base font-medium border-sky-600/40 dark:border-sky-400/40 bg-card/85 hover:bg-accent"
                    data-testid="start-practicing-button"
                  >
                    <Link href="/login">
                      Practice board
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </Link>
                  </Button>
                )}
          </div>

          <p className="text-sm text-muted-foreground mb-8 max-w-lg" data-testid="hero-features-text">
            Need endpoints, selectors, or DB setup? Visit the
            {' '}
            <Link
              href="/qa"
              className="text-sky-700 hover:text-sky-600 dark:text-sky-300 dark:hover:text-sky-200 underline underline-offset-4 font-medium"
              data-testid="hero-qa-link"
            >
              QA Testability Guide
            </Link>
            .
          </p>

          <div data-testid="framework-section">
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4 font-medium">
              Practice with your favorite tools
            </p>
            <div
              className="flex justify-center items-center gap-6 md:gap-8"
              data-testid="framework-logos"
            >
              {FRAMEWORKS.map(framework => (
                <Link
                  key={framework.alt}
                  href={framework.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl"
                  data-testid={`framework-link-${framework.alt.toLowerCase()}`}
                >
                  <div
                    className="relative w-12 h-12 md:w-14 md:h-14 overflow-hidden rounded-xl bg-card/90 dark:bg-white/10 backdrop-blur-md border border-border dark:border-white/15 p-2.5 transition-all duration-200 group-hover:scale-105 group-hover:border-sky-500/60 shadow-sm"
                    data-testid={`framework-logo-${framework.alt.toLowerCase()}`}
                  >
                    <Image
                      src={framework.src}
                      alt={framework.alt}
                      fill
                      className="object-contain p-1"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1.5 text-center font-medium">
                    {framework.alt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-background to-transparent z-20 pointer-events-none" />
    </div>
  );
}

export function HeroBanner() {
  // @ts-expect-error Async Server Component
  return <HeroBannerAsync />;
}
