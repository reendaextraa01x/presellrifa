'use client';

import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

export default function RafflePage() {
  const ticketsSoldPercentage = 78;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-green-900 to-black animated-gradient">
      <div className="w-full max-w-2xl relative z-10">
        <h1 className="text-5xl font-extrabold text-white md:text-7xl">
          PARTICIPE DA{' '}
          <span className="text-gradient-animated animate-pulse">
            RIFA RELÂMPAGO
          </span>
        </h1>

        <div className="mt-12 w-full">
          <Progress value={ticketsSoldPercentage} className="h-4 w-full" />
          <p className="mt-3 text-lg font-semibold text-accent">
            {ticketsSoldPercentage}% dos bilhetes já foram comprados! Restam
            poucas unidades.
          </p>
        </div>

        <Button
          size="lg"
          className="mt-12 bg-accent px-16 py-8 text-xl font-bold uppercase text-accent-foreground shadow-lg shadow-accent/20 transition-transform duration-300 hover:scale-110 hover:bg-accent/90 animate-pulse"
        >
          Participar da Rifa
        </Button>
      </div>
    </main>
  );
}
