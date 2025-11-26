'use client';

import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Clock } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';

const persuasivePhrases = [
  'ÚLTIMAS UNIDADES DISPONÍVEIS!',
  'O SORTEIO ESTÁ PRÓXIMO!',
  'SEJA O PRÓXIMO GANHADOR!',
  'MAIS DE 1.000 PESSOAS JÁ COMPRARAM!',
];

// Calculate the end date for the countdown
const getRaffleEndDate = () => {
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 3); // 3 days from now
  endDate.setHours(23, 59, 59, 999);
  return endDate;
};

export default function RafflePage() {
  const ticketsSoldPercentage = 78;
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const raffleEndDate = getRaffleEndDate();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = raffleEndDate.getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-green-900 to-black animated-gradient overflow-hidden">
      <div className="w-full max-w-4xl relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Prize Section */}
        <div className="flex flex-col items-center text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white md:text-6xl">
            <span className="text-gradient-animated animate-pulse">
              RIFA RELÂMPAGO ⚡️
            </span>
          </h1>
          <p
            className="mt-4 text-xl font-bold text-white"
            style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}
          >
            Concorra a R$1.000 no PIX e passe o final de ano com dinheiro na conta!
          </p>
          <Card className="mt-6 w-full max-w-md bg-card/70 backdrop-blur-sm border-primary/30 shadow-lg shadow-primary/10">
            <CardContent className="p-4">
              <Image
                src="https://i.imgur.com/UEGJG2a.png"
                alt="Prêmio da Rifa - R$1.000 no PIX"
                width={600}
                height={400}
                className="rounded-lg object-cover w-full h-auto shadow-2xl"
                data-ai-hint="money cash"
              />
              <h2 className="mt-4 text-2xl font-bold text-accent">
                R$1.000 no PIX
              </h2>
              <p className="text-lg text-foreground">Sorteio instantâneo, dinheiro na sua conta!</p>
            </CardContent>
          </Card>
        </div>

        {/* Action Section */}
        <div className="flex flex-col items-center text-center">
          {/* Countdown Timer */}
          <Card className="w-full max-w-sm bg-card/70 backdrop-blur-sm border-primary/30 p-4 mb-6">
            <h3 className="flex items-center justify-center text-lg font-semibold text-accent mb-2">
              <Clock className="mr-2 h-5 w-5" />
              O SORTEIO TERMINA EM:
            </h3>
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="bg-background/50 p-2 rounded-lg">
                <span className="text-3xl font-bold text-white">{String(timeLeft.days).padStart(2, '0')}</span>
                <span className="text-xs text-muted-foreground block">DIAS</span>
              </div>
              <div className="bg-background/50 p-2 rounded-lg">
                <span className="text-3xl font-bold text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="text-xs text-muted-foreground block">HORAS</span>
              </div>
              <div className="bg-background/50 p-2 rounded-lg">
                <span className="text-3xl font-bold text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="text-xs text-muted-foreground block">MIN</span>
              </div>
              <div className="bg-background/50 p-2 rounded-lg">
                <span className="text-3xl font-bold text-white">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="text-xs text-muted-foreground block">SEG</span>
              </div>
            </div>
          </Card>

          {/* Progress Bar */}
          <div className="w-full max-w-sm bg-black/50 border border-primary/20 rounded-lg p-4 shadow-lg shadow-primary/10">
            <Progress value={ticketsSoldPercentage} className="h-4 w-full" />
            <p className="mt-3 text-base font-semibold text-accent flex items-center justify-center">
              <Users className="mr-2 h-5 w-5"/>
              {ticketsSoldPercentage}% dos bilhetes já foram comprados!
            </p>
          </div>
            <a 
              href="https://visaodejogo.clickrifas.com/r1000-no-pix-/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-sm"
            >
              <Button
                size="lg"
                className="mt-8 px-12 py-8 text-xl font-bold uppercase text-accent-foreground transition-transform duration-300 hover:scale-110 btn-exclusive w-full"
              >
                Participar da Rifa
              </Button>
            </a>

          <div className="mt-8 relative w-full max-w-sm overflow-x-hidden rounded-full bg-black/50 border border-primary/20 p-2 shadow-lg shadow-primary/10">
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
      </div>
    </main>
  );
}
