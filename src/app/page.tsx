'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { generatePersuasiveContent } from '@/ai/flows/generate-persuasive-content';
import type {
  GeneratePersuasiveContentInput,
  GeneratePersuasiveContentOutput,
} from '@/ai/schemas';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CountdownTimer } from '@/components/countdown-timer';
import { PrizeGallery } from '@/components/prize-gallery';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Ticket, ShieldCheck, CheckCircle, Star } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function RafflePage() {
  const [persuasiveContent, setPersuasiveContent] =
    useState<GeneratePersuasiveContentOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentMonth, setCurrentMonth] = useState('');

  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 14);

  const raffleDetails: GeneratePersuasiveContentInput = {
    raffleName: 'RIFA RELAMPAGO',
    prizeDescription:
      'Um console PlayStation 5 novinho em folha, mais uma cópia do aclamado God of War Ragnarok. A combinação perfeita para horas de diversão e aventura épica.',
    channelName: 'Visão de Jogo',
    endDate: endDate.toISOString().split('T')[0],
  };

  useEffect(() => {
    async function fetchContent() {
      try {
        setIsLoading(true);
        const content = await generatePersuasiveContent(raffleDetails);
        setPersuasiveContent(content);
      } catch (error) {
        console.error('Failed to generate persuasive content:', error);
        // Fallback to default content on error
        setPersuasiveContent({
          prizeDescription: raffleDetails.prizeDescription,
          urgencyTrigger: 'Não perca esta chance incrível!',
          trustSeal: `Sorteio oficial por ${raffleDetails.channelName}`,
        });
      } finally {
        setIsLoading(false);
      }
    }
    fetchContent();

    // Set month on client to avoid hydration mismatch
    const date = new Date();
    setCurrentMonth(date.toLocaleString('pt-BR', { month: 'long' }));
  }, []);

  const prizeImages = PlaceHolderImages.filter(img =>
    img.imageHint.includes('prize')
  );
  const winnerImages = PlaceHolderImages.filter(img =>
    img.imageHint.includes('winner')
  );

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <section className="text-center py-16 md:py-24 bg-gradient-to-b from-card to-background">
          <div className="container mx-auto px-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-primary font-body">
              {raffleDetails.channelName} apresenta
            </h2>
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-foreground mt-2 mb-4">
              {raffleDetails.raffleName}
            </h1>
            {isLoading ? (
              <Skeleton className="h-7 w-1/2 mx-auto" />
            ) : (
              <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
                {persuasiveContent?.urgencyTrigger}
              </p>
            )}
            <CountdownTimer endDate={raffleDetails.endDate} />
            <div className="mt-10">
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg font-bold py-8 px-12 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300"
              >
                <a href="#purchase">
                  <Ticket className="mr-3 h-7 w-7" />
                  Quero Participar Agora!
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section id="prize" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <h3 className="font-headline text-4xl md:text-5xl font-bold mb-4 text-foreground">
                  O Prêmio dos Sonhos
                </h3>
                {isLoading ? (
                  <div className="space-y-3">
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-5 w-4/5" />
                  </div>
                ) : (
                  <p className="text-lg text-muted-foreground mb-6">
                    {persuasiveContent?.prizeDescription}
                  </p>
                )}
                <ul className="space-y-4 text-lg text-foreground mt-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-6 w-6 mr-3 text-primary" />
                    Console PlayStation 5 (Edição com Disco)
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-6 w-6 mr-3 text-primary" />
                    Jogo God of War Ragnarok (Mídia Física)
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-6 w-6 mr-3 text-primary" />
                    Gráficos de Última Geração e SSD Ultra-rápido
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-6 w-6 mr-3 text-primary" />
                    Controle DualSense com Feedback Tátil
                  </li>
                </ul>
              </div>
              <div className="order-1 md:order-2">
                <PrizeGallery images={prizeImages} />
              </div>
            </div>
          </div>
        </section>

        <section id="winners" className="py-16 md:py-24 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h3 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
                Quem já Ganhou?
              </h3>
              <p className="max-w-2xl mx-auto mt-4 text-lg text-muted-foreground">
                Junte-se ao nosso hall de vencedores. A próxima história de
                sucesso pode ser a sua!
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {winnerImages.map((winner, index) => (
                <Card key={winner.id} className="overflow-hidden text-center">
                  <div className="aspect-square">
                    <Image
                      src={winner.imageUrl}
                      alt={winner.description}
                      width={400}
                      height={400}
                      data-ai-hint={winner.imageHint}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex justify-center text-accent mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-current" />
                      ))}
                    </div>
                    <blockquote className="text-foreground italic">
                      &quot;Incrível! Nunca pensei que ganharia. O prêmio
                      chegou super rápido!&quot;
                    </blockquote>
                    <p className="font-bold text-lg mt-4">Vencedor {index + 1}</p>
                    <p className="text-sm text-muted-foreground">
                      Rifa de {currentMonth}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-16 flex justify-center">
              <div className="inline-flex items-center gap-3 rounded-full border-2 border-primary/20 bg-card p-4 shadow-sm">
                <ShieldCheck className="h-8 w-8 text-primary" />
                {isLoading ? (
                  <Skeleton className="h-5 w-48" />
                ) : (
                  <p className="font-semibold text-foreground">
                    {persuasiveContent?.trustSeal}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="purchase" className="py-20 text-center">
          <div className="container mx-auto px-4">
            <h3 className="font-headline text-4xl font-bold text-foreground">
              Sua Chance é Agora!
            </h3>
            <p className="max-w-xl mx-auto text-lg text-muted-foreground mt-4 mb-8">
              Não deixe para depois. A sorte favorece quem age rápido. Garanta
              seus números e boa sorte!
            </p>
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg font-bold py-8 px-12 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300"
            >
              <a href="#purchase">
                <Ticket className="mr-3 h-7 w-7" />
                Comprar Meus Números
              </a>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
