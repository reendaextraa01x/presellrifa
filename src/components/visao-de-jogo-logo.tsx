import type { SVGProps } from 'react';

export function VisaoDeJogoLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 50"
      aria-labelledby="logoTitle"
      {...props}
    >
      <title id="logoTitle">Logo Visão de Jogo</title>
      <g>
        <path
          d="M25,5 A20,20 0 1,1 25,45 A20,20 0 1,1 25,5 Z M25,15 A10,10 0 1,0 25,35 A10,10 0 1,0 25,15 Z"
          fill="hsl(var(--primary))"
        />
        <circle cx="25" cy="25" r="5" fill="hsl(var(--accent))" />
      </g>
      <text
        x="60"
        y="35"
        fontFamily="'Poppins', sans-serif"
        fontSize="28"
        fontWeight="800"
        fill="hsl(var(--foreground))"
      >
        Visão de Jogo
      </text>
    </svg>
  );
}
