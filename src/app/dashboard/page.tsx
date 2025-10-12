'use client';

import { useAuth } from '@/context/auth-context';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { PostCard } from '@/components/blog/post-card';
import { posts } from '@/lib/data';
import Link from 'next/link';

export default function DashboardPage() {
  const { user } = useAuth();
  const recommendedPosts = posts.slice(3, 6);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Welcome, {user?.name}!</h1>
        <p className="text-muted-foreground">Here's what's new on TravelVibes Pro.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Complete Your Profile</CardTitle>
          <CardDescription>Add more details to your profile to enhance your experience.</CardDescription>
        </CardHeader>
        <CardContent>
            <Button asChild>
              <Link href="/dashboard/profile">Edit Profile</Link>
            </Button>
        </CardContent>
      </Card>

      <section>
        <h2 className="text-2xl font-bold font-headline mb-4">Recommended for You</h2>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recommendedPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
