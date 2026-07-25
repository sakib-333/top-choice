import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export function AboutCTA() {
  return (
    <section className="rounded-3xl border border-border/60 bg-secondary px-6 py-8 text-secondary-foreground sm:px-8 sm:py-10">
      {/*──1. CTA Content───────────────────────────*/}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl space-y-2">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-secondary-foreground/70">
            Ready to explore
          </p>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Visit the catalog or reach out if you want to know more.
          </h2>
          <p className="text-sm leading-7 text-secondary-foreground/75 sm:text-base">
            We keep the next step obvious so visitors can move from reading to
            action without confusion.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button className="h-11 rounded-full px-5">
            <Link to="/">Shop now</Link>
          </Button>

          <Button variant="outline" className="h-11 rounded-full px-5 text-secondary">
            <Link to="/contact">Get in touch</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}