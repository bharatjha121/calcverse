import type { Metadata } from 'next';
import PercentageCalculator from './PercentageCalculator';
import AdPlaceholder from '@/components/common/AdPlaceholder';

export const metadata: Metadata = {
  title: 'Percentage Calculator',
  description: 'A free and easy percentage calculator. Use our interactive sliders to quickly find percentages, such as "what is X% of Y?", for any of your needs.',
};

export default function PercentageCalculatorPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-4 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">Percentage Calculator</h1>
        <p className="text-lg text-muted-foreground">
          Need to figure out a discount, a tip, or just a simple percentage? This tool helps you solve any percentage problem with ease. Just move the sliders and get your answer instantly.
        </p>
      </div>

      <AdPlaceholder />

      <div className="my-8">
        <PercentageCalculator />
      </div>

      <AdPlaceholder />

    </div>
  );
}
