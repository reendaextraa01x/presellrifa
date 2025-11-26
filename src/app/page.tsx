'use client';

import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Ticket } from 'lucide-react';

export default function RafflePage() {
  const ticketsSoldPercentage = 78;

  return (
    <main className="flex flex-col min-h-screen items-center justify-center text-center p-4">
      <section className="w-full max-w-md mx-auto">
        <h1 className="font-headline text-5xl md:text-6xl font-extrabold text-foreground mb-8">
          Rifa Especial
        </h1>

        <div className="w-full mb-8">
          <p className="text-lg text-accent font-semibold mb-2">
            Últimas unidades!
          </p>
          <Progress value={ticketsSoldPercentage} className="w-full h-4" />
          <p className="text-sm text-muted-foreground mt-2">
            {ticketsSoldPercentage}% dos bilhetes já foram comprados.
          </p>
        </div>

        <Button
          size="lg"
          className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg font-bold py-8 px-12 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 w-full"
        >
          <Ticket className="mr-3 h-7 w-7" />
          Participar da Rifa
        </Button>
      </section>
    </main>
  );
}
