import Image from 'next/image';
import { mockArtworks } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ArtworkDetailPage({ params }: { params: { id: string } }) {
  const artwork = mockArtworks.find((art) => art.id === params.id);

  if (!artwork) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === artwork.imageId);

  return (
    <div className="container mx-auto px-4 py-12">
        <Button asChild variant="ghost" className="mb-8">
            <Link href="/gallery">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Gallery
            </Link>
        </Button>
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start">
        <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-lg">
          {image && (
            <Image
              src={image.imageUrl}
              alt={artwork.title}
              fill
              className="object-cover"
              sizes="50vw"
              data-ai-hint={image.imageHint}
            />
          )}
        </div>
        <div>
          <Badge variant="secondary" className="mb-4">{artwork.category}</Badge>
          <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl mb-2">{artwork.title}</h1>
          <p className="text-xl text-muted-foreground mb-6">by {artwork.artist}</p>
          <p className="text-lg mb-8">{artwork.description}</p>
          <div className="bg-muted/50 rounded-lg p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Price</p>
              <p className="text-4xl font-bold text-primary">${artwork.price.toLocaleString()}</p>
            </div>
            <Button size="lg" className="w-full sm:w-auto text-lg font-bold">
              <ShoppingCart className="mr-2 h-5 w-5" />
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
