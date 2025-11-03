'use client';

import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { User, Mail, Phone, Calendar, UserCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const ProfileField = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string | number | undefined }) => {
  if (!value) return null;
  return (
    <div className="flex items-center gap-4">
      <div className="text-muted-foreground">{icon}</div>
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  );
};

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.replace('/login');
    }
  }, [user, isUserLoading, router]);

  const userProfileRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userProfileRef);

  if (isUserLoading || isProfileLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <Skeleton className="h-24 w-24 rounded-full mx-auto mb-4" />
            <Skeleton className="h-8 w-48 mx-auto" />
            <Skeleton className="h-5 w-32 mx-auto mt-2" />
          </CardHeader>
          <CardContent className="space-y-6">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!userProfile) {
    return (
       <div className="container mx-auto px-4 py-12">
         <Card className="max-w-2xl mx-auto text-center">
            <CardHeader>
                <CardTitle>Profile not found</CardTitle>
                <CardDescription>We couldn't find your profile data.</CardDescription>
            </CardHeader>
         </Card>
       </div>
    );
  }

  const getInitials = (name = '') => name.split(' ').map(n => n[0]).join('');

  return (
    <div className="container mx-auto px-4 py-12 bg-background">
      <Card className="max-w-2xl mx-auto shadow-lg">
        <CardHeader className="text-center items-center">
          <Avatar className="h-24 w-24 mb-4 text-3xl">
            <AvatarImage src={user?.photoURL || undefined} alt={userProfile.username} />
            <AvatarFallback>{getInitials(userProfile.username)}</AvatarFallback>
          </Avatar>
          <CardTitle className="text-4xl font-headline">{userProfile.username}</CardTitle>
          <CardDescription className="text-lg">{userProfile.email}</CardDescription>
          <Badge variant="secondary" className="mt-2 capitalize">{userProfile.role}</Badge>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
            <ProfileField icon={<User className="h-5 w-5" />} label="Full Name" value={userProfile.username} />
            <ProfileField icon={<Mail className="h-5 w-5" />} label="Email" value={userProfile.email} />
            <ProfileField icon={<Phone className="h-5 w-5" />} label="Phone Number" value={userProfile.phoneNumber} />
            <ProfileField icon={<Calendar className="h-5 w-5" />} label="Age" value={userProfile.age} />
            <ProfileField icon={<UserCheck className="h-5 w-5" />} label="Role" value={userProfile.role} />
        </CardContent>
      </Card>
    </div>
  );
}
