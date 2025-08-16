'use server';

import { seoKeywordSuggestions } from '@/ai/flows/seo-keyword-suggestions';
import { z } from 'zod';

const formSchema = z.object({
  description: z.string().min(10, 'Please enter a description of at least 10 characters.'),
});

type State = {
  success: boolean;
  message?: string;
  keywords?: string[];
}

export async function getKeywordSuggestions(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = formSchema.safeParse({
    description: formData.get('description'),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: validatedFields.error.flatten().fieldErrors.description?.join(', ') || 'Invalid input.',
    };
  }

  try {
    const result = await seoKeywordSuggestions({
      calculatorDescription: validatedFields.data.description,
    });
    return {
      success: true,
      keywords: result.keywords,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: 'Failed to generate SEO keywords. Please try again later.',
    };
  }
}
