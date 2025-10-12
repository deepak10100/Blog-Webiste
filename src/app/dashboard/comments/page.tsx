'use client';

import { useAuth } from '@/context/auth-context';
import { comments } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';
import { MessageSquare, User } from 'lucide-react';

export default function MyCommentsPage() {
  const { user } = useAuth();
  const userComments = comments.filter((comment) => comment.author.id === user?.id);

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center gap-2">
            <MessageSquare /> My Comments
          </CardTitle>
          <CardDescription>
            A history of all your comments on TravelVibes Pro.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {userComments.length > 0 ? (
            <div className="space-y-6">
              {userComments.map((comment) => (
                <div key={comment.id} className="flex gap-4 p-4 border rounded-lg">
                  <Avatar>
                    <AvatarImage src={comment.author.avatarUrl} />
                    <AvatarFallback><User size={16}/></AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">{comment.author.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(comment.createdAt)}
                      </span>
                    </div>
                    <p className="text-muted-foreground mb-2">{comment.content}</p>
                    <p className="text-sm">
                      Commented on:{' '}
                      <Link href={`/blog/${comment.postId}`} className="text-primary hover:underline">
                        a blog post
                      </Link>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
             <div className="text-center py-12 text-muted-foreground">
              <p>You haven't made any comments yet.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
