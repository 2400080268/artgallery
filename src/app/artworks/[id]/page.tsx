'use client';

import Image from 'next/image';
import { mockArtworks } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useUser, useFirestore, useAuth } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import React, { useEffect, useState } from 'react';

export default function ArtworkDetailPage({ params }: { params: { id: string } }) {
  // Safely handle params in a client component to avoid Next.js promise-related errors.
  const [artworkId, setArtworkId] = useState<string | null>(null);
  useEffect(() => {
    setArtworkId(params.id);
  }, [params.id]);

  const artwork = artworkId ? mockArtworks.find((art) => art.id === artworkId) : null;
  const { user } = useUser();
  const firestore = useFirestore();
  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  if (!artwork) {
    // Let's show a loading state or a not found message if the ID is not resolved yet or artwork is not found
    // `notFound()` can be called if artworkId is resolved but no artwork is found
    if (artworkId && !artwork) {
      notFound();
    }
    // You can return a loading spinner here while artworkId is null
    return <div>Loading...</div>;
  }

  const handleOrder = async () => {
    if (!user || !firestore) {
      router.push('/login');
      return;
    }

    const orderData = {
      userId: user.uid,
      artworkId: artwork.id,
      artworkTitle: artwork.title,
      artworkPrice: artwork.price,
      orderDate: new Date().toISOString(),
      status: 'Processing' as const,
    };

    const ordersCollection = collection(firestore, 'users', user.uid, 'orders');
    addDocumentNonBlocking(ordersCollection, orderData)

    toast({
      title: 'Order Successful!',
      description: `Your order for "${artwork.title}" has been placed and will be delivered soon.`,
    });
  };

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
            <Button size="lg" className="w-full sm:w-auto text-lg font-bold" onClick={handleOrder}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Order Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
