'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Percent, Target } from 'lucide-react';

export default function PercentageCalculator() {
  const [percentage, setPercentage] = useState(20);
  const [baseValue, setBaseValue] = useState(100);

  const result = useMemo(() => {
    return ((percentage / 100) * baseValue).toLocaleString(undefined, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });
  }, [percentage, baseValue]);

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Percent className="text-primary" />
          <span>What is {percentage}% of {baseValue}?</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-4">
           <div className="flex justify-between items-center">
            <Label htmlFor="percentage" className="flex items-center gap-2 text-lg"><Percent/> Percentage</Label>
            <span className="font-bold text-xl text-primary">{percentage}%</span>
          </div>
          <Slider
            id="percentage"
            min={0}
            max={100}
            step={1}
            value={[percentage]}
            onValueChange={(value) => setPercentage(value[0])}
          />
        </div>
        <div className="space-y-4">
           <div className="flex justify-between items-center">
            <Label htmlFor="baseValue" className="flex items-center gap-2 text-lg"><Target/> Base Value</Label>
            <span className="font-bold text-xl text-primary">{baseValue}</span>
          </div>
          <Slider
            id="baseValue"
            min={0}
            max={1000}
            step={1}
            value={[baseValue]}
            onValueChange={(value) => setBaseValue(value[0])}
          />
        </div>
        <Card className="bg-muted/50 text-center">
            <CardHeader>
                <CardTitle>Result</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-6xl font-bold text-primary">{result}</p>
            </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
}
