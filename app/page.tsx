import { ExerciseCatalog } from '@features/practice';
import { HeroBanner } from '@/components/hero-banner';

export default async function Home() {
  return (
    <>
      <HeroBanner />
      <section
        className="flex-1 scroll-mt-20"
        id="components-section"
        data-testid="components-section"
      >
        <div className="container max-w-6xl mx-auto px-4 py-12 sm:py-16">
          <div className="mb-8 text-center space-y-2">
            <h2 className="text-3xl font-bold" data-testid="components-heading">
              Academy Practice Components
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
              Pick any training drill to practice UI selectors, assertions, and edge cases with no account required.
            </p>
          </div>
          <ExerciseCatalog />
        </div>
      </section>
    </>
  );
}
