import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CheckCircle2, LayoutGrid, ShieldCheck } from 'lucide-react';

const values = [
  {
    icon: LayoutGrid,
    title: 'Curated selection',
    description:
      'We keep the catalog focused so customers can find relevant products faster.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted experience',
    description:
      'Clear product presentation and consistent UI help every step feel reliable.',
  },
  {
    icon: CheckCircle2,
    title: 'Simple support',
    description:
      'When customers need help, the path to reach us stays short and easy to follow.',
  },
];

export function AboutValues() {
  return (
    <section className="space-y-6">
      {/*──1. Section Header────────────────────────*/}
      <div className="max-w-2xl space-y-2">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Why we exist
        </p>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          A calm, professional shopping experience matters.
        </h2>
        <p className="text-sm leading-7 text-muted-foreground sm:text-base">
          We keep the interface light and direct so the content stays the focus.
        </p>
      </div>

      <Separator />

      {/*──2. Value Cards───────────────────────────*/}
      <div className="grid gap-4 md:grid-cols-3">
        {values.map((value) => {
          const Icon = value.icon;

          return (
            <Card key={value.title} className="border-border/60 shadow-sm">
              <CardHeader className="space-y-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>

                <CardTitle className="text-lg">{value.title}</CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}