import Link from "next/link";
import { PostCard } from "@/components/blog/post-card";
import { Button } from "@/components/ui/button";
import { posts } from "@/lib/data";
import { FeaturedPostsCarousel } from "@/components/blog/featured-posts-carousel";
import { cn } from "@/lib/utils";

export default function Home() {
  const latestPosts = posts.slice(0, 6);
  const featuredPosts = posts.slice(6, 11);

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center my-16">
        <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tight">
          Discover Your Next Adventure
        </h1>
        <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
          Explore breathtaking destinations, hidden gems, and travel tips from our community of explorers.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" asChild className="btn-gradient">
            <Link href="/signup">Get Started</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/about">Learn More</Link>
          </Button>
        </div>
      </section>

      <section className="my-24">
        <h2 className="text-3xl font-bold font-headline mb-8 text-center">Featured Stories</h2>
        <FeaturedPostsCarousel posts={featuredPosts} />
      </section>

      <section className="my-16">
        <h2 className="text-3xl font-bold font-headline mb-8 text-center">Latest Posts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
