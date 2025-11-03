// @ts-nocheck
'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getArtworkRecommendations, type RecommendationState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Wand2, Loader2, Sparkles } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full md:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Curating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Get Recommendations
        </>
      )}
    </Button>
  );
}

export function AiCurator() {
  const initialState: RecommendationState = {};
  const [state, dispatch] = useActionState(getArtworkRecommendations, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message && state.errors) {
      toast({
        variant: 'destructive',
        title: 'Validation Error',
        description: state.errors.preferences?.join(' '),
      });
    }
    if(!state.errors && !state.recommendations) {
      formRef.current?.reset();
    }
  }, [state, toast]);

  return (
    <Card className="max-w-4xl mx-auto shadow-lg">
      <CardHeader className="text-center">
        <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit mb-4 border-2 border-primary/20">
          <Wand2 className="h-8 w-8 text-primary" />
        </div>
        <CardTitle className="font-headline text-4xl">Your Personal AI Curator</CardTitle>
        <CardDescription className="text-lg">
          Describe your taste in art—styles, artists, colors, or moods—and our AI will suggest pieces you might love.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={dispatch} className="space-y-4">
          <div className="space-y-2">
            <Textarea
              name="preferences"
              placeholder="e.g., 'I love vibrant, abstract oil paintings similar to Gerhard Richter, with a lot of texture and warm colors like red and yellow.'"
              rows={4}
              className="text-base"
              defaultValue={state.input ?? ''}
              aria-describedby="preferences-error"
            />
            {state.errors?.preferences && (
              <p id="preferences-error" className="text-sm font-medium text-destructive">
                {state.errors.preferences[0]}
              </p>
            )}
          </div>
          <div className="flex justify-center">
            <SubmitButton />
          </div>
        </form>

        {state.recommendations && (
          <div className="mt-8">
            <Alert>
              <Sparkles className="h-4 w-4" />
              <AlertTitle className="font-headline text-xl">{state.message}</AlertTitle>
              <AlertDescription>
                <ul className="mt-2 list-disc list-inside space-y-1">
                  {state.recommendations.map((rec, index) => (
                    <li key={index}>{rec}</li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          </div>
        )}
         {!state.recommendations && state.message && !state.errors && (
          <div className="mt-8">
             <Alert variant="destructive">
               <AlertTitle>No Results</AlertTitle>
               <AlertDescription>{state.message}</AlertDescription>
             </Alert>
          </div>
         )}
      </CardContent>
    </Card>
  );
}
