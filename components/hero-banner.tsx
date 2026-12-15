import { ArrowDown, ArrowRight } from 'lucide-react';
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
    <div className="relative overflow-hidden border-b border-border/60" data-testid="hero-banner">
      <Image
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dojo_ninja-QHGSv5kXbupUH9njcNAm7UAYY39rof.webp"
        alt="Dojo Background"
        fill
        className="object-cover"
        priority
        data-testid="hero-background"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/75 to-background z-10" />

      <div className="absolute inset-0 overflow-hidden z-[5] pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 md:w-96 h-72 md:h-96 bg-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-72 md:w-96 h-72 md:h-96 bg-cyan-500/20 rounded-full blur-3xl" />
      </div>

      <div
        className="relative z-20 container max-w-5xl mx-auto px-4 py-12 sm:py-16 md:py-24 text-center"
        data-testid="hero-content"
      >
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-300 via-cyan-300 to-purple-300 leading-tight"
            data-testid="hero-title"
          >
            Practice QA in the Dojo
          </h1>

          <p
            className="text-slate-200 max-w-2xl mx-auto mb-8 text-base sm:text-lg leading-relaxed"
            data-testid="hero-description"
          >
            Test real UI components right away, explore the REST API, or launch a private Kanban board for end-to-end automation.
          </p>

          <div
            className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center items-stretch sm:items-center w-full sm:w-auto mb-10"
            data-testid="hero-cta"
          >
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto rounded-full px-7 text-base font-semibold shadow-lg shadow-purple-900/40"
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
                    className="w-full sm:w-auto rounded-full px-7 text-base font-medium border-white/30 bg-background/80 text-white hover:bg-white/15 hover:text-white"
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
                    className="w-full sm:w-auto rounded-full px-7 text-base font-medium border-white/30 bg-background/80 text-white hover:bg-white/15 hover:text-white"
                    data-testid="start-practicing-button"
                  >
                    <Link href="/login">
                      Practice board
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </Link>
                  </Button>
                )}
          </div>

          <p className="text-sm text-slate-300 mb-8 max-w-lg" data-testid="hero-features-text">
            Need endpoints, selectors, or DB setup? Visit the
            {' '}
            <Link
              href="/qa"
              className="text-cyan-300 hover:text-cyan-200 underline underline-offset-4 font-medium"
              data-testid="hero-qa-link"
            >
              QA Testability Guide
            </Link>
            .
          </p>

          <div data-testid="framework-section">
            <p className="text-xs text-slate-400 uppercase tracking-widest mb-4 font-medium">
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
                    className="relative w-12 h-12 md:w-14 md:h-14 overflow-hidden rounded-xl bg-white/10 backdrop-blur-md border border-white/15 p-2.5 transition-all duration-200 group-hover:scale-105 group-hover:bg-white/15 group-hover:border-cyan-400/50"
                    data-testid={`framework-logo-${framework.alt.toLowerCase()}`}
                  >
                    <Image
                      src={framework.src}
                      alt={framework.alt}
                      fill
                      className="object-contain p-1"
                    />
                  </div>
                  <p className="text-xs text-slate-300 mt-1.5 text-center">
                    {framework.alt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent z-20 pointer-events-none" />
    </div>
  );
}

export function HeroBanner() {
  // @ts-expect-error Async Server Component
  return <HeroBannerAsync />;
}
