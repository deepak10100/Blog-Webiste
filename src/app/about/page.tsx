import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-us');

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">About TravelVibes Pro</h1>
          <p className="text-lg text-muted-foreground mb-6">
            We are a community of passionate travelers, explorers, and storytellers dedicated to sharing the world's wonders. Our mission is to inspire and empower you to embark on your own unforgettable journeys.
          </p>
          <p className="mb-4">
            At TravelVibes Pro, we believe that travel is more than just visiting new places; it's about experiencing different cultures, connecting with people, and creating memories that last a lifetime.
          </p>
          <p>
            Whether you're a seasoned globetrotter or planning your very first trip, you'll find inspiration, practical advice, and a supportive community here. Join us as we explore the globe, one story at a time.
          </p>
        </div>
        <div>
          {aboutImage && (
            <Image
              src={aboutImage.imageUrl}
              alt={aboutImage.description}
              width={800}
              height={600}
              data-ai-hint={aboutImage.imageHint}
              className="rounded-lg shadow-lg"
            />
          )}
        </div>
      </div>
    </div>
  );
}
