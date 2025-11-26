'use client';

import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

export function PrizeGallery({ images }: { images: ImagePlaceholder[] }) {
  if (!images || images.length === 0) {
    return null;
  }

  return (
    <Carousel
      className="w-full max-w-xl mx-auto"
      opts={{ loop: true }}
      aria-label="Galeria de imagens do prêmio"
    >
      <CarouselContent>
        {images.map((image, index) => (
          <CarouselItem key={image.id}>
            <div className="p-1">
              <Card className="overflow-hidden shadow-lg border-border/50">
                <CardContent className="flex aspect-[6/5] items-center justify-center p-0">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    width={600}
                    height={500}
                    data-ai-hint={image.imageHint}
                    className="object-cover w-full h-full"
                    priority={index === 0}
                  />
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden sm:flex" />
      <CarouselNext className="hidden sm:flex" />
    </Carousel>
  );
}
