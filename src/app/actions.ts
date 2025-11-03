// @ts-nocheck
'use server';
import { artworkRecommendation } from '@/ai/flows/artwork-recommendation';
import { z } from 'zod';

const schema = z.object({
  preferences: z.string().min(10, { message: 'Please describe your preferences in more detail (at least 10 characters).' }),
});

export type RecommendationState = {
  message?: string | null;
  recommendations?: string[];
  errors?: {
    preferences?: string[];
  };
  input?: string;
};

export async function getArtworkRecommendations(
  prevState: RecommendationState,
  formData: FormData,
): Promise<RecommendationState> {
  const preferences = formData.get('preferences');
  const validatedFields = schema.safeParse({
    preferences: preferences,
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Failed to get recommendations.',
      input: preferences as string,
    };
  }

  try {
    const result = await artworkRecommendation({ userPreferences: validatedFields.data.preferences });
    if (result.recommendations && result.recommendations.length > 0) {
      return { recommendations: result.recommendations, message: 'Here are your personal recommendations!' };
    }
    return { message: "We couldn't find any recommendations based on your preferences. Try being more descriptive!", input: preferences as string };
  } catch (error) {
    console.error(error);
    return { message: 'An error occurred on our end. Please try again later.', input: preferences as string };
  }
}
