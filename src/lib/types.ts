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

export interface Order {
  id: string;
  userId: string;
  artworkId: string;
  artworkTitle: string;
  artworkPrice: number;
  orderDate: string; // ISO 8601 format
  status: 'Processing' | 'Shipped' | 'Delivered';
}

    