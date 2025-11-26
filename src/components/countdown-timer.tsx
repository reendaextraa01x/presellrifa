'use client';

import { useState, useEffect } from 'react';

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const calculateTimeLeft = (endDate: string): TimeLeft | null => {
  // Ensure the date is parsed correctly as UTC to avoid timezone issues
  const difference = +new Date(endDate + 'T23:59:59Z') - +new Date();
  let timeLeft: TimeLeft | null = null;

  if (difference > 0) {
    timeLeft = {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }
  return timeLeft;
};

const TimerCard = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center">
    <div className="w-24 h-24 md:w-32 md:h-32 bg-primary text-primary-foreground rounded-lg shadow-lg flex items-center justify-center">
      <span className="font-headline text-5xl md:text-6xl font-bold">
        {value.toString().padStart(2, '0')}
      </span>
    </div>
    <span className="font-body text-sm md:text-base font-semibold uppercase tracking-wider mt-3 text-muted-foreground">
      {label}
    </span>
  </div>
);

export function CountdownTimer({ endDate }: { endDate: string }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  
  useEffect(() => {
    // Set initial value on client to avoid hydration mismatch
    setTimeLeft(calculateTimeLeft(endDate));

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(endDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [endDate]);

  if (timeLeft === null) {
    return (
      <div className="text-center p-8 bg-card rounded-lg shadow-md max-w-lg mx-auto">
        <h3 className="font-headline text-3xl font-bold text-primary">
          A Rifa Terminou!
        </h3>
        <p className="text-muted-foreground mt-2">
          Fique de olho para as próximas oportunidades.
        </p>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-start gap-3 md:gap-6" aria-label="Tempo restante para o fim da rifa">
      <TimerCard value={timeLeft.days} label="Dias" />
      <TimerCard value={timeLeft.hours} label="Horas" />
      <TimerCard value={timeLeft.minutes} label="Minutos" />
      <TimerCard value={timeLeft.seconds} label="Segundos" />
    </div>
  );
}
