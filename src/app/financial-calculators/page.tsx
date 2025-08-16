import type { Metadata } from 'next';
import FinancialCalculators from './FinancialCalculators';
import AdPlaceholder from '@/components/common/AdPlaceholder';

export const metadata: Metadata = {
  title: 'Financial Calculators India',
  description: 'Calculate your EMIs for Home, Personal, and Car loans, or estimate your returns on Fixed Deposits (FD). Easy-to-use financial tools for the Indian market.',
};

export default function FinancialCalculatorsPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-4 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">Financial Calculators</h1>
        <p className="text-lg text-muted-foreground">
          Your one-stop solution for financial planning in India. Whether you're taking a loan or making a deposit, our tools can help you make informed decisions.
        </p>
      </div>

      <AdPlaceholder />

      <div className="my-8">
        <FinancialCalculators />
      </div>

      <AdPlaceholder />

    </div>
  );
}
