import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

function App() {
  const [accepted, setAccepted] = useState(false);

  const handleYesClick = () => {
    setAccepted(true);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-cream via-blush to-rose p-4 overflow-hidden relative">
      {/* Floating hearts background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Heart className="absolute top-10 left-10 text-rose/20 w-8 h-8 animate-float" />
        <Heart className="absolute top-20 right-20 text-pink/20 w-6 h-6 animate-float-delayed" />
        <Heart className="absolute bottom-20 left-20 text-rose/20 w-10 h-10 animate-float-slow" />
        <Heart className="absolute bottom-32 right-32 text-pink/20 w-7 h-7 animate-float" />
      </div>

      <main className="relative z-10 w-full max-w-2xl mx-auto">
        {!accepted ? (
          <div className="text-center space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-display font-bold text-rose-dark tracking-tight leading-tight">
                Will you be my valentine
              </h1>
              <div className="flex justify-center gap-2">
                <Heart className="text-rose fill-rose w-8 h-8 animate-pulse" />
                <Heart className="text-pink fill-pink w-8 h-8 animate-pulse delay-100" />
                <Heart className="text-rose fill-rose w-8 h-8 animate-pulse delay-200" />
              </div>
            </div>

            <div className="pt-4">
              <Button
                onClick={handleYesClick}
                size="lg"
                className="text-2xl px-12 py-8 rounded-full bg-rose hover:bg-rose-dark text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 font-semibold"
              >
                Yes! 💕
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-8 animate-scale-in">
            <div className="relative">
              {/* Heart puff decoration */}
              <img
                src="/assets/generated/heart-puff.dim_256x256.png"
                alt=""
                className="absolute -top-8 -right-8 w-24 h-24 animate-bounce-gentle"
              />
              <img
                src="/assets/generated/heart-puff.dim_256x256.png"
                alt=""
                className="absolute -top-8 -left-8 w-24 h-24 animate-bounce-gentle delay-150"
              />
              
              {/* Cat kiss image */}
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/50 backdrop-blur">
                <img
                  src="/assets/generated/cat-kiss.dim_1200x800.png"
                  alt="Two cats kissing"
                  className="w-full h-auto"
                />
              </div>
            </div>

            <div className="space-y-4 animate-fade-in-up">
              <h2 className="text-4xl md:text-6xl font-display font-bold text-rose-dark">
                I love u bauni 
              </h2>
              <div className="flex justify-center gap-2">
                <Heart className="text-rose fill-rose w-10 h-10 animate-heartbeat" />
                <Heart className="text-pink fill-pink w-10 h-10 animate-heartbeat delay-100" />
                <Heart className="text-rose fill-rose w-10 h-10 animate-heartbeat delay-200" />
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="absolute bottom-4 text-center text-rose-dark/60 text-sm">
        © 2026. Built with <Heart className="inline w-4 h-4 fill-rose text-rose" /> using{' '}
        <a
          href="https://caffeine.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-rose-dark transition-colors"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}

export default App;
