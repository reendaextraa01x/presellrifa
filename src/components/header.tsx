import Link from 'next/link';
import { VisaoDeJogoLogo } from '@/components/visao-de-jogo-logo';

export function Header() {
  return (
    <header className="py-4 bg-card/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto flex justify-center items-center">
        <Link href="/" aria-label="Página inicial Relâmpago Rifa">
          <VisaoDeJogoLogo className="h-10 w-auto" />
        </Link>
      </div>
    </header>
  );
}
