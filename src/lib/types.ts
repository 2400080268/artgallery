export interface Artwork {
  id: string;
  title: string;
  artist: string;
  description: string;
  price: number;
  category: 'Painting' | 'Sculpture' | 'Photography' | 'Digital Art';
  imageId: string;
}

export interface Exhibition {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  imageId: string;
  featuredArtists: string[];
}
