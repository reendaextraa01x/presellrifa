'use client';

import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import FallingAnimation from '@/components/falling-animation';

const persuasivePhrases = [
  'ÚLTIMAS UNIDADES DISPONÍVEIS!',
  'O SORTEIO ESTÁ PRÓXIMO!',
  'SEJA O PRÓXIMO GANHADOR!',
  'MAIS DE 1.000 PESSOAS JÁ COMPRARAM!',
];

export default function RafflePage() {
  const ticketsSoldPercentage = 78;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-green-900 to-black animated-gradient overflow-hidden">
      <FallingAnimation />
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

        <div className="mt-8 relative w-full overflow-x-hidden rounded-full bg-black/50 border border-primary/20 p-2 shadow-lg shadow-primary/10">
          <div className="relative flex h-8 items-center overflow-x-hidden">
            <div className="absolute top-0 left-0 flex items-center whitespace-nowrap animate-marquee h-full">
              {persuasivePhrases.map((phrase, index) => (
                <span
                  key={index}
                  className="text-accent text-xl font-bold mx-8"
                  style={{ textShadow: '0 0 5px hsl(var(--accent) / 0.5)' }}
                >
                  {phrase}
                </span>
              ))}
              {persuasivePhrases.map((phrase, index) => (
                <span
                  key={`duplicate-${index}`}
                  className="text-accent text-xl font-bold mx-8"
                  style={{ textShadow: '0 0 5px hsl(var(--accent) / 0.5)' }}
                >
                  {phrase}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
