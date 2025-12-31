import { useEffect, useState } from 'react';
import { Sparkles, Heart, Star } from 'lucide-react';

function App() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowContent(true), 500);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden relative">
      <div className="fireworks-container">
        {[...Array(6)].map((_, i) => (
          <div key={i} className={`firework firework-${i + 1}`} />
        ))}
      </div>

      <div className="confetti-container">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="confetti"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              backgroundColor: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'][Math.floor(Math.random() * 6)],
            }}
          />
        ))}
      </div>

      <div className="stars-container">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className={`relative z-10 min-h-screen flex flex-col items-center justify-center px-4 transition-all duration-1000 ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        <div className="text-center space-y-8 max-w-4xl">
          <div className="inline-flex items-center gap-3 mb-4 animate-bounce-slow mt-5">
            <Sparkles className="w-8 h-8 text-yellow-300 animate-spin-slow" />
            <Star className="w-10 h-10 text-yellow-400 animate-pulse" />
            <Sparkles className="w-8 h-8 text-yellow-300 animate-spin-slow" />
          </div>

          <h1 className="text-7xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 animate-gradient tracking-wider drop-shadow-2xl">
            2026
          </h1>

          <div className="space-y-4 animate-fade-in-up">
            <h2 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg animate-slide-in">
              Happy New Year!
            </h2>

            <div className="flex items-center justify-center gap-2">
              <div className="h-1 w-16 bg-gradient-to-r from-transparent via-yellow-400 to-transparent rounded animate-pulse" />
              <Heart className="w-6 h-6 text-red-400 animate-heartbeat" />
              <div className="h-1 w-16 bg-gradient-to-r from-transparent via-yellow-400 to-transparent rounded animate-pulse" />
            </div>
          </div>

          <div className="space-y-6 text-xl md:text-2xl text-blue-100 font-light max-w-2xl mx-auto animate-fade-in-up-delay">
            <p className="leading-relaxed animate-float">
              May this new year bring you endless joy, boundless opportunities, and countless reasons to smile
            </p>

            <p className="leading-relaxed animate-float-delay-1">
              Wishing you health, wealth, and happiness throughout 2026
            </p>

            <p className="leading-relaxed animate-float-delay-2">
              May all your dreams come true and may you achieve everything your heart desires
            </p>
          </div>

          <div className="pt-8 flex flex-wrap justify-center gap-4 text-lg md:text-xl text-yellow-200 font-semibold animate-fade-in-up-delay-2">
            <span className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-yellow-400/30 animate-glow">
              ✨ New Beginnings
            </span>
            <span className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-yellow-400/30 animate-glow-delay-1">
              💫 Fresh Start
            </span>
            <span className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-yellow-400/30 animate-glow-delay-2">
              🌟 Bright Future
            </span>
          </div>

          <div className="pt-12 animate-bounce-gentle">
            <p className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-red-300 to-yellow-300 animate-gradient-slow">
              Cheers to 2026! 🎉
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/20 to-transparent" />
    </div>
  );
}

export default App;
