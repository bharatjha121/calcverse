import type { Metadata } from 'next';
import UnitConverter from './UnitConverter';
import AdPlaceholder from '@/components/common/AdPlaceholder';

export const metadata: Metadata = {
  title: 'Unit Converter',
  description: 'A versatile and easy-to-use unit converter. Quickly convert between different units for length, weight, temperature, and more using our interactive sliders.',
};

export default function UnitConverterPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-4 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">Unit Converter</h1>
        <p className="text-lg text-muted-foreground">
          Whether you're converting meters to feet or kilograms to pounds, our unit converter simplifies the process. Select your units and use the slider to see conversions in real-time.
        </p>
      </div>
      
      <AdPlaceholder />

      <div className="my-8">
        <UnitConverter />
      </div>

      <AdPlaceholder />

    </div>
  );
}
