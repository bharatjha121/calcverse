import type { Metadata } from 'next';
import AdPlaceholder from '@/components/common/AdPlaceholder';
import BmiCalculator from './BmiCalculator';

export const metadata: Metadata = {
  title: 'BMI Calculator',
  description: 'Calculate your Body Mass Index (BMI) quickly and easily. Use our simple tool with interactive sliders to check if you are in a healthy weight range.',
};

export default function BmiCalculatorPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-4 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">Body Mass Index (BMI) Calculator</h1>
        <p className="text-lg text-muted-foreground">
          BMI is a measure that uses your height and weight to work out if your weight is healthy. Our calculator makes it easy to find your BMI and understand what it means.
        </p>
      </div>

      <AdPlaceholder />

      <BmiCalculator />

      <AdPlaceholder />
    </div>
  );
}
