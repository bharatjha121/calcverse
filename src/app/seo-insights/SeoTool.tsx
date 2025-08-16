'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getKeywordSuggestions } from '@/app/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, Loader2 } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Lightbulb className="mr-2 h-4 w-4" />}
      Generate Keywords
    </Button>
  );
}

export default function SeoTool() {
  const [state, formAction] = useFormState(getKeywordSuggestions, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.success === false && state.message) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <Card className="shadow-lg">
      <form action={formAction}>
        <CardHeader>
          <CardTitle>Keyword Generator</CardTitle>
          <CardDescription>Enter a description of your calculator page to get SEO keyword ideas.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid w-full gap-1.5">
            <Label htmlFor="description">Calculator Description</Label>
            <Textarea
              placeholder="e.g., A simple calculator to determine Body Mass Index (BMI) based on height and weight..."
              id="description"
              name="description"
              required
              rows={5}
            />
          </div>
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>
      {state.success && state.keywords && (
        <CardContent>
          <h3 className="text-lg font-semibold mb-4">Suggested Keywords:</h3>
          <div className="flex flex-wrap gap-2">
            {state.keywords.map((keyword) => (
              <Badge key={keyword} variant="secondary" className="text-md py-1 px-3">
                {keyword}
              </Badge>
            ))}
          </div>
        </CardContent>
      )}
    </Card>
  );
}
