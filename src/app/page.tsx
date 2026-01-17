import PoemGenerator from '@/components/poem-generator';
import { Heart, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <Sparkles className="absolute left-1/4 top-1/4 h-16 w-16 animate-pulse text-primary/30" />
        <Sparkles className="absolute right-1/4 top-1/2 h-12 w-12 animate-pulse text-secondary/40 delay-200" />
        <Heart className="absolute bottom-1/4 right-1/3 h-24 w-24 -rotate-12 text-primary/10" />
        <Heart className="absolute left-1/3 top-1/3 h-20 w-20 rotate-6 text-secondary/20" />
      </div>
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-2xl text-center">
          <header className="mb-8 flex flex-col items-center">
            <div className="mb-4 rounded-full bg-primary/20 p-4">
              <Heart className="h-10 w-10 text-primary" />
            </div>
            <h1 className="font-headline text-4xl font-bold text-foreground md:text-6xl">
              Poème d'Amour
            </h1>
            <p className="mt-3 text-lg text-muted-foreground md:text-xl">
              Créez un poème d'amour unique pour vous et votre partenaire.
            </p>
          </header>
          <PoemGenerator />
        </div>
      </main>
    </div>
  );
}
