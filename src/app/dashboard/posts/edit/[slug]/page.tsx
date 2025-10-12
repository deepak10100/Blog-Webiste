'use client';

import { PostForm } from "@/components/blog/post-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { posts } from "@/lib/data";
import { notFound } from "next/navigation";


export default function EditPostPage({ params }: { params: { slug: string } }) {
    const post = posts.find((p) => p.slug === params.slug);

    if (!post) {
        notFound();
    }

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Edit Post</CardTitle>
          <CardDescription>Update the details of your post below.</CardDescription>
        </CardHeader>
        <CardContent>
          <PostForm post={post} />
        </CardContent>
      </Card>
    </div>
  );
}
