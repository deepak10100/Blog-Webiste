'use client';

import { PostCard } from '@/components/blog/post-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { posts } from '@/lib/data';
import { Bookmark } from 'lucide-react';

export default function BookmarksPage() {
  // Demo data, replace with actual bookmarked posts
  const bookmarkedPosts = posts.slice(0, 3);

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center gap-2">
            <Bookmark /> My Bookmarks
          </CardTitle>
          <CardDescription>
            Here are the posts you've saved for later.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {bookmarkedPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {bookmarkedPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <p>You haven't bookmarked any posts yet.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
