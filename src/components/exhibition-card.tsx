import Image from 'next/image';
import type { Exhibition } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Calendar } from 'lucide-react';

interface ExhibitionCardProps {
  exhibition: Exhibition;
}

export function ExhibitionCard({ exhibition }: ExhibitionCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === exhibition.imageId);
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="block aspect-video relative">
          {image && (
            <Image
              src={image.imageUrl}
              alt={exhibition.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint={image.imageHint}
            />
          )}
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <CardTitle className="font-headline text-2xl mb-2">{exhibition.title}</CardTitle>
        <CardDescription>{exhibition.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-6 pt-0 bg-muted/50">
        <div className="flex items-center text-sm text-muted-foreground">
          <Calendar className="mr-2 h-4 w-4" />
          <span>{formatDate(exhibition.startDate)} - {formatDate(exhibition.endDate)}</span>
        </div>
      </CardFooter>
    </Card>
  );
}
