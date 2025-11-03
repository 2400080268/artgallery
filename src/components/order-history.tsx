'use client';

import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import type { Order } from '@/lib/types';
import { Skeleton } from './ui/skeleton';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { CircleAlert } from 'lucide-react';
import { mockArtworks } from '@/lib/data';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const OrderItem = ({ order }: { order: Order }) => {
    const artwork = mockArtworks.find(a => a.id === order.artworkId);
    const image = artwork ? PlaceHolderImages.find(i => i.id === artwork.imageId) : null;
    
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        });
    };

    return (
        <Card className="flex flex-col sm:flex-row items-start gap-4 p-4 overflow-hidden">
             {image && (
                <div className="relative w-full sm:w-32 h-32 aspect-square rounded-md overflow-hidden flex-shrink-0">
                    <Image src={image.imageUrl} alt={order.artworkTitle} fill className="object-cover" sizes="128px" data-ai-hint={image.imageHint} />
                </div>
             )}
             <div className="flex-grow">
                <CardHeader className="p-0">
                    <div className="flex justify-between items-start">
                        <CardTitle className="text-xl font-headline mb-1">{order.artworkTitle}</CardTitle>
                        <Badge variant={order.status === 'Delivered' ? 'default' : 'secondary'}>{order.status}</Badge>
                    </div>
                    <CardDescription>Order ID: {order.id}</CardDescription>
                </CardHeader>
                <CardContent className="p-0 mt-4">
                    <p className="text-sm text-muted-foreground">Ordered on: {formatDate(order.orderDate)}</p>
                </CardContent>
                <CardFooter className="p-0 mt-2">
                     <p className="text-lg font-bold text-primary">${order.artworkPrice.toLocaleString()}</p>
                </CardFooter>
            </div>
        </Card>
    )
}

export function OrderHistory() {
  const { user } = useUser();
  const firestore = useFirestore();

  const ordersQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, 'users', user.uid, 'orders');
  }, [firestore, user]);

  const { data: orders, isLoading, error } = useCollection<Order>(ordersQuery);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (error) {
     return (
       <Alert variant="destructive">
         <CircleAlert className="h-4 w-4" />
         <AlertTitle>Error</AlertTitle>
         <AlertDescription>
           There was an error loading your order history. Please try again later.
         </AlertDescription>
       </Alert>
     )
  }

  if (!orders || orders.length === 0) {
    return <p className="text-muted-foreground text-center">You haven't ordered any artwork yet.</p>;
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <OrderItem key={order.id} order={order} />
      ))}
    </div>
  );
}

    