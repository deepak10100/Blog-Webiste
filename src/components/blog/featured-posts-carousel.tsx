'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Post } from '@/lib/definitions';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";
import { Badge } from "@/components/ui/badge";

interface FeaturedPostsCarouselProps {
  posts: Post[];
}

export function FeaturedPostsCarousel({ posts }: FeaturedPostsCarouselProps) {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  return (
    <Carousel 
      opts={{
        align: "start",
        loop: true,
      }}
      plugins={[plugin.current]}
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
      className="w-full"
    >
      <CarouselContent>
        {posts.map((post) => (
          <CarouselItem key={post.id}>
            <div className="relative h-[400px] md:h-[500px] w-full rounded-lg overflow-hidden">
              <Image
                src={post.imageUrl}
                alt={post.title}
                fill
                data-ai-hint={post.imageHint}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <Badge variant="secondary" className="mb-2">{post.category.name}</Badge>
                <h3 className="text-3xl md:text-4xl font-bold font-headline leading-tight">
                  <Link href={`/blog/${post.slug}`} className="hover:underline">
                    {post.title}
                  </Link>
                </h3>
                <p className="text-sm mt-2 text-gray-300">By {post.author.name}</p>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-4" />
      <CarouselNext className="right-4" />
    </Carousel>
  );
}
