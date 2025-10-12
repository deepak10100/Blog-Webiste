import Image from "next/image";
import { notFound } from "next/navigation";
import { posts, comments as allComments } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDate } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { User } from "lucide-react";

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);
  
  if (!post) {
    notFound();
  }

  const comments = allComments.filter(c => c.postId === post.id);

  return (
    <article className="container mx-auto max-w-4xl py-8 px-4">
      <header className="mb-8">
        <Badge variant="secondary" className="mb-4">{post.category.name}</Badge>
        <h1 className="text-4xl md:text-5xl font-bold font-headline leading-tight mb-4">
          {post.title}
        </h1>
        <div className="flex items-center gap-4 text-muted-foreground text-sm">
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
              <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span>{post.author.name}</span>
          </div>
          <span>&bull;</span>
          <span>{formatDate(post.createdAt)}</span>
        </div>
      </header>
      
      <div className="relative w-full h-96 rounded-lg overflow-hidden mb-8">
        <Image
          src={post.imageUrl}
          alt={post.title}
          fill
          data-ai-hint={post.imageHint}
          className="object-cover"
        />
      </div>

      <div className="prose dark:prose-invert max-w-none text-lg">
        <p>{post.content}</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
        <p>Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula eu tempor congue, eros est euismod turpis, id tincidunt sapien risus a quam. Maecenas fermentum consequat mi. Donec fermentum. Pellentesque malesuada nulla a mi. Duis sapien sem, aliquet nec, commodo eget, consequat quis, neque. Aliquam faucibus, elit ut dictum aliquet, felis nisl adipiscing sapien, sed malesuada diam lacus eget erat. Cras mollis scelerisque nunc. Nullam arcu. Aliquam erat volutpat. Duis ac turpis. Integer rutrum ante eu lacus.</p>
      </div>

      <section className="mt-16">
        <h2 className="text-2xl font-bold font-headline mb-6">Comments ({comments.length})</h2>
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-headline">Leave a comment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Textarea placeholder="Write your comment here..." />
              <Button>Post Comment</Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-8">
          {comments.map(comment => (
            <div key={comment.id} className="flex gap-4">
              <Avatar>
                <AvatarImage src={comment.author.avatarUrl} />
                <AvatarFallback><User size={16}/></AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">{comment.author.name}</span>
                  <span className="text-xs text-muted-foreground">{formatDate(comment.createdAt)}</span>
                </div>
                <p className="text-muted-foreground mt-1">{comment.content}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
