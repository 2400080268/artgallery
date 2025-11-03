'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { mockArtworks, mockExhibitions } from '@/lib/data';
import { ArtworkCard } from '@/components/artwork-card';
import { ExhibitionCard } from '@/components/exhibition-card';
import { AiCurator } from '@/components/ai-curator';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

export default function HomePage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');
  const { user } = useUser();
  const firestore = useFirestore();

  const userProfileRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userProfileRef);

  const WelcomeMessage = () => {
    if (isProfileLoading) {
      return <Skeleton className="h-12 w-96" />;
    }
    if (userProfile && userProfile.username) {
      return (
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl tracking-wider drop-shadow-lg">
          Welcome, {userProfile.username}
        </h1>
      );
    }
    return (
      <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl tracking-wider drop-shadow-lg">
        Art that Speaks
      </h1>
    );
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] md:h-[80vh] text-white">
        {heroImage && (
           <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center p-4">
          <WelcomeMessage />
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90">
            Experience a new dimension of art. Explore curated collections, discover emerging artists, and find the perfect piece to inspire your world.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="font-bold text-lg">
              <Link href="/gallery">Explore Gallery</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="font-bold text-lg">
              <Link href="/#exhibitions">Upcoming Exhibitions</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Artworks */}
      <section id="artworks" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-4xl md:text-5xl text-center mb-12">Featured Artworks</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {mockArtworks.slice(0, 4).map((artwork) => (
              <ArtworkCard key={artwork.id} artwork={artwork} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link href="/gallery">View All Artworks</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Upcoming Exhibitions */}
      <section id="exhibitions" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-4xl md:text-5xl text-center mb-12">Upcoming Exhibitions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockExhibitions.slice(0, 3).map((exhibition) => (
              <ExhibitionCard key={exhibition.id} exhibition={exhibition} />
            ))}
          </div>
        </div>
      </section>

      {/* AI Curator Section */}
      <section id="ai-curator" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <AiCurator />
        </div>
      </section>
    </div>
  );
}
