import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export function AboutHero() {
  return (
    <section className="grid gap-6 rounded-3xl border border-border/60 bg-card p-6 shadow-sm sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
      {/*──1. Hero Content──────────────────────────*/}
      <div className="flex flex-col justify-center gap-5">
        <Badge className="w-fit rounded-full px-3 py-1 text-xs font-medium">
          About TopChoice
        </Badge>

        <div className="space-y-3">
          <h1 className="max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Simple shopping, carefully curated for everyday life.
          </h1>

          <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            TopChoice is built to make discovery feel easy. We focus on a
            clean selection, clear product details, and a calm browsing
            experience so customers can find what they need without friction.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button className="h-11 rounded-full px-5">
            <Link to="/">Browse products</Link>
          </Button>

          <Button variant="secondary" className="h-11 rounded-full px-5">
            <Link to="/contact">Contact us</Link>
          </Button>
        </div>
      </div>

      {/*──2. Brand Snapshot────────────────────────*/}
      <div className="grid gap-4 rounded-2xl border border-border/60 bg-muted/20 p-5 sm:grid-cols-2 lg:grid-cols-1 lg:p-6">
        <div className="rounded-2xl border border-border/50 bg-background p-5">
          <p className="text-sm font-medium text-muted-foreground">What we value</p>
          <p className="mt-2 text-lg font-semibold">Clarity, trust, and simplicity.</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Every screen should feel straightforward, from discovery to checkout.
          </p>
        </div>

        <div className="rounded-2xl border border-border/50 bg-background p-5">
          <p className="text-sm font-medium text-muted-foreground">What we optimize</p>
          <p className="mt-2 text-lg font-semibold">Less noise, better decisions.</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            The experience is designed to help shoppers move quickly with confidence.
          </p>
        </div>
      </div>
    </section>
  );
}