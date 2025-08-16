'use client';

import { useState, useMemo, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calculator, ArrowRight } from 'lucide-react';

const units = {
  m: { name: 'Meters', toBase: 1 },
  ft: { name: 'Feet', toBase: 0.3048 },
  in: { name: 'Inches', toBase: 0.0254 },
};

type Unit = keyof typeof units;

export default function UnitConverter() {
  const [value, setValue] = useState(1);
  const [fromUnit, setFromUnit] = useState<Unit>('m');
  const [toUnit, setToUnit] = useState<Unit>('ft');

  const convertedValue = useMemo(() => {
    if (fromUnit === toUnit) return value;
    const valueInMeters = value * units[fromUnit].toBase;
    const result = valueInMeters / units[toUnit].toBase;
    return result.toLocaleString(undefined, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 4,
    });
  }, [value, fromUnit, toUnit]);
  
  const handleValueChange = (val: number) => {
    if(!isNaN(val)) {
        setValue(val);
    }
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="text-primary" />
          <span>Length Converter</span>
        </CardTitle>
        <CardDescription>
            {value} {units[fromUnit].name} is equal to {convertedValue} {units[toUnit].name}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <Label htmlFor="value" className="text-lg">Value to Convert</Label>
            <Input 
                id="value" 
                type="number" 
                value={value}
                onChange={(e) => handleValueChange(parseFloat(e.target.value))}
                className="w-32"
            />
          </div>
          <Slider
            min={0}
            max={1000}
            step={1}
            value={[value]}
            onValueChange={(val) => handleValueChange(val[0])}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4 text-center">
            <div>
                <Label htmlFor="fromUnit" className="mb-2 block">From</Label>
                 <Select value={fromUnit} onValueChange={(val: Unit) => setFromUnit(val)}>
                    <SelectTrigger id="fromUnit">
                        <SelectValue placeholder="From" />
                    </SelectTrigger>
                    <SelectContent>
                        {Object.entries(units).map(([key, {name}]) => (
                            <SelectItem key={key} value={key}>{name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
           
            <div className="pt-8">
                <ArrowRight className="h-6 w-6 text-muted-foreground mx-auto" />
            </div>

            <div>
                <Label htmlFor="toUnit" className="mb-2 block">To</Label>
                <Select value={toUnit} onValueChange={(val: Unit) => setToUnit(val)}>
                    <SelectTrigger id="toUnit">
                        <SelectValue placeholder="To" />
                    </SelectTrigger>
                    <SelectContent>
                        {Object.entries(units).map(([key, {name}]) => (
                            <SelectItem key={key} value={key}>{name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
        </div>

        <Card className="bg-muted/50 text-center">
            <CardHeader>
                <CardTitle>Result</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-4xl font-bold text-primary">{convertedValue}</p>
                 <p className="text-lg text-muted-foreground">{units[toUnit].name}</p>
            </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
}
