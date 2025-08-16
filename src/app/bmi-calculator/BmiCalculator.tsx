'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { HeartPulse, Weight, Ruler } from 'lucide-react';

export default function BmiCalculator() {
  const [height, setHeight] = useState(170); // in cm
  const [weight, setWeight] = useState(70); // in kg

  const { bmi, category, color } = useMemo(() => {
    if (height > 0) {
      const heightInMeters = height / 100;
      const calculatedBmi = weight / (heightInMeters * heightInMeters);
      let calculatedCategory = '';
      let categoryColor = '';

      if (calculatedBmi < 18.5) {
        calculatedCategory = 'Underweight';
        categoryColor = 'text-blue-500';
      } else if (calculatedBmi >= 18.5 && calculatedBmi < 24.9) {
        calculatedCategory = 'Normal weight';
        categoryColor = 'text-green-500';
      } else if (calculatedBmi >= 25 && calculatedBmi < 29.9) {
        calculatedCategory = 'Overweight';
        categoryColor = 'text-yellow-500';
      } else {
        calculatedCategory = 'Obesity';
        categoryColor = 'text-red-500';
      }
      return { bmi: calculatedBmi.toFixed(1), category: calculatedCategory, color: categoryColor };
    }
    return { bmi: '0.0', category: 'N/A', color: 'text-muted-foreground' };
  }, [height, weight]);

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <HeartPulse className="text-primary" />
          <span>Calculate Your BMI</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <Label htmlFor="height" className="flex items-center gap-2 text-lg"><Ruler /> Height</Label>
            <span className="font-bold text-xl text-primary">{height} cm</span>
          </div>
          <Slider
            id="height"
            min={100}
            max={250}
            step={1}
            value={[height]}
            onValueChange={(value) => setHeight(value[0])}
          />
        </div>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <Label htmlFor="weight" className="flex items-center gap-2 text-lg"><Weight /> Weight</Label>
            <span className="font-bold text-xl text-primary">{weight} kg</span>
          </div>
          <Slider
            id="weight"
            min={30}
            max={200}
            step={1}
            value={[weight]}
            onValueChange={(value) => setWeight(value[0])}
          />
        </div>
        <Card className="bg-muted/50 text-center">
            <CardHeader>
                <CardTitle>Your BMI is</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-6xl font-bold text-primary">{bmi}</p>
                <p className={`mt-2 text-2xl font-semibold ${color}`}>{category}</p>
            </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
}
