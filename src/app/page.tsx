'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Ticket, Star, Trophy, HelpCircle } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { PrizeGallery } from '@/components/prize-gallery';
import { CountdownTimer } from '@/components/countdown-timer';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import {
  generatePersuasiveContent,
  type GeneratePersuasiveContentOutput,
} from '@/ai/flows/generate-persuasive-content';

const prizeImages = PlaceHolderImages.filter(img =>
  img.id.startsWith('prize-')
);
const winnerImages = PlaceHolderImages.filter(img =>
  img.id.startsWith('winner-')
);

type Winner = {
  id: string;
  name: string;
  testimonial: string;
  image: ImagePlaceholder;
  prize: string;
  month: string;
};

export default function RafflePage() {
  const ticketsSoldPercentage = 78;
  const raffleEndDate = '2024-12-31';

  const [persuasiveContent, setPersuasiveContent] =
    useState<GeneratePersuasiveContentOutput | null>(null);
  const [winners, setWinners] = useState<Winner[]>([]);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const content = await generatePersuasiveContent({
          raffleName: 'Rifa Especial de Fim de Ano',
          prizeDescription:
            'Um console PlayStation 5 novinho com o jogo God of War Ragnarok.',
          channelName: 'Visão de Jogo',
          endDate: raffleEndDate,
        });
        setPersuasiveContent(content);
      } catch (error) {
        console.error('Error generating persuasive content:', error);
        setPersuasiveContent({
          prizeDescription:
            'Concorra a um PlayStation 5 e mergulhe na nova geração de jogos com gráficos incríveis e velocidade surpreendente. Acompanha o aclamado God of War Ragnarok para uma aventura épica.',
          urgencyTrigger: 'Os bilhetes estão acabando, garanta o seu agora!',
          trustSeal: 'Rifa oficial do canal Visão de Jogo.',
        });
      }
    };

    fetchContent();
  }, []);

  useEffect(() => {
    // Generate winners data on client to avoid hydration issues with dates
    const generateWinners = () => {
      const pastMonths = Array.from({ length: 3 }, (_, i) => {
        const date = new Date();
        date.setMonth(date.getMonth() - (i + 1));
        return date.toLocaleString('pt-BR', { month: 'long' });
      });

      const winnerData: Omit<Winner, 'image' | 'month' | 'id'>[] = [
        {
          name: 'Carlos Silva',
          testimonial:
            'Nunca ganho nada, mas decidi tentar. Fiquei em choque quando vi meu nome! O PS5 é incrível. Valeu, Visão de Jogo!',
          prize: 'Playstation 5',
        },
        {
          name: 'Juliana Pereira',
          testimonial:
            'Acompanho o canal há anos e sempre confiei. A rifa foi super transparente e a entrega do prêmio foi rápida. Feliz demais!',
          prize: 'Headset Gamer',
        },
        {
          name: 'Fernando Costa',
          testimonial:
            'Minha nossa! Ganhei o controle personalizado que eu tanto queria. Qualidade impecável. Já estou participando da próxima!',
          prize: 'Controle DualSense',
        },
      ];

      setWinners(
        winnerImages.map((image, index) => ({
          ...winnerData[index],
          id: image.id,
          image,
          month:
            pastMonths[index].charAt(0).toUpperCase() +
            pastMonths[index].slice(1),
        }))
      );
    };
    generateWinners();
  }, [winnerImages]);


  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="text-center py-16 md:py-24 px-4 bg-card/50">
          <div className="container mx-auto">
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-primary mb-4">
              Rifa Relâmpago
            </h1>
            <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
              {persuasiveContent?.prizeDescription ||
                'Carregando descrição do prêmio...'}
            </p>

            <div className="max-w-2xl mx-auto mb-8">
              <CountdownTimer endDate={raffleEndDate} />
            </div>

            <div className="w-full max-w-xl mx-auto mb-8">
              <div className="flex justify-between items-center mb-2">
                <p className="text-lg text-accent font-semibold">
                  {persuasiveContent?.urgencyTrigger ||
                    'Carregando urgência...'}
                </p>
                <p className="text-lg font-bold text-foreground">
                  {ticketsSoldPercentage}%
                </p>
              </div>
              <Progress
                value={ticketsSoldPercentage}
                className="w-full h-4"
              />
              <p className="text-sm text-muted-foreground mt-2">
                Dos bilhetes já foram comprados. Não fique de fora!
              </p>
            </div>

            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 text-xl font-bold py-8 px-16 rounded-lg shadow-lg shadow-accent/20 transform hover:scale-105 transition-transform duration-300 w-full sm:w-auto"
            >
              <Ticket className="mr-4 h-8 w-8" />
              Garantir meu Bilhete
            </Button>
            <p className="text-sm text-muted-foreground mt-4">
              {persuasiveContent?.trustSeal || 'Carregando selo de confiança...'}
            </p>
          </div>
        </section>

        {/* Prize Gallery Section */}
        <section
          id="prize"
          className="py-16 md:py-24 px-4"
        >
          <div className="container mx-auto text-center">
            <h2 className="font-headline text-4xl md:text-5xl font-bold mb-12">
              Um Prêmio Inesquecível
            </h2>
            <PrizeGallery images={prizeImages} />
          </div>
        </section>

        {/* How to Participate Section */}
        <section
          id="how-to-participate"
          className="py-16 md:py-24 px-4 bg-card/50"
        >
          <div className="container mx-auto text-center">
            <h2 className="font-headline text-4xl md:text-5xl font-bold mb-12">
              Como Participar
            </h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center w-20 h-20 bg-primary rounded-full text-primary-foreground mb-4">
                  <Ticket className="w-10 h-10" />
                </div>
                <h3 className="font-headline text-2xl font-bold mb-2">
                  1. Escolha seus bilhetes
                </h3>
                <p className="text-muted-foreground">
                  Selecione quantos bilhetes desejar para aumentar suas chances
                  de ganhar.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center w-20 h-20 bg-primary rounded-full text-primary-foreground mb-4">
                  <Star className="w-10 h-10" />
                </div>
                <h3 className="font-headline text-2xl font-bold mb-2">
                  2. Faça o pagamento
                </h3>
                <p className="text-muted-foreground">
                  Complete a compra de forma rápida e segura com diversas
                  opções de pagamento.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center w-20 h-20 bg-primary rounded-full text-primary-foreground mb-4">
                  <Trophy className="w-10 h-10" />
                </div>
                <h3 className="font-headline text-2xl font-bold mb-2">
                  3. Aguarde o sorteio
                </h3>
                <p className="text-muted-foreground">
                  Seu número da sorte é gerado automaticamente. Agora é só
                  torcer!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Previous Winners Section */}
        <section id="winners" className="py-16 md:py-24 px-4">
          <div className="container mx-auto text-center">
            <h2 className="font-headline text-4xl md:text-5xl font-bold mb-12">
              Quem já ganhou
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {winners.map(winner => (
                <Card
                  key={winner.id}
                  className="overflow-hidden bg-card/50 border-border/50 transform hover:-translate-y-2 transition-transform duration-300"
                >
                  <CardContent className="p-0">
                    <Image
                      src={winner.image.imageUrl}
                      alt={`Foto de ${winner.name}`}
                      width={400}
                      height={400}
                      data-ai-hint={winner.image.imageHint}
                      className="w-full h-56 object-cover object-center"
                    />
                  </CardContent>
                  <div className="p-6">
                    <blockquote className="italic text-foreground/90 border-l-4 border-primary pl-4">
                      <p>&ldquo;{winner.testimonial}&rdquo;</p>
                    </blockquote>
                    <p className="text-right font-bold text-primary mt-4">
                      - {winner.name}
                    </p>
                    <p className="text-sm text-right text-muted-foreground">
                      Ganhador de {winner.prize} em {winner.month}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-16 md:py-24 px-4 bg-card/50">
          <div className="container mx-auto max-w-3xl">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-12">
              Dúvidas Frequentes
            </h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>
                  <HelpCircle className="mr-2 h-5 w-5 text-primary" />É seguro
                  participar?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Sim! A rifa é 100% segura e organizada pelo canal Visão de
                  Jogo, uma fonte confiável e transparente. Usamos uma
                  plataforma de pagamento segura para todas as transações.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>
                  <HelpCircle className="mr-2 h-5 w-5 text-primary" />
                  Como o sorteio é realizado?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  O sorteio será realizado ao vivo no canal Visão de Jogo na
                  data marcada, utilizando uma plataforma de sorteio
                  independente para garantir total isenção e transparência no
                  resultado.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>
                  <HelpCircle className="mr-2 h-5 w-5 text-primary" />
                  Como receberei o prêmio se ganhar?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  A equipe do Visão de Jogo entrará em contato diretamente com o
                  vencedor através do email e telefone cadastrados na compra. O
                  envio do prêmio é por nossa conta, para qualquer lugar do
                  Brasil.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
