import type { Metadata } from 'next';
import AdPlaceholder from '@/components/common/AdPlaceholder';
import SeoTool from './SeoTool';

export const metadata: Metadata = {
  title: 'AI SEO Insights',
  description: 'Leverage AI to find the best SEO keywords for your content. Describe your calculator or tool and get a list of optimized keywords to improve search engine rankings.',
};

export default function SeoInsightsPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-4 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">AI-Powered SEO Insights</h1>
        <p className="text-lg text-muted-foreground">
          Unlock the power of AI to boost your content's visibility. Describe your calculator or webpage, and our tool will generate a list of relevant SEO keywords to help you rank higher on search engines.
        </p>
      </div>
      
      <div className="my-8" />
      
      <SeoTool />

      <AdPlaceholder />
    </div>
  );
}
