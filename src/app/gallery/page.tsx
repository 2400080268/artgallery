'use client';
import { useState } from 'react';
import { ArtworkCard } from '@/components/artwork-card';
import { Button } from '@/components/ui/button';
import { mockArtworks } from '@/lib/data';
import type { Artwork } from '@/lib/types';
import { cn } from '@/lib/utils';

const categories = ['All', 'Painting', 'Sculpture', 'Photography', 'Digital Art'];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredArtworks = activeFilter === 'All'
    ? mockArtworks
    : mockArtworks.filter(artwork => artwork.category === activeFilter);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl">Gallery</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Explore our curated collection of fine art from talented artists around the globe.
        </p>
      </div>

      <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-12">
        {categories.map(category => (
          <Button
            key={category}
            variant={activeFilter === category ? 'default' : 'outline'}
            onClick={() => setActiveFilter(category)}
            className={cn(
                "transition-all",
                activeFilter === category && "shadow-md"
            )}
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredArtworks.map((artwork: Artwork) => (
          <ArtworkCard key={artwork.id} artwork={artwork} />
        ))}
      </div>
    </div>
  );
}
