import { VisaoDeJogoLogo } from './visao-de-jogo-logo';

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-8 text-center text-muted-foreground">
        <div className="flex justify-center mb-4">
          <VisaoDeJogoLogo className="h-8 w-auto opacity-70" />
        </div>
        <p className="text-sm">
          &copy; {currentYear} Visão de Jogo. Todos os direitos reservados.
        </p>
        <p className="text-xs mt-2">
          Esta é uma página de pré-venda para uma rifa. A participação é
          voluntária e destinada a maiores de 18 anos.
        </p>
      </div>
    </footer>
  );
}
