'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { Landmark, PiggyBank, Car, Home, User } from 'lucide-react';

const loanTypes = {
  home: { name: 'Home Loan', icon: <Home />, defaultInterest: 8.5, defaultTenure: 20 },
  personal: { name: 'Personal Loan', icon: <User />, defaultInterest: 11, defaultTenure: 5 },
  car: { name: 'Car Loan', icon: <Car />, defaultInterest: 9.5, defaultTenure: 7 },
};
type LoanType = keyof typeof loanTypes;

function LoanCalculator() {
  const [loanType, setLoanType] = useState<LoanType>('home');
  const [amount, setAmount] = useState(2500000); // 25 Lakhs
  const [interest, setInterest] = useState(loanTypes.home.defaultInterest);
  const [tenure, setTenure] = useState(loanTypes.home.defaultTenure); // in years

  const handleLoanTypeChange = (type: LoanType) => {
    setLoanType(type);
    setInterest(loanTypes[type].defaultInterest);
    setTenure(loanTypes[type].defaultTenure);
  };

  const { emi, totalInterest, totalPayment, chartData } = useMemo(() => {
    const principal = amount;
    const rate = interest / 12 / 100;
    const n = tenure * 12;

    if (principal > 0 && rate > 0 && n > 0) {
      const calculatedEmi = (principal * rate * Math.pow(1 + rate, n)) / (Math.pow(1 + rate, n) - 1);
      const calculatedTotalPayment = calculatedEmi * n;
      const calculatedTotalInterest = calculatedTotalPayment - principal;

      return {
        emi: Math.round(calculatedEmi),
        totalInterest: Math.round(calculatedTotalInterest),
        totalPayment: Math.round(calculatedTotalPayment),
        chartData: [
          { name: 'Principal Amount', value: principal },
          { name: 'Total Interest', value: Math.round(calculatedTotalInterest) },
        ],
      };
    }
    return { emi: 0, totalInterest: 0, totalPayment: 0, chartData: [] };
  }, [amount, interest, tenure]);

  const COLORS = ['hsl(var(--primary))', 'hsl(var(--muted))'];

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Landmark className="text-primary" /> Loan EMI Calculator
        </CardTitle>
        <CardDescription>Calculate your Equated Monthly Installment (EMI) for various loans.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-center">
            <Tabs value={loanType} onValueChange={(val) => handleLoanTypeChange(val as LoanType)} className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="home"><Home className="mr-2"/>Home</TabsTrigger>
                    <TabsTrigger value="personal"><User className="mr-2"/>Personal</TabsTrigger>
                    <TabsTrigger value="car"><Car className="mr-2"/>Car</TabsTrigger>
                </TabsList>
            </Tabs>
        </div>

        <div className="space-y-4">
          <Label htmlFor="amount" className="text-lg">Loan Amount (₹)</Label>
          <Input id="amount" type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="text-xl font-bold text-primary" />
          <Slider min={100000} max={20000000} step={50000} value={[amount]} onValueChange={(v) => setAmount(v[0])} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
                <Label htmlFor="interest" className="text-lg">Interest Rate (%)</Label>
                <Input id="interest" type="number" step="0.1" value={interest} onChange={(e) => setInterest(Number(e.target.value))} className="text-xl font-bold text-primary" />
                <Slider min={6} max={20} step={0.1} value={[interest]} onValueChange={(v) => setInterest(v[0])} />
            </div>
            <div className="space-y-4">
                <Label htmlFor="tenure" className="text-lg">Loan Tenure (Years)</Label>
                <Input id="tenure" type="number" value={tenure} onChange={(e) => setTenure(Number(e.target.value))} className="text-xl font-bold text-primary" />
                <Slider min={1} max={30} step={1} value={[tenure]} onValueChange={(v) => setTenure(v[0])} />
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-4 text-center md:text-left">
                 <Card className="bg-muted/50 p-6">
                    <p className="text-lg text-muted-foreground">Monthly EMI</p>
                    <p className="text-4xl font-bold text-primary">₹ {emi.toLocaleString('en-IN')}</p>
                </Card>
                 <Card className="bg-muted/50 p-4">
                    <p className="text-md text-muted-foreground">Total Interest</p>
                    <p className="text-2xl font-semibold text-primary">₹ {totalInterest.toLocaleString('en-IN')}</p>
                </Card>
                 <Card className="bg-muted/50 p-4">
                    <p className="text-md text-muted-foreground">Total Payment</p>
                    <p className="text-2xl font-semibold text-primary">₹ {totalPayment.toLocaleString('en-IN')}</p>
                </Card>
            </div>
             <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label>
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`}/>
                    </PieChart>
                </ResponsiveContainer>
                 <div className="flex justify-center space-x-4 text-sm mt-2">
                    <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[0]}}></div>Principal</div>
                    <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[1]}}></div>Interest</div>
                </div>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}

function DepositCalculator() {
  const [principal, setPrincipal] = useState(100000);
  const [rate, setRate] = useState(7.0);
  const [years, setYears] = useState(5);

  const { maturityValue, totalInterest } = useMemo(() => {
    // Assuming compound interest compounded annually for simplicity
    const n = 1; // Compounded annually
    const t = years;
    const calculatedMaturity = principal * Math.pow((1 + rate / (100 * n)), n * t);
    const calculatedInterest = calculatedMaturity - principal;
    return {
      maturityValue: Math.round(calculatedMaturity),
      totalInterest: Math.round(calculatedInterest),
    };
  }, [principal, rate, years]);
  
  return (
      <Card className="shadow-lg">
          <CardHeader>
              <CardTitle className="flex items-center gap-2">
                  <PiggyBank className="text-primary" /> Fixed Deposit (FD) Calculator
              </CardTitle>
              <CardDescription>Estimate the returns on your lump sum investment.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
              <div className="space-y-4">
                  <Label htmlFor="principal" className="text-lg">Investment Amount (₹)</Label>
                  <Input id="principal" type="number" value={principal} onChange={e => setPrincipal(Number(e.target.value))} className="text-xl font-bold text-primary" />
                  <Slider min={1000} max={10000000} step={1000} value={[principal]} onValueChange={v => setPrincipal(v[0])} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <Label htmlFor="fd-rate" className="text-lg">Interest Rate (%)</Label>
                    <Input id="fd-rate" type="number" step="0.1" value={rate} onChange={e => setRate(Number(e.target.value))} className="text-xl font-bold text-primary" />
                    <Slider min={4} max={12} step={0.1} value={[rate]} onValueChange={v => setRate(v[0])} />
                </div>
                <div className="space-y-4">
                    <Label htmlFor="fd-years" className="text-lg">Tenure (Years)</Label>
                    <Input id="fd-years" type="number" value={years} onChange={e => setYears(Number(e.target.value))} className="text-xl font-bold text-primary" />
                    <Slider min={1} max={15} step={1} value={[years]} onValueChange={v => setYears(v[0])} />
                </div>
              </div>
              <Card className="bg-muted/50 text-center">
                  <CardHeader>
                      <CardTitle>Maturity Value</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                      <p className="text-5xl font-bold text-primary">₹ {maturityValue.toLocaleString('en-IN')}</p>
                      <p className="text-muted-foreground">Total Interest Earned: ₹ {totalInterest.toLocaleString('en-IN')}</p>
                  </CardContent>
              </Card>
          </CardContent>
      </Card>
  );
}


export default function FinancialCalculators() {
  return (
    <Tabs defaultValue="loan" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="loan">
          <Landmark className="mr-2" /> Loan EMI
        </TabsTrigger>
        <TabsTrigger value="deposit">
          <PiggyBank className="mr-2" /> Deposit
        </TabsTrigger>
      </TabsList>
      <TabsContent value="loan" className="mt-6">
        <LoanCalculator />
      </TabsContent>
      <TabsContent value="deposit" className="mt-6">
        <DepositCalculator />
      </TabsContent>
    </Tabs>
  );
}
