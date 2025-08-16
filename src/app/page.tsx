import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calculator, Percent, HeartPulse, Lightbulb, MoveRight, Landmark } from 'lucide-react';

const calculators = [
  {
    href: '/unit-converter',
    icon: <Calculator className="h-8 w-8 text-primary" />,
    title: 'Unit Converter',
    description: 'Convert between various units of measurement seamlessly.',
  },
  {
    href: '/percentage-calculator',
    icon: <Percent className="h-8 w-8 text-primary" />,
    title: 'Percentage Calculator',
    description: 'Quickly calculate percentages for any scenario.',
  },
  {
    href: '/bmi-calculator',
    icon: <HeartPulse className="h-8 w-8 text-primary" />,
    title: 'BMI Calculator',
    description: 'Calculate your Body Mass Index to monitor your health.',
  },
  {
    href: '/financial-calculators',
    icon: <Landmark className="h-8 w-8 text-primary" />,
    title: 'Financial Calculators',
    description: 'EMI, Deposits, and other financial tools for the Indian market.',
  },
  {
    href: '/seo-insights',
    icon: <Lightbulb className="h-8 w-8 text-primary" />,
    title: 'AI SEO Insights',
    description: 'Get AI-powered keyword suggestions for your content.',
  },
];

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <section className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl font-headline">
          Welcome to <span className="text-primary">CalcVerse</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Your one-stop destination for a universe of calculators. Simple, fast, and powerful tools for your everyday needs.
        </p>
      </section>

      <section className="mt-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {calculators.map((calc) => (
            <Link href={calc.href} key={calc.title} className="group">
              <Card className="h-full transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl">
                <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                  {calc.icon}
                  <CardTitle className="font-headline">{calc.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{calc.description}</p>
                   <div className="mt-4 flex items-center text-sm font-semibold text-primary group-hover:text-accent">
                    Open Calculator
                    <MoveRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
