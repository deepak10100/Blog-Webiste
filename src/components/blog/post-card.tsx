import Image from 'next/image';
import Link from 'next/link';
import type { Post } from '@/lib/definitions';
import { cn, formatDate } from '@/lib/utils';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User } from 'lucide-react';

interface PostCardProps {
  post: Post;
  className?: string;
}

export function PostCard({ post, className }: PostCardProps) {
  return (
    <Card className={cn("overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-xl hover:-translate-y-1", className)}>
      <CardHeader className="p-0">
        <Link href={`/blog/${post.slug}`} className="block overflow-hidden">
          <Image
            src={post.imageUrl}
            alt={post.title}
            width={600}
            height={400}
            data-ai-hint={post.imageHint}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <div className="flex justify-between items-center mb-2">
            <Badge variant="secondary" className="font-normal">{post.category.name}</Badge>
            <p className="text-sm text-muted-foreground">{formatDate(post.createdAt)}</p>
        </div>
        <CardTitle className="leading-tight font-headline text-2xl">
          <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
            {post.title}
          </Link>
        </CardTitle>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
            <AvatarFallback><User size={16} /></AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{post.author.name}</p>
            <p className="text-xs text-muted-foreground">{post.author.role === 'admin' ? 'Admin' : 'Contributor'}</p>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
