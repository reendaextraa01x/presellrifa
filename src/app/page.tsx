'use client';

import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useState, useEffect } from 'react';

const persuasivePhrases = [
  'ÚLTIMAS UNIDADES DISPONÍVEIS!',
  'O SORTEIO ESTÁ PRÓXIMO!',
  'SEJA O PRÓXIMO GANHADOR!',
  'MAIS DE 1.000 PESSOAS JÁ COMPRARAM!',
];

export default function RafflePage() {
  const ticketsSoldPercentage = 78;
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhraseIndex(
        (prevIndex) => (prevIndex + 1) % persuasivePhrases.length
      );
    }, 3000); // Change phrase every 3 seconds

    return () => clearInterval(interval);
  }, []);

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
          className="mt-12 px-16 py-8 text-xl font-bold uppercase text-accent-foreground transition-transform duration-300 hover:scale-110 btn-exclusive"
        >
          Participar da Rifa
        </Button>

        <div className="mt-8 h-8 flex items-center justify-center overflow-hidden">
          <div
            key={currentPhraseIndex}
            className="text-white text-lg font-medium animate-fade-in-out"
          >
            {persuasivePhrases[currentPhraseIndex]}
          </div>
        </div>
      </div>
    </main>
  );
}
